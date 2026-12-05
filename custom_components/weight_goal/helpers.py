"""Pure helpers for the Road to Weight Goal integration.

Everything in this module is free of Home Assistant state so it can be unit
tested on its own.
"""

from __future__ import annotations

import math
from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from datetime import date, datetime, time, timedelta, tzinfo
from typing import Any

from homeassistant.util import dt as dt_util

from .const import (
    ACTIVE_GOAL_NONE,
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
    DEFAULT_GOAL_MODE,
    DEFAULT_TOLERANCE,
    DIRECTION_GAIN,
    DIRECTION_LOSE,
    DIRECTION_MAINTAIN,
    MAX_PROJECTION_DAYS,
    MODE_OPEN_END,
    MODE_RATE,
    MODE_TARGET,
    RATE_UNIT_KG,
    RATE_UNIT_PERCENT,
)

#: A goal whose start and target differ by less than this is a "maintain" goal.
MAINTAIN_EPSILON = 0.01


def wall_clock(day: date, zone: tzinfo, at: time | None = None) -> datetime:
    """Return an aware datetime for a wall clock time on ``day``.

    Daylight saving handling:

    * Times that do not exist (the clock jumps over them) are moved forward to
      the first time that does exist on that day.
    * Ambiguous times (the clock passes them twice) resolve to the first
      occurrence, so a scheduled point in time fires exactly once.
    """
    wanted = datetime.combine(day, at or time.min)

    for offset_minutes in range(0, 24 * 60, 5):
        candidate_naive = wanted + timedelta(minutes=offset_minutes)
        if candidate_naive.date() != day and offset_minutes:
            break
        candidate = candidate_naive.replace(tzinfo=zone, fold=0)
        # A non-existent local time does not survive a UTC round trip.
        round_trip = candidate.astimezone(dt_util.UTC).astimezone(zone)
        if round_trip.replace(tzinfo=None) == candidate_naive:
            return candidate

    # Should not happen for any real time zone; fall back to plain attachment.
    return wanted.replace(tzinfo=zone, fold=0)


def next_local_midnight(now: datetime, zone: tzinfo) -> datetime:
    """Return the next wall clock midnight strictly after ``now``."""
    local_now = now.astimezone(zone)
    candidate = wall_clock(local_now.date(), zone)
    if candidate > now:
        return candidate
    return wall_clock(local_now.date() + timedelta(days=1), zone)


def parse_date(value: str | date | None) -> date | None:
    """Parse an ISO date, tolerating ``None`` and already parsed values."""
    if value is None:
        return None
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, date):
        return value
    try:
        return date.fromisoformat(value)
    except (TypeError, ValueError):
        return None


def goal_weeks(start: date | None, end: date | None) -> float | None:
    """Return the goal length in weeks, or ``None`` if the range is invalid.

    The end day counts towards the goal in full, so the span is one day longer
    than the plain difference. This is the same span
    :func:`planned_weight` interpolates over, which keeps the derived rate and
    the plotted plan line consistent.

    Calendar days are used rather than a fixed number of seconds, so a daylight
    saving change inside the range does not shift the result.
    """
    if start is None or end is None:
        return None
    if (end - start).days < 1:
        return None
    return ((end - start).days + 1) / 7


def goal_name_error(name: str, taken: Iterable[str]) -> str | None:
    """Why a goal name cannot be used, or ``None`` when it can.

    Names pick the goal in the active goal select, so they must differ from
    the other goals of the person, ignoring case, and from the option that
    stands for no goal. The key doubles as flow error and exception key.
    """
    if not name:
        return "invalid_name"
    if name.casefold() == ACTIVE_GOAL_NONE:
        return "reserved_name"
    if any(name.casefold() == other.casefold() for other in taken):
        return "name_taken"
    return None


def goal_tolerance(goal: Mapping[str, Any]) -> float:
    """Half width of a goal's on track band, in kg."""
    raw = goal.get(CONF_TOLERANCE)
    return DEFAULT_TOLERANCE if raw is None else float(raw)


#: Keys of the weekly change, slow end first, per unit.
RATE_KEYS: dict[str, tuple[str, str]] = {
    RATE_UNIT_KG: (CONF_RATE_PER_WEEK, CONF_RATE_PER_WEEK_FAST),
    RATE_UNIT_PERCENT: (CONF_RATE_PERCENT_PER_WEEK, CONF_RATE_PERCENT_PER_WEEK_FAST),
}

#: Everything a goal planned by its target has no use for. Its change is
#: derived, always in kilograms and never a range.
_RATE_INPUT_KEYS = (
    CONF_RATE_UNIT,
    CONF_RATE_PER_WEEK_FAST,
    CONF_RATE_PERCENT_PER_WEEK,
    CONF_RATE_PERCENT_PER_WEEK_FAST,
    CONF_TARGET_WEIGHT_FAST,
    CONF_END_DATE_FAST,
)


def goal_mode(goal: Mapping[str, Any]) -> str:
    """The goal mode, with goals stored before it existed planned by target."""
    return goal.get(CONF_GOAL_MODE) or DEFAULT_GOAL_MODE


def goal_rate_unit(goal: Mapping[str, Any]) -> str:
    """Unit of the weekly change. A goal planned by its target derives kg."""
    if goal_mode(goal) == MODE_TARGET:
        return RATE_UNIT_KG
    unit = goal.get(CONF_RATE_UNIT)
    return unit if unit in RATE_KEYS else RATE_UNIT_KG


def _number(value: Any) -> float | None:
    return None if value is None else float(value)


def goal_rates(goal: Mapping[str, Any]) -> tuple[float | None, float | None]:
    """Slow and fast end of the weekly change, in the goal's own unit.

    Without a range both are the same value. ``None`` when no change is set.
    """
    slow_key, fast_key = RATE_KEYS[goal_rate_unit(goal)]
    slow = _number(goal.get(slow_key))
    fast = _number(goal.get(fast_key))
    if slow is None:
        return None, None
    return slow, slow if fast is None else fast


def convert_rate(value: float, unit: str, to_unit: str, start_weight: float) -> float:
    """The same weekly change in the other unit, at the start weight.

    Exact for the first week only, which is all a unit switch needs: it hands
    the new fields a sensible value to start from rather than an empty one.
    """
    if unit == to_unit:
        return value
    if to_unit == RATE_UNIT_PERCENT:
        return round(value / start_weight * 100, 2)
    return round(value * start_weight / 100, 2)


def weeks_to_reach(
    start_weight: float, target_weight: float, rate: float, percent: bool
) -> float | None:
    """How long a change of ``rate`` a week takes from start to target.

    ``None`` when it never arrives: no change, or one that leads away.
    """
    if percent:
        factor = 1 + rate / 100
        if factor <= 0 or target_weight <= 0 or start_weight <= 0:
            return None
        if abs(math.log(factor)) < 1e-12:
            return None
        weeks = math.log(target_weight / start_weight) / math.log(factor)
    else:
        if abs(rate) < 1e-12:
            return None
        weeks = (target_weight - start_weight) / rate
    return weeks if weeks > 0 else None


def end_date_after(start: date, weeks: float) -> date:
    """Last day of a period of ``weeks`` starting on ``start``.

    The end day counts in full, like everywhere else, so the period is the
    smallest whole number of days that holds the weeks. Never shorter than the
    two days a goal needs at least.
    """
    days = math.ceil(round(weeks * 7, 6))
    return start + timedelta(days=max(2, days) - 1)


def open_end_rate(goal: Mapping[str, Any], rate: float | None) -> float | None:
    """A change per week of an open end goal, pointed at its target.

    Start and target weight already say which way the goal goes, so only the
    size of the change is asked for: 0.5 to 1 % a week means losing it on a
    goal below the start weight. The sign typed is dropped rather than refused,
    which is what someone who writes "lose 0.5 kg a week" means. Unchanged
    while start or target is missing, or when they are the same and there is
    no way to go; ``goal_error`` says so then.
    """
    if rate is None:
        return None
    start_weight = _number(goal.get(CONF_START_WEIGHT))
    target = _number(goal.get(CONF_TARGET_WEIGHT))
    if start_weight is None or target is None:
        return rate
    sign = direction_sign(direction_of(start_weight, target))
    if sign == 0:
        return rate
    # ``or 0.0`` keeps a zero from turning into -0.0.
    return abs(rate) * sign or 0.0


def normalise_goal(goal: Mapping[str, Any]) -> dict[str, Any]:
    """Fill in the derived values so start, target, change and dates agree.

    Of target weight, weekly change and end date the goal mode names the two
    that are given; the third is computed from them, so they can never drift
    apart. A range of the change is put in order, slow end first, and the end
    that a range derives is computed alongside. What belongs to another mode or
    unit is dropped. Without the values to derive from, the goal is returned
    otherwise as it is.
    """
    merged = dict(goal)
    mode = goal_mode(merged)
    start_weight = _number(merged.get(CONF_START_WEIGHT))
    start = parse_date(merged.get(CONF_START_DATE))

    if mode == MODE_TARGET:
        for key in _RATE_INPUT_KEYS:
            merged.pop(key, None)
        weeks = goal_weeks(start, parse_date(merged.get(CONF_END_DATE)))
        target = _number(merged.get(CONF_TARGET_WEIGHT))
        if start_weight is not None and weeks is not None and target is not None:
            merged[CONF_RATE_PER_WEEK] = round((target - start_weight) / weeks, 4)
        return merged

    unit = goal_rate_unit(merged)
    merged[CONF_RATE_UNIT] = unit
    slow_key, fast_key = RATE_KEYS[unit]
    for other, keys in RATE_KEYS.items():
        if other != unit:
            for key in keys:
                merged.pop(key, None)

    slow = _number(merged.get(slow_key))
    fast = _number(merged.get(fast_key))
    if mode == MODE_OPEN_END:
        slow, fast = (
            open_end_rate(merged, slow),
            open_end_rate(merged, fast),
        )
    if slow is None:
        slow, fast = fast, None
    if slow is not None and fast is not None and abs(fast) < abs(slow):
        slow, fast = fast, slow
    if slow is None:
        merged.pop(slow_key, None)
    else:
        merged[slow_key] = slow
    if fast is None or slow is None or abs(fast - slow) < 1e-9:
        merged.pop(fast_key, None)
        fast = slow
    else:
        merged[fast_key] = fast

    percent = unit == RATE_UNIT_PERCENT
    if mode == MODE_RATE:
        merged.pop(CONF_END_DATE_FAST, None)
        merged.pop(CONF_TARGET_WEIGHT_FAST, None)
        weeks = goal_weeks(start, parse_date(merged.get(CONF_END_DATE)))
        if start_weight is None or weeks is None or slow is None:
            return merged
        merged[CONF_TARGET_WEIGHT] = round(
            PlanLine(slow, percent, weeks).weight(start_weight, weeks), 3
        )
        if fast != slow:
            merged[CONF_TARGET_WEIGHT_FAST] = round(
                PlanLine(fast, percent, weeks).weight(start_weight, weeks), 3
            )
        return merged

    # Open end: the end dates are what is derived.
    merged.pop(CONF_TARGET_WEIGHT_FAST, None)
    merged.pop(CONF_END_DATE_FAST, None)
    target = _number(merged.get(CONF_TARGET_WEIGHT))
    if start_weight is None or start is None or target is None or slow is None:
        merged.pop(CONF_END_DATE, None)
        return merged
    slow_weeks = weeks_to_reach(start_weight, target, slow, percent)
    if slow_weeks is None or slow_weeks * 7 > MAX_PROJECTION_DAYS:
        # Never arrives; ``goal_error`` explains why. No end date also means
        # no usable goal, so nothing is planned against a line that never ends.
        merged.pop(CONF_END_DATE, None)
        return merged
    merged[CONF_END_DATE] = end_date_after(start, slow_weeks).isoformat()
    fast_weeks = weeks_to_reach(start_weight, target, fast, percent)
    if fast != slow and fast_weeks is not None:
        merged[CONF_END_DATE_FAST] = end_date_after(start, fast_weeks).isoformat()
    return merged


def goal_error(goal: Mapping[str, Any]) -> tuple[str, str] | None:
    """Why a goal's change cannot work, as a field and an error key.

    ``None`` when it can, or when values are still missing: a missing value
    is a form's business, not a contradiction. The key doubles as flow error
    and exception key.
    """
    mode = goal_mode(goal)
    if mode == MODE_TARGET:
        return None
    unit = goal_rate_unit(goal)
    slow_key, fast_key = RATE_KEYS[unit]
    slow, fast = goal_rates(goal)
    if slow is None or fast is None:
        return None
    if slow * fast < 0:
        return fast_key, "rate_crosses_zero"
    if mode != MODE_OPEN_END:
        return None
    start_weight = _number(goal.get(CONF_START_WEIGHT))
    target = _number(goal.get(CONF_TARGET_WEIGHT))
    if start_weight is None or target is None:
        return None
    percent = unit == RATE_UNIT_PERCENT
    for key, rate in ((slow_key, slow), (fast_key, fast)):
        weeks = weeks_to_reach(start_weight, target, rate, percent)
        if weeks is None:
            return key, "open_end_rate"
        if weeks * 7 > MAX_PROJECTION_DAYS:
            return key, "open_end_too_long"
    return None


@dataclass(frozen=True)
class PlanLine:
    """One edge of the plan: a change per week, applied for a while.

    In kilograms the line is straight. In percent the change applies to the
    weight the plan has reached so far, compounded week by week from the start
    weight, so the line bends: never to the weight actually measured, which
    would move the plan along with every reading. After ``weeks`` the line
    stays where it arrived.
    """

    rate: float
    percent: bool
    weeks: float

    def weight(self, start_weight: float, weeks: float) -> float:
        """Planned weight ``weeks`` after the start."""
        elapsed = min(max(weeks, 0.0), self.weeks)
        if self.percent:
            return start_weight * (1 + self.rate / 100) ** elapsed
        return start_weight + self.rate * elapsed


@dataclass(frozen=True)
class GoalPlan:
    """The plan of a goal: one line, or a slow and a fast one with a range.

    Everything between the two lines is on plan. Without a range both are the
    same line.
    """

    start_weight: float
    start: date
    end: date
    slow: PlanLine
    fast: PlanLine

    @property
    def weeks(self) -> float:
        """Length of the goal period in weeks; the end day counts in full."""
        return ((self.end - self.start).days + 1) / 7

    @property
    def has_range(self) -> bool:
        """Whether the slow and the fast line differ."""
        return self.slow != self.fast

    def elapsed(self, moment: datetime, zone: tzinfo) -> float:
        """Weeks of the plan elapsed at ``moment``, clamped to the period."""
        return plan_fraction(self.start, self.end, moment, zone) * self.weeks

    def weights(self, moment: datetime, zone: tzinfo) -> tuple[float, float]:
        """Planned weight of the slow and of the fast line at ``moment``."""
        weeks = self.elapsed(moment, zone)
        return (
            self.slow.weight(self.start_weight, weeks),
            self.fast.weight(self.start_weight, weeks),
        )


def goal_plan(goal: Mapping[str, Any]) -> GoalPlan | None:
    """The plan of a normalised goal, or ``None`` when it is incomplete.

    A goal planned by its target is a straight line onto the target over the
    whole period, the way it always was. A goal planned by its change runs its
    lines over the whole period. An open end goal runs each line until it
    meets the target, which the slow one does on the last day.
    """
    start_weight = _number(goal.get(CONF_START_WEIGHT))
    start = parse_date(goal.get(CONF_START_DATE))
    end = parse_date(goal.get(CONF_END_DATE))
    weeks = goal_weeks(start, end)
    if start_weight is None or weeks is None:
        return None
    mode = goal_mode(goal)
    if mode == MODE_TARGET:
        target = _number(goal.get(CONF_TARGET_WEIGHT))
        if target is None:
            return None
        line = PlanLine((target - start_weight) / weeks, False, weeks)
        return GoalPlan(start_weight, start, end, line, line)

    percent = goal_rate_unit(goal) == RATE_UNIT_PERCENT
    slow, fast = goal_rates(goal)
    if slow is None or fast is None:
        return None
    if mode == MODE_RATE:
        return GoalPlan(
            start_weight,
            start,
            end,
            PlanLine(slow, percent, weeks),
            PlanLine(fast, percent, weeks),
        )
    target = _number(goal.get(CONF_TARGET_WEIGHT))
    if target is None:
        return None
    slow_weeks = weeks_to_reach(start_weight, target, slow, percent)
    fast_weeks = weeks_to_reach(start_weight, target, fast, percent)
    if slow_weeks is None or fast_weeks is None:
        return None
    return GoalPlan(
        start_weight,
        start,
        end,
        PlanLine(slow, percent, min(slow_weeks, weeks)),
        PlanLine(fast, percent, min(fast_weeks, weeks)),
    )


def direction_of(start_weight: float, target_weight: float) -> str:
    """Classify the goal direction."""
    delta = target_weight - start_weight
    if delta < -MAINTAIN_EPSILON:
        return DIRECTION_LOSE
    if delta > MAINTAIN_EPSILON:
        return DIRECTION_GAIN
    return DIRECTION_MAINTAIN


def goal_direction(goal: Mapping[str, Any]) -> str | None:
    """Direction of a normalised goal, or ``None`` without its weights.

    Taken from where the fast end arrives. The slow end of a range may be
    "hold the weight", and a goal of "hold, or lose up to half a kilo a week"
    still loses.
    """
    start_weight = _number(goal.get(CONF_START_WEIGHT))
    target = _number(goal.get(CONF_TARGET_WEIGHT))
    if start_weight is None or target is None:
        return None
    fast_target = _number(goal.get(CONF_TARGET_WEIGHT_FAST))
    direction = direction_of(start_weight, target)
    if direction == DIRECTION_MAINTAIN and fast_target is not None:
        return direction_of(start_weight, fast_target)
    return direction


def derived_keys(mode: str) -> tuple[str, ...]:
    """What a goal mode computes and so does not accept as input."""
    if mode == MODE_TARGET:
        return (
            CONF_RATE_PER_WEEK,
            CONF_RATE_PER_WEEK_FAST,
            CONF_RATE_PERCENT_PER_WEEK,
            CONF_RATE_PERCENT_PER_WEEK_FAST,
            CONF_RATE_UNIT,
        )
    if mode == MODE_RATE:
        return (CONF_TARGET_WEIGHT,)
    return (CONF_END_DATE,)


def direction_sign(direction: str) -> int:
    """Return +1 for gaining, -1 for losing and 0 for maintaining."""
    if direction == DIRECTION_GAIN:
        return 1
    if direction == DIRECTION_LOSE:
        return -1
    return 0


def plan_fraction(start: date, end: date, moment: datetime, zone: tzinfo) -> float:
    """Share of the goal period elapsed at ``moment``, clamped to ``[0, 1]``.

    The period runs from wall clock midnight of the start day to wall clock
    midnight of the day *after* the end day, so the whole end day counts
    towards the goal.
    """
    begin = wall_clock(start, zone)
    finish = wall_clock(end + timedelta(days=1), zone)
    span = (finish - begin).total_seconds()
    if span <= 0:
        return 1.0
    fraction = (moment - begin).total_seconds() / span
    return min(1.0, max(0.0, fraction))


def planned_weight(
    start_weight: float,
    target_weight: float,
    start: date,
    end: date,
    moment: datetime,
    zone: tzinfo,
) -> float:
    """Return the planned weight at ``moment`` on a straight line.

    The line runs from the start weight at the beginning of the period to the
    target weight at its end; see :func:`plan_fraction`.
    """
    fraction = plan_fraction(start, end, moment, zone)
    return start_weight + (target_weight - start_weight) * fraction


def linear_rate(
    first: tuple[datetime, float], last: tuple[datetime, float]
) -> float | None:
    """Return the change per day between two measurements."""
    seconds = (last[0] - first[0]).total_seconds()
    if seconds <= 0:
        return None
    return (last[1] - first[1]) / (seconds / 86400)
