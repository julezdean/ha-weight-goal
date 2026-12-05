"""Picking the start of a goal from the readings."""

from __future__ import annotations

from datetime import date, datetime, timedelta

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant import config_entries
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.weight_goal.config_flow import (
    START,
    START_CUSTOM,
    _reading_label,
)
from custom_components.weight_goal.const import (
    CONF_ACTIVATE,
    CONF_END_DATE,
    CONF_GOAL_MODE,
    CONF_START_DATE,
    CONF_START_WEIGHT,
    CONF_TARGET_WEIGHT,
    MODE_TARGET,
    SUBENTRY_GOAL,
)

from .conftest import GOAL_ID, goal_data

#: 10 March 2026, 12:00 UTC.
NOW = datetime(2026, 3, 10, 12, 0, tzinfo=dt_util.UTC)


@pytest.fixture
async def weighed(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, mock_entry: MockConfigEntry
) -> MockConfigEntry:
    """Three days of readings in Berlin, two of them on the 9th."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOW)
    assert await hass.config_entries.async_setup(mock_entry.entry_id)
    await hass.async_block_till_done()
    manager = mock_entry.runtime_data
    for stamp, weight in (
        # 23:30 UTC on the 7th is already the 8th in Berlin.
        (datetime(2026, 3, 7, 23, 30, tzinfo=dt_util.UTC), 80.2),
        (datetime(2026, 3, 9, 6, 0, tzinfo=dt_util.UTC), 79.814),
        (datetime(2026, 3, 9, 19, 0, tzinfo=dt_util.UTC), 80.4),
        (datetime(2026, 3, 10, 6, 0, tzinfo=dt_util.UTC), 79.6),
    ):
        assert await manager.async_record_weight(weight, timestamp=stamp)
    await hass.async_block_till_done()
    return mock_entry


def test_the_label_follows_the_instance_language() -> None:
    day = date(2026, 12, 5)
    assert _reading_label(day, 72.514, "de") == "05.12.2026 · 72,5 kg"
    assert _reading_label(day, 72.514, "en") == "Dec 5, 2026 · 72.5 kg"
    assert _reading_label(day, 72.514, "nl") == "2026-12-05 · 72.5 kg"


async def test_each_day_offers_its_first_reading(weighed: MockConfigEntry) -> None:
    """In the zone of the instance, newest day first."""
    assert weighed.runtime_data.start_readings() == [
        (date(2026, 3, 10), 79.6),
        (date(2026, 3, 9), 79.814),
        (date(2026, 3, 8), 80.2),
    ]


async def _start_step(hass: HomeAssistant, entry: MockConfigEntry, source: str):
    context = {"source": source}
    if source == config_entries.SOURCE_RECONFIGURE:
        context["subentry_id"] = GOAL_ID
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_GOAL), context=context
    )
    basics = {CONF_NAME: "New", CONF_GOAL_MODE: MODE_TARGET}
    if source == config_entries.SOURCE_USER:
        basics[CONF_ACTIVATE] = False
    return await hass.config_entries.subentries.async_configure(
        result["flow_id"], basics
    )


def _default(result) -> str:
    for key in result["data_schema"].schema:
        if str(key) == START:
            return key.default()
    raise AssertionError("no start field")


async def test_a_new_goal_starts_from_a_picked_reading(
    hass: HomeAssistant, weighed: MockConfigEntry
) -> None:
    result = await _start_step(hass, weighed, config_entries.SOURCE_USER)
    assert result["step_id"] == START
    options = result["data_schema"].schema[START].config["options"]
    assert [option["value"] for option in options] == [
        "2026-03-10",
        "2026-03-09",
        "2026-03-08",
        START_CUSTOM,
    ]
    assert options[1]["label"] == "Mar 9, 2026 · 79.8 kg"
    # The latest reading comes first and is what an untouched form picks.
    assert _default(result) == "2026-03-10"

    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {START: "2026-03-09"}
    )
    assert result["step_id"] == "values"
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {CONF_TARGET_WEIGHT: 76.0, CONF_END_DATE: "2026-06-30"},
    )
    await hass.async_block_till_done()
    assert result["type"] is FlowResultType.CREATE_ENTRY
    data = result["data"]
    # The weight as measured, not as listed.
    assert data[CONF_START_WEIGHT] == 79.814
    assert data[CONF_START_DATE] == "2026-03-09"


async def test_other_start_asks_for_day_and_weight(
    hass: HomeAssistant, weighed: MockConfigEntry
) -> None:
    result = await _start_step(hass, weighed, config_entries.SOURCE_USER)
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {START: START_CUSTOM}
    )
    assert result["step_id"] == "start_custom"
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {CONF_START_WEIGHT: 78.0, CONF_START_DATE: "2026-04-01"}
    )
    assert result["step_id"] == "values"
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {CONF_TARGET_WEIGHT: 75.0, CONF_END_DATE: "2026-06-30"},
    )
    await hass.async_block_till_done()
    assert result["data"][CONF_START_WEIGHT] == 78.0
    assert result["data"][CONF_START_DATE] == "2026-04-01"


async def test_without_readings_the_start_is_typed(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, mock_entry: MockConfigEntry
) -> None:
    freezer.move_to(NOW)
    assert await hass.config_entries.async_setup(mock_entry.entry_id)
    await hass.async_block_till_done()
    result = await _start_step(hass, mock_entry, config_entries.SOURCE_USER)
    assert result["step_id"] == "start_custom"


async def test_changing_a_goal_keeps_its_start_picked(
    hass: HomeAssistant, weighed: MockConfigEntry
) -> None:
    """A start that is a reading shows as that reading, otherwise as typed."""
    entry = weighed
    hass.config_entries.async_update_subentry(
        entry,
        entry.subentries[GOAL_ID],
        data={
            **goal_data(entry),
            CONF_START_DATE: "2026-03-09",
            CONF_START_WEIGHT: 79.814,
        },
    )
    await hass.async_block_till_done()
    result = await _start_step(hass, entry, config_entries.SOURCE_RECONFIGURE)
    assert _default(result) == "2026-03-09"

    hass.config_entries.async_update_subentry(
        entry,
        entry.subentries[GOAL_ID],
        data={**goal_data(entry), CONF_START_WEIGHT: 79.5},
    )
    await hass.async_block_till_done()
    result = await _start_step(hass, entry, config_entries.SOURCE_RECONFIGURE)
    assert _default(result) == START_CUSTOM
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {START: START_CUSTOM}
    )
    assert result["step_id"] == "start_custom"
    # What it was typed as before is offered again.
    fields = {str(key): key for key in result["data_schema"].schema}
    assert fields[CONF_START_WEIGHT].description == {"suggested_value": 79.5}


async def test_a_reading_after_the_end_still_ends_in_the_values_step(
    hass: HomeAssistant, weighed: MockConfigEntry
) -> None:
    """The start is set before the end; a clash is reported at the end date."""
    result = await _start_step(hass, weighed, config_entries.SOURCE_USER)
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {START: "2026-03-10"}
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {
            CONF_TARGET_WEIGHT: 76.0,
            CONF_END_DATE: (date(2026, 3, 10) - timedelta(days=5)).isoformat(),
        },
    )
    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {CONF_END_DATE: "invalid_dates"}
