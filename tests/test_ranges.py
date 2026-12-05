"""Changes in percent, ranges of the change, and goals with an open end."""

from __future__ import annotations

import math
from datetime import date, datetime, timedelta

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant import config_entries
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.exceptions import ServiceValidationError
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
)

from custom_components.weight_goal.const import (
    CONF_ACTIVATE,
    CONF_END_DATE,
    CONF_END_DATE_FAST,
    CONF_GOAL_MODE,
    CONF_RATE_PER_WEEK,
    CONF_RATE_PER_WEEK_FAST,
    CONF_RATE_PERCENT_PER_WEEK,
    CONF_RATE_PERCENT_PER_WEEK_FAST,
    CONF_RATE_UNIT,
    CONF_START_DATE,
    CONF_START_WEIGHT,
    CONF_TARGET_WEIGHT,
    CONF_TARGET_WEIGHT_FAST,
    CONF_TOLERANCE,
    DOMAIN,
    EVENT_GOAL_ENDED,
    EVENT_GOAL_REACHED,
    MODE_OPEN_END,
    MODE_RATE,
    MODE_TARGET,
    RATE_UNIT_KG,
    RATE_UNIT_PERCENT,
    SERVICE_CREATE_GOAL,
    SERVICE_SET_GOAL,
    STATUS_AHEAD,
    STATUS_BEHIND,
    STATUS_ENDED,
    STATUS_ON_TRACK,
    STATUS_REACHED,
    SUBENTRY_GOAL,
)
from custom_components.weight_goal.helpers import (
    goal_direction,
    goal_error,
    goal_plan,
    normalise_goal,
    planned_weight,
    weeks_to_reach,
)

from .conftest import TODAY, goal_data, make_entry, through_start

#: 1 March 2026, 00:00 UTC: the first moment of every goal here, so elapsed
#: weeks are whole numbers on the days the tests move to.
START = datetime(2026, 3, 1, 0, 0, tzinfo=dt_util.UTC)
ANCHOR = {"entity_id": "sensor.julien_status"}
TEN_WEEKS_END = (TODAY + timedelta(days=69)).isoformat()


@pytest.fixture
async def frozen(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> FrozenDateTimeFactory:
    """Freeze the clock at the first moment of the goal, in UTC."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to(START)
    return freezer


async def _setup(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()


def _entry(hass: HomeAssistant, **goal) -> MockConfigEntry:
    """An entry whose goal is planned by its change, unless told otherwise."""
    values = {
        CONF_GOAL_MODE: MODE_RATE,
        CONF_START_WEIGHT: 80.0,
        CONF_START_DATE: TODAY.isoformat(),
        CONF_END_DATE: TEN_WEEKS_END,
        CONF_TARGET_WEIGHT: None,
        CONF_RATE_PER_WEEK: None,
    }
    values.update(goal)
    return make_entry(hass, **{k: v for k, v in values.items() if v is not None})


def _state(hass: HomeAssistant, entity_id: str) -> str:
    return hass.states.get(entity_id).state


def _attr(hass: HomeAssistant, entity_id: str, name: str):
    return hass.states.get(entity_id).attributes[name]


async def _record(hass: HomeAssistant, entry: MockConfigEntry, weight: float) -> None:
    await entry.runtime_data.async_record_weight(weight)
    await hass.async_block_till_done()


async def _set(hass: HomeAssistant, entity_id: str, value: float) -> None:
    await hass.services.async_call(
        "number", "set_value", {"entity_id": entity_id, "value": value}, blocking=True
    )
    await hass.async_block_till_done()


# ---------------------------------------------------------------------------
# The plan, without Home Assistant
# ---------------------------------------------------------------------------


def _rate_goal(**values) -> dict:
    goal = {
        CONF_GOAL_MODE: MODE_RATE,
        CONF_START_WEIGHT: 80.0,
        CONF_START_DATE: "2026-03-01",
        CONF_END_DATE: "2026-05-09",
    }
    goal.update(values)
    return goal


def test_a_range_is_put_in_order_and_derives_two_targets() -> None:
    goal = normalise_goal(
        _rate_goal(**{CONF_RATE_PER_WEEK: -0.5, CONF_RATE_PER_WEEK_FAST: -0.25})
    )
    assert goal[CONF_RATE_PER_WEEK] == -0.25
    assert goal[CONF_RATE_PER_WEEK_FAST] == -0.5
    assert goal[CONF_RATE_UNIT] == RATE_UNIT_KG
    assert goal[CONF_TARGET_WEIGHT] == pytest.approx(77.5)
    assert goal[CONF_TARGET_WEIGHT_FAST] == pytest.approx(75.0)


def test_two_equal_ends_are_a_single_value() -> None:
    goal = normalise_goal(
        _rate_goal(**{CONF_RATE_PER_WEEK: -0.5, CONF_RATE_PER_WEEK_FAST: -0.5})
    )
    assert CONF_RATE_PER_WEEK_FAST not in goal
    assert CONF_TARGET_WEIGHT_FAST not in goal
    plan = goal_plan(goal)
    assert plan is not None and not plan.has_range


def test_percent_compounds_on_the_planned_weight() -> None:
    goal = normalise_goal(
        _rate_goal(
            **{CONF_RATE_UNIT: RATE_UNIT_PERCENT, CONF_RATE_PERCENT_PER_WEEK: -1}
        )
    )
    # Ten weeks of 1 % of what the plan has reached, not ten times 0.8 kg.
    assert goal[CONF_TARGET_WEIGHT] == pytest.approx(80 * 0.99**10, abs=1e-3)
    plan = goal_plan(goal)
    assert plan is not None
    midway = datetime(2026, 4, 5, tzinfo=dt_util.UTC)  # five weeks in
    slow, fast = plan.weights(midway, dt_util.UTC)
    assert slow == fast == pytest.approx(80 * 0.99**5)


def test_a_unit_drops_the_values_of_the_other() -> None:
    goal = normalise_goal(
        _rate_goal(
            **{
                CONF_RATE_UNIT: RATE_UNIT_PERCENT,
                CONF_RATE_PER_WEEK: -0.5,
                CONF_RATE_PERCENT_PER_WEEK: -0.5,
            }
        )
    )
    assert CONF_RATE_PER_WEEK not in goal
    assert goal[CONF_RATE_PERCENT_PER_WEEK] == -0.5


def test_target_mode_plans_as_it_always_did() -> None:
    goal = normalise_goal(
        {
            CONF_GOAL_MODE: MODE_TARGET,
            CONF_START_WEIGHT: 80.0,
            CONF_TARGET_WEIGHT: 75.0,
            CONF_START_DATE: "2026-03-01",
            CONF_END_DATE: "2026-05-09",
            CONF_RATE_UNIT: RATE_UNIT_PERCENT,
            CONF_RATE_PER_WEEK_FAST: -1.0,
        }
    )
    assert CONF_RATE_UNIT not in goal
    assert CONF_RATE_PER_WEEK_FAST not in goal
    assert goal[CONF_RATE_PER_WEEK] == -0.5
    plan = goal_plan(goal)
    moment = datetime(2026, 3, 20, 7, 30, tzinfo=dt_util.UTC)
    expected = planned_weight(
        80.0, 75.0, date(2026, 3, 1), date(2026, 5, 9), moment, dt_util.UTC
    )
    assert plan.weights(moment, dt_util.UTC) == pytest.approx((expected, expected))


def test_holding_at_one_end_still_has_a_direction() -> None:
    """0 to -0.5 kg a week loses, although the slow end arrives at the start."""
    goal = normalise_goal(
        _rate_goal(**{CONF_RATE_PER_WEEK: 0.0, CONF_RATE_PER_WEEK_FAST: -0.5})
    )
    assert goal[CONF_TARGET_WEIGHT] == 80.0
    assert goal_direction(goal) == "lose"


def test_an_open_end_derives_its_end_dates() -> None:
    goal = normalise_goal(
        {
            CONF_GOAL_MODE: MODE_OPEN_END,
            CONF_START_WEIGHT: 80.0,
            CONF_TARGET_WEIGHT: 75.0,
            CONF_START_DATE: "2026-03-01",
            CONF_RATE_PER_WEEK: -0.5,
            CONF_RATE_PER_WEEK_FAST: -0.25,
        }
    )
    # Slow: 20 weeks, 140 days, the last of which is 18 July. Fast: 10 weeks.
    assert goal[CONF_END_DATE] == "2026-07-18"
    assert goal[CONF_END_DATE_FAST] == "2026-05-09"
    plan = goal_plan(goal)
    # The fast line arrives and stays on the target.
    after = datetime(2026, 6, 1, tzinfo=dt_util.UTC)
    slow, fast = plan.weights(after, dt_util.UTC)
    assert fast == pytest.approx(75.0)
    assert slow == pytest.approx(80.0 - 0.25 * (92 / 7))


def test_an_open_end_in_percent_takes_the_logarithm() -> None:
    weeks = weeks_to_reach(80.0, 72.0, -1.0, True)
    assert weeks == pytest.approx(math.log(0.9) / math.log(0.99))
    goal = normalise_goal(
        {
            CONF_GOAL_MODE: MODE_OPEN_END,
            CONF_START_WEIGHT: 80.0,
            CONF_TARGET_WEIGHT: 72.0,
            CONF_START_DATE: "2026-03-01",
            CONF_RATE_UNIT: RATE_UNIT_PERCENT,
            CONF_RATE_PERCENT_PER_WEEK: -1.0,
        }
    )
    days = math.ceil(weeks * 7)
    assert (
        goal[CONF_END_DATE] == (date(2026, 3, 1) + timedelta(days=days - 1)).isoformat()
    )


@pytest.mark.parametrize(
    ("goal", "error"),
    [
        (
            _rate_goal(**{CONF_RATE_PER_WEEK: -0.25, CONF_RATE_PER_WEEK_FAST: 0.25}),
            (CONF_RATE_PER_WEEK_FAST, "rate_crosses_zero"),
        ),
        (
            {
                CONF_GOAL_MODE: MODE_OPEN_END,
                CONF_START_WEIGHT: 80.0,
                CONF_TARGET_WEIGHT: 75.0,
                CONF_RATE_PER_WEEK: 0.0,
                CONF_RATE_PER_WEEK_FAST: -0.5,
            },
            (CONF_RATE_PER_WEEK, "open_end_rate"),
        ),
        (
            # Start and target the same: there is no way for a change to go.
            {
                CONF_GOAL_MODE: MODE_OPEN_END,
                CONF_START_WEIGHT: 80.0,
                CONF_TARGET_WEIGHT: 80.0,
                CONF_RATE_PER_WEEK: -0.5,
            },
            (CONF_RATE_PER_WEEK, "open_end_rate"),
        ),
        (
            {
                CONF_GOAL_MODE: MODE_OPEN_END,
                CONF_START_WEIGHT: 80.0,
                CONF_TARGET_WEIGHT: 40.0,
                CONF_RATE_PER_WEEK: -0.05,
            },
            (CONF_RATE_PER_WEEK, "open_end_too_long"),
        ),
        (_rate_goal(**{CONF_RATE_PER_WEEK: 0.0, CONF_RATE_PER_WEEK_FAST: -0.5}), None),
    ],
)
def test_a_change_that_cannot_work_is_named(goal: dict, error) -> None:
    assert goal_error(normalise_goal(goal)) == error


@pytest.mark.parametrize(
    ("target", "typed", "stored"),
    [
        # Losing: a size typed without its sign points down.
        (75.0, (0.25, 0.5), (-0.25, -0.5)),
        # Mixed signs are sizes too, not a range across zero.
        (75.0, (0.25, -0.5), (-0.25, -0.5)),
        # Gaining: a negative size points up.
        (85.0, (-0.25, -0.5), (0.25, 0.5)),
        (85.0, (0.25, None), (0.25, None)),
    ],
)
def test_an_open_end_takes_the_direction_from_its_target(
    target: float, typed: tuple, stored: tuple
) -> None:
    goal = {
        CONF_GOAL_MODE: MODE_OPEN_END,
        CONF_START_WEIGHT: 80.0,
        CONF_START_DATE: "2026-03-01",
        CONF_TARGET_WEIGHT: target,
        CONF_RATE_PER_WEEK: typed[0],
    }
    if typed[1] is not None:
        goal[CONF_RATE_PER_WEEK_FAST] = typed[1]
    goal = normalise_goal(goal)
    assert goal_error(goal) is None
    assert goal[CONF_RATE_PER_WEEK] == stored[0]
    assert goal.get(CONF_RATE_PER_WEEK_FAST) == stored[1]
    assert CONF_END_DATE in goal


def test_a_goal_planned_by_its_change_keeps_the_sign_typed() -> None:
    """Without a target nothing else says which way the goal goes."""
    goal = normalise_goal(_rate_goal(**{CONF_RATE_PER_WEEK: 0.25}))
    assert goal[CONF_RATE_PER_WEEK] == 0.25
    assert goal[CONF_TARGET_WEIGHT] > 80.0


# ---------------------------------------------------------------------------
# The funnel: status, deviation, target today
# ---------------------------------------------------------------------------


async def test_everything_inside_the_funnel_is_on_plan(
    hass: HomeAssistant, frozen
) -> None:
    """-0.25 to -0.5 kg a week from 80 kg: after four weeks 79 to 78 kg."""
    entry = _entry(hass, **{CONF_RATE_PER_WEEK: -0.25, CONF_RATE_PER_WEEK_FAST: -0.5})
    await _setup(hass, entry)
    frozen.move_to(START + timedelta(weeks=4))

    await _record(hass, entry, 78.5)
    assert _state(hass, "sensor.julien_status") == STATUS_ON_TRACK
    assert float(_state(hass, "sensor.julien_deviation")) == 0
    assert float(_state(hass, "sensor.julien_target_weight_today")) == pytest.approx(
        79.0
    )
    assert _attr(
        hass, "sensor.julien_target_weight_today", "target_weight_today_fast"
    ) == pytest.approx(78.0)

    # Inside the tolerance beyond either line is still on plan.
    await _record(hass, entry, 77.6)
    assert _state(hass, "sensor.julien_status") == STATUS_ON_TRACK
    assert float(_state(hass, "sensor.julien_deviation")) == pytest.approx(-0.4)

    await _record(hass, entry, 77.3)
    assert _state(hass, "sensor.julien_status") == STATUS_AHEAD
    assert float(_state(hass, "sensor.julien_deviation")) == pytest.approx(-0.7)

    await _record(hass, entry, 79.6)
    assert _state(hass, "sensor.julien_status") == STATUS_BEHIND
    assert float(_state(hass, "sensor.julien_deviation")) == pytest.approx(0.6)


async def test_a_range_is_shown_on_the_entities(hass: HomeAssistant, frozen) -> None:
    entry = _entry(hass, **{CONF_RATE_PER_WEEK: -0.25, CONF_RATE_PER_WEEK_FAST: -0.5})
    await _setup(hass, entry)
    assert _state(hass, "number.julien_rate_per_week") == "-0.25"
    assert _state(hass, "number.julien_rate_per_week_fast") == "-0.5"
    assert _state(hass, "number.julien_rate_percent_per_week") == "unavailable"
    assert _state(hass, "select.julien_rate_unit") == RATE_UNIT_KG
    assert float(_state(hass, "number.julien_target_weight")) == pytest.approx(77.5)
    assert _attr(
        hass, "number.julien_target_weight", "target_weight_fast"
    ) == pytest.approx(75.0)
    status = hass.states.get("sensor.julien_status").attributes
    assert status["has_range"] is True
    assert status["rate"] == -0.25
    assert status["rate_fast"] == -0.5
    assert status["direction"] == "lose"


async def test_without_a_range_the_fast_end_shows_the_single_value(
    hass: HomeAssistant, frozen, mock_entry: MockConfigEntry
) -> None:
    """Target mode derives one change and has no range to edit."""
    await _setup(hass, mock_entry)
    assert _state(hass, "number.julien_rate_per_week") == "-0.5"
    assert _state(hass, "number.julien_rate_per_week_fast") == "unavailable"
    assert hass.states.get("sensor.julien_status").attributes["has_range"] is False
    assert _attr(hass, "number.julien_target_weight", "target_weight_fast") is None


# ---------------------------------------------------------------------------
# Reached, by mode
# ---------------------------------------------------------------------------


async def test_a_rate_goal_is_not_reached_early(hass: HomeAssistant, frozen) -> None:
    """Arriving at the target of a change in week two is being too fast."""
    entry = _entry(hass, **{CONF_RATE_PER_WEEK: -0.5})
    await _setup(hass, entry)
    frozen.move_to(START + timedelta(weeks=2))
    await _record(hass, entry, 74.8)
    assert _state(hass, "sensor.julien_status") == STATUS_AHEAD


async def test_a_rate_goal_is_judged_on_its_last_day(
    hass: HomeAssistant, frozen
) -> None:
    entry = _entry(hass, **{CONF_RATE_PER_WEEK: 0.0, CONF_RATE_PER_WEEK_FAST: -0.5})
    await _setup(hass, entry)
    reached = async_capture_events(hass, EVENT_GOAL_REACHED)
    ended = async_capture_events(hass, EVENT_GOAL_ENDED)

    frozen.move_to(START + timedelta(days=69, hours=8))
    await _record(hass, entry, 79.2)
    assert _state(hass, "sensor.julien_status") == STATUS_ON_TRACK
    assert not reached

    frozen.move_to(START + timedelta(days=70, seconds=1))
    async_fire_time_changed(hass, START + timedelta(days=70, seconds=1))
    await hass.async_block_till_done()

    assert _state(hass, "sensor.julien_status") == STATUS_ENDED
    assert len(reached) == 1
    assert len(ended) == 1
    assert ended[0].data["reached"] is True


async def test_an_open_end_goal_is_reached_on_arrival(
    hass: HomeAssistant, frozen
) -> None:
    entry = _entry(
        hass,
        **{
            CONF_GOAL_MODE: MODE_OPEN_END,
            CONF_END_DATE: None,
            CONF_TARGET_WEIGHT: 75.0,
            CONF_RATE_PER_WEEK: -0.25,
            CONF_RATE_PER_WEEK_FAST: -0.5,
        },
    )
    await _setup(hass, entry)
    assert _state(hass, "date.julien_end_date") == "2026-07-18"
    assert _attr(hass, "date.julien_end_date", "end_date_fast") == "2026-05-09"

    frozen.move_to(START + timedelta(weeks=8))
    await _record(hass, entry, 74.9)
    assert _state(hass, "sensor.julien_status") == STATUS_REACHED


# ---------------------------------------------------------------------------
# Editing a range and its unit
# ---------------------------------------------------------------------------


async def test_the_fast_end_opens_a_range(hass: HomeAssistant, frozen) -> None:
    entry = _entry(hass, **{CONF_RATE_PER_WEEK: -0.25})
    await _setup(hass, entry)

    await _set(hass, "number.julien_rate_per_week_fast", -0.5)
    assert goal_data(entry)[CONF_RATE_PER_WEEK] == -0.25
    assert goal_data(entry)[CONF_RATE_PER_WEEK_FAST] == -0.5

    # The slow end alone moves within the range.
    await _set(hass, "number.julien_rate_per_week", -0.3)
    assert goal_data(entry)[CONF_RATE_PER_WEEK_FAST] == -0.5

    # Past the fast end it takes the fast end along.
    await _set(hass, "number.julien_rate_per_week", -0.7)
    assert goal_data(entry)[CONF_RATE_PER_WEEK] == -0.7
    assert CONF_RATE_PER_WEEK_FAST not in goal_data(entry)

    # A single value moves as one.
    await _set(hass, "number.julien_rate_per_week", -0.4)
    assert goal_data(entry)[CONF_RATE_PER_WEEK] == -0.4
    assert _state(hass, "number.julien_rate_per_week_fast") == "-0.4"


async def test_an_end_across_zero_takes_the_other_along(
    hass: HomeAssistant, frozen
) -> None:
    entry = _entry(hass, **{CONF_RATE_PER_WEEK: -0.25, CONF_RATE_PER_WEEK_FAST: -0.5})
    await _setup(hass, entry)
    await _set(hass, "number.julien_rate_per_week_fast", 0.2)
    assert goal_data(entry)[CONF_RATE_PER_WEEK] == 0.2
    assert CONF_RATE_PER_WEEK_FAST not in goal_data(entry)


async def test_switching_the_unit_converts_at_the_start_weight(
    hass: HomeAssistant, frozen
) -> None:
    entry = _entry(hass, **{CONF_RATE_PER_WEEK: -0.4, CONF_RATE_PER_WEEK_FAST: -0.8})
    await _setup(hass, entry)
    await hass.services.async_call(
        "select",
        "select_option",
        {"entity_id": "select.julien_rate_unit", "option": RATE_UNIT_PERCENT},
        blocking=True,
    )
    await hass.async_block_till_done()

    data = goal_data(entry)
    assert data[CONF_RATE_UNIT] == RATE_UNIT_PERCENT
    assert data[CONF_RATE_PERCENT_PER_WEEK] == -0.5
    assert data[CONF_RATE_PERCENT_PER_WEEK_FAST] == -1.0
    assert CONF_RATE_PER_WEEK not in data
    assert _state(hass, "number.julien_rate_per_week") == "unavailable"
    assert _state(hass, "number.julien_rate_percent_per_week") == "-0.5"
    assert float(_state(hass, "number.julien_target_weight")) == pytest.approx(
        80 * 0.995**10, abs=1e-3
    )


async def test_target_mode_refuses_percent(
    hass: HomeAssistant, frozen, mock_entry: MockConfigEntry
) -> None:
    await _setup(hass, mock_entry)
    with pytest.raises(ServiceValidationError) as raised:
        await hass.services.async_call(
            "select",
            "select_option",
            {"entity_id": "select.julien_rate_unit", "option": RATE_UNIT_PERCENT},
            blocking=True,
        )
    assert raised.value.translation_key == "rate_unit_target"


async def test_an_open_end_refuses_an_end_date_and_takes_a_target(
    hass: HomeAssistant, frozen
) -> None:
    entry = _entry(
        hass,
        **{
            CONF_GOAL_MODE: MODE_OPEN_END,
            CONF_END_DATE: None,
            CONF_TARGET_WEIGHT: 75.0,
            CONF_RATE_PER_WEEK: -0.5,
        },
    )
    await _setup(hass, entry)
    with pytest.raises(ServiceValidationError) as raised:
        await hass.services.async_call(
            "date",
            "set_value",
            {"entity_id": "date.julien_end_date", "date": "2026-09-01"},
            blocking=True,
        )
    assert raised.value.translation_key == "derived_value"

    await _set(hass, "number.julien_target_weight", 76.0)
    assert goal_data(entry)[CONF_END_DATE] == "2026-04-25"


# ---------------------------------------------------------------------------
# Actions
# ---------------------------------------------------------------------------


async def test_set_goal_in_percent_switches_the_unit(
    hass: HomeAssistant, frozen
) -> None:
    entry = _entry(hass, **{CONF_RATE_PER_WEEK: -0.5})
    await _setup(hass, entry)
    await hass.services.async_call(
        DOMAIN,
        SERVICE_SET_GOAL,
        {
            **ANCHOR,
            CONF_RATE_PERCENT_PER_WEEK: -0.5,
            CONF_RATE_PERCENT_PER_WEEK_FAST: -1,
        },
        blocking=True,
    )
    await hass.async_block_till_done()
    data = goal_data(entry)
    assert data[CONF_RATE_UNIT] == RATE_UNIT_PERCENT
    assert CONF_RATE_PER_WEEK not in data
    assert data[CONF_RATE_PERCENT_PER_WEEK_FAST] == -1


@pytest.mark.parametrize(
    ("values", "key"),
    [
        (
            {CONF_RATE_PER_WEEK: -0.5, CONF_RATE_PERCENT_PER_WEEK: -0.5},
            "rate_units_mixed",
        ),
        ({CONF_RATE_PER_WEEK: -0.5, CONF_RATE_PER_WEEK_FAST: 0.5}, "rate_crosses_zero"),
        ({CONF_TARGET_WEIGHT: 70.0}, "derived_value"),
    ],
)
async def test_set_goal_refuses_what_cannot_work(
    hass: HomeAssistant, frozen, values: dict, key: str
) -> None:
    entry = _entry(hass, **{CONF_RATE_PER_WEEK: -0.5})
    await _setup(hass, entry)
    with pytest.raises(ServiceValidationError) as raised:
        await hass.services.async_call(
            DOMAIN, SERVICE_SET_GOAL, {**ANCHOR, **values}, blocking=True
        )
    assert raised.value.translation_key == key
    assert goal_data(entry)[CONF_RATE_PER_WEEK] == -0.5


async def test_create_goal_with_an_open_end(hass: HomeAssistant, frozen) -> None:
    entry = make_entry(hass)
    await _setup(hass, entry)
    response = await hass.services.async_call(
        DOMAIN,
        SERVICE_CREATE_GOAL,
        {
            **ANCHOR,
            CONF_NAME: "Steady",
            CONF_GOAL_MODE: MODE_OPEN_END,
            CONF_START_WEIGHT: 80.0,
            CONF_TARGET_WEIGHT: 76.0,
            CONF_RATE_PERCENT_PER_WEEK: -0.5,
            CONF_RATE_PERCENT_PER_WEEK_FAST: -1,
        },
        blocking=True,
        return_response=True,
    )
    await hass.async_block_till_done()
    (goal_id,) = response["goals"].values()
    data = goal_data(entry, goal_id)
    assert data[CONF_RATE_UNIT] == RATE_UNIT_PERCENT
    assert data[CONF_END_DATE] > data[CONF_END_DATE_FAST]
    assert _state(hass, "select.julien_active_goal") == "Steady"


async def test_create_goal_with_an_open_end_takes_sizes(
    hass: HomeAssistant, frozen
) -> None:
    """The case from the card: 0.5 to 1 % a week, down to a lower target."""
    entry = make_entry(hass)
    await _setup(hass, entry)
    response = await hass.services.async_call(
        DOMAIN,
        SERVICE_CREATE_GOAL,
        {
            **ANCHOR,
            CONF_NAME: "Cut",
            CONF_GOAL_MODE: MODE_OPEN_END,
            CONF_START_WEIGHT: 72.514,
            CONF_TARGET_WEIGHT: 66.0,
            CONF_RATE_PERCENT_PER_WEEK: 0.5,
            CONF_RATE_PERCENT_PER_WEEK_FAST: 1,
        },
        blocking=True,
        return_response=True,
    )
    await hass.async_block_till_done()
    (goal_id,) = response["goals"].values()
    data = goal_data(entry, goal_id)
    assert data[CONF_RATE_PERCENT_PER_WEEK] == -0.5
    assert data[CONF_RATE_PERCENT_PER_WEEK_FAST] == -1.0
    assert data[CONF_END_DATE] > data[CONF_END_DATE_FAST]


async def test_an_open_end_number_takes_a_size(hass: HomeAssistant, frozen) -> None:
    """A size typed into one end moves that end, it does not flip the range."""
    entry = _entry(
        hass,
        **{
            CONF_GOAL_MODE: MODE_OPEN_END,
            CONF_END_DATE: None,
            CONF_TARGET_WEIGHT: 75.0,
            CONF_RATE_PER_WEEK: -0.25,
            CONF_RATE_PER_WEEK_FAST: -0.5,
        },
    )
    await _setup(hass, entry)
    await _set(hass, "number.julien_rate_per_week_fast", 0.75)
    data = goal_data(entry)
    assert (data[CONF_RATE_PER_WEEK], data[CONF_RATE_PER_WEEK_FAST]) == (-0.25, -0.75)

    # Past the fast end, it takes the fast end along, as with a sign.
    await _set(hass, "number.julien_rate_per_week", 1.0)
    data = goal_data(entry)
    assert data[CONF_RATE_PER_WEEK] == -1.0
    assert CONF_RATE_PER_WEEK_FAST not in data


async def test_create_goal_needs_what_its_mode_is_planned_by(
    hass: HomeAssistant, frozen
) -> None:
    entry = make_entry(hass)
    await _setup(hass, entry)
    with pytest.raises(ServiceValidationError) as raised:
        await hass.services.async_call(
            DOMAIN,
            SERVICE_CREATE_GOAL,
            {
                **ANCHOR,
                CONF_NAME: "Steady",
                CONF_GOAL_MODE: MODE_RATE,
                CONF_START_WEIGHT: 80.0,
                CONF_END_DATE: TEN_WEEKS_END,
            },
            blocking=True,
        )
    assert raised.value.translation_key == "missing_goal_value"


# ---------------------------------------------------------------------------
# The goal dialog
# ---------------------------------------------------------------------------


async def _flow(hass: HomeAssistant, entry: MockConfigEntry, mode: str, values: dict):
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_GOAL),
        context={"source": config_entries.SOURCE_USER},
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {CONF_NAME: "New", CONF_GOAL_MODE: mode, CONF_ACTIVATE: True},
    )
    result, values = await through_start(hass, result, values)
    assert result["step_id"] == "values"
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], values
    )
    await hass.async_block_till_done()
    return result


def _new_goal(entry: MockConfigEntry) -> dict:
    return next(
        dict(goal.data) for goal in entry.subentries.values() if goal.title == "New"
    )


async def test_the_dialog_stores_a_percent_range(hass: HomeAssistant, frozen) -> None:
    entry = make_entry(hass)
    await _setup(hass, entry)
    result = await _flow(
        hass,
        entry,
        MODE_RATE,
        {
            CONF_START_WEIGHT: 80.0,
            CONF_START_DATE: "2026-03-01",
            CONF_END_DATE: TEN_WEEKS_END,
            CONF_RATE_UNIT: RATE_UNIT_PERCENT,
            CONF_RATE_PER_WEEK: -1.0,
            CONF_RATE_PER_WEEK_FAST: -0.5,
            CONF_TOLERANCE: 0.5,
        },
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    data = _new_goal(entry)
    assert data[CONF_RATE_PERCENT_PER_WEEK] == -0.5
    assert data[CONF_RATE_PERCENT_PER_WEEK_FAST] == -1.0
    assert CONF_RATE_PER_WEEK not in data
    assert data[CONF_TARGET_WEIGHT] == pytest.approx(80 * 0.995**10, abs=1e-3)


async def test_the_dialog_asks_an_open_end_for_no_end_date(
    hass: HomeAssistant, frozen
) -> None:
    entry = make_entry(hass)
    await _setup(hass, entry)
    result = await _flow(
        hass,
        entry,
        MODE_OPEN_END,
        {
            CONF_START_WEIGHT: 80.0,
            CONF_START_DATE: "2026-03-01",
            CONF_TARGET_WEIGHT: 75.0,
            CONF_RATE_UNIT: RATE_UNIT_KG,
            CONF_RATE_PER_WEEK: -0.5,
        },
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert _new_goal(entry)[CONF_END_DATE] == TEN_WEEKS_END


async def test_the_dialog_takes_sizes_for_an_open_end(
    hass: HomeAssistant, frozen
) -> None:
    entry = make_entry(hass)
    await _setup(hass, entry)
    result = await _flow(
        hass,
        entry,
        MODE_OPEN_END,
        {
            CONF_START_WEIGHT: 80.0,
            CONF_START_DATE: "2026-03-01",
            CONF_TARGET_WEIGHT: 75.0,
            CONF_RATE_UNIT: RATE_UNIT_KG,
            CONF_RATE_PER_WEEK: 0.5,
        },
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert _new_goal(entry)[CONF_RATE_PER_WEEK] == -0.5
    assert _new_goal(entry)[CONF_END_DATE] == TEN_WEEKS_END


async def test_the_dialog_names_a_range_across_zero(
    hass: HomeAssistant, frozen
) -> None:
    entry = make_entry(hass)
    await _setup(hass, entry)
    result = await _flow(
        hass,
        entry,
        MODE_RATE,
        {
            CONF_START_WEIGHT: 80.0,
            CONF_START_DATE: "2026-03-01",
            CONF_END_DATE: TEN_WEEKS_END,
            CONF_RATE_UNIT: RATE_UNIT_KG,
            CONF_RATE_PER_WEEK: -0.25,
            CONF_RATE_PER_WEEK_FAST: 0.25,
        },
    )
    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {CONF_RATE_PER_WEEK_FAST: "rate_crosses_zero"}


# ---------------------------------------------------------------------------
# Trend in percent
# ---------------------------------------------------------------------------


async def test_the_trend_in_percent_is_per_week_of_the_measured_weight(
    hass: HomeAssistant, frozen, mock_entry: MockConfigEntry
) -> None:
    await _setup(hass, mock_entry)
    await _record(hass, mock_entry, 80.0)
    assert _state(hass, "sensor.julien_trend_percent") == "unknown"

    frozen.move_to(START + timedelta(days=3, hours=12))
    await _record(hass, mock_entry, 79.6)
    # 0.4 kg in half a week is 0.8 kg a week, 1 % of 80 kg.
    assert float(_state(hass, "sensor.julien_trend_percent")) == pytest.approx(-1.0)
