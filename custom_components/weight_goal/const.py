"""Constants for the Road to Weight Goal integration."""

from __future__ import annotations

from datetime import time
from typing import Final

DOMAIN: Final = "weight_goal"

# --- Configuration keys (stored in ConfigEntry.options) -----------------------

CONF_SOURCE_ENTITY: Final = "source_entity"
CONF_MIN_WEIGHT: Final = "min_weight"
CONF_MAX_WEIGHT: Final = "max_weight"
CONF_TREND_WINDOW_DAYS: Final = "trend_window_days"
CONF_MAX_JUMP: Final = "max_jump"
CONF_ALLOW_MANUAL: Final = "allow_manual_entry"
CONF_RECALCULATION_INTERVAL: Final = "recalculation_interval"

#: Subentry id of the goal everything is computed against. Absent means no
#: goal is active; every goal stays in the list either way.
CONF_ACTIVE_GOAL: Final = "active_goal"

# --- Goal keys (stored in the data of a ``goal`` subentry) --------------------

SUBENTRY_GOAL: Final = "goal"

#: Asked in the flow that creates a goal and carried in its data only until the
#: manager has made the new goal the active one. The flow cannot do that
#: itself: the subentry id is only known once the flow has finished.
CONF_ACTIVATE: Final = "activate"

CONF_GOAL_MODE: Final = "goal_mode"
CONF_START_WEIGHT: Final = "start_weight"
CONF_TARGET_WEIGHT: Final = "target_weight"
CONF_RATE_PER_WEEK: Final = "rate_per_week"
CONF_START_DATE: Final = "start_date"
CONF_END_DATE: Final = "end_date"
CONF_TOLERANCE: Final = "tolerance"
CONF_OVERDUE_DAYS: Final = "overdue_days"

#: Whether the weekly change is given in kilograms or in percent of the
#: planned weight. Only a goal planned by its change has one; a goal planned
#: by its target always derives kilograms.
CONF_RATE_UNIT: Final = "rate_unit"
#: The other end of an optional range of the weekly change. Without one the
#: change is a single value, and so is everything derived from it.
CONF_RATE_PER_WEEK_FAST: Final = "rate_per_week_fast"
CONF_RATE_PERCENT_PER_WEEK: Final = "rate_percent_per_week"
CONF_RATE_PERCENT_PER_WEEK_FAST: Final = "rate_percent_per_week_fast"
#: Derived from a range: where the fast end of the plan arrives. In rate mode
#: that is a second target weight, in open end mode a second, earlier end date.
CONF_TARGET_WEIGHT_FAST: Final = "target_weight_fast"
CONF_END_DATE_FAST: Final = "end_date_fast"

#: Everything that defines a goal. ``CONF_GOAL_MODE`` belongs to the goal too:
#: one goal can be planned by its target, the next by its weekly rate. So do
#: the tolerance, which decides how a goal came out, and the weigh-in rhythm,
#: which a strict phase and a holding phase want different.
GOAL_KEYS: Final = (
    CONF_GOAL_MODE,
    CONF_START_WEIGHT,
    CONF_TARGET_WEIGHT,
    CONF_TARGET_WEIGHT_FAST,
    CONF_RATE_UNIT,
    CONF_RATE_PER_WEEK,
    CONF_RATE_PER_WEEK_FAST,
    CONF_RATE_PERCENT_PER_WEEK,
    CONF_RATE_PERCENT_PER_WEEK_FAST,
    CONF_START_DATE,
    CONF_END_DATE,
    CONF_END_DATE_FAST,
    CONF_TOLERANCE,
    CONF_OVERDUE_DAYS,
)

CONF_SCRIPT_MEASUREMENT: Final = "script_measurement"
CONF_SCRIPT_STATUS_CHANGED: Final = "script_status_changed"
CONF_SCRIPT_GOAL_REACHED: Final = "script_goal_reached"
CONF_SCRIPT_GOAL_ENDED: Final = "script_goal_ended"
CONF_SCRIPT_OVERDUE: Final = "script_overdue"

# --- Goal modes ---------------------------------------------------------------

#: Of target weight, weekly change and end date two are given and the third is
#: derived. Each mode is named after what it is planned by; the third mode,
#: target and change with the end derived, has no end date of its own.
MODE_TARGET: Final = "target"
MODE_RATE: Final = "rate"
MODE_OPEN_END: Final = "open_end"
GOAL_MODES: Final = [MODE_TARGET, MODE_RATE, MODE_OPEN_END]

RATE_UNIT_KG: Final = "kg"
RATE_UNIT_PERCENT: Final = "percent"
RATE_UNITS: Final = [RATE_UNIT_KG, RATE_UNIT_PERCENT]

# --- Defaults -----------------------------------------------------------------

DEFAULT_GOAL_MODE: Final = MODE_TARGET
DEFAULT_MIN_WEIGHT: Final = 20.0
DEFAULT_MAX_WEIGHT: Final = 300.0
DEFAULT_TOLERANCE: Final = 0.5
DEFAULT_TREND_WINDOW_DAYS: Final = 7
DEFAULT_OVERDUE_DAYS: Final = 3
DEFAULT_MAX_JUMP: Final = 0.0
DEFAULT_ALLOW_MANUAL: Final = True
DEFAULT_RECALCULATION_INTERVAL: Final = 0

# --- Internal tuning ----------------------------------------------------------

#: How long the internal history keeps a measurement. The card draws the chart
#: from it, so it has to cover a whole goal, not just the trend window. Fixed
#: rather than tied to the goal: a start date can be moved, a dropped reading
#: cannot come back.
RETENTION_DAYS: Final = 730

#: Safety ceiling on the internal history. Never reached by one weigh-in a day
#: over ``RETENTION_DAYS``; it only stops a source that reports every few
#: seconds from growing the storage file without bound. Hitting it is logged.
MAX_MEASUREMENTS: Final = 5000

#: Window used for the projection. Deliberately independent of
#: ``CONF_TREND_WINDOW_DAYS`` so that switching the trend sensor off does not
#: silently disable the projection as well.
PROJECTION_WINDOW_DAYS: Final = 14

#: Missed timers older than this are dropped instead of fired on start up.
CATCHUP_GRACE_HOURS: Final = 24

#: Anything further out than this is reported as unknown.
MAX_PROJECTION_DAYS: Final = 3650

RATE_LIMIT_PER_WEEK: Final = 5.0
#: The same bound for a change in percent: 5 % of the weight a week is far
#: beyond anything a plan should ask for, in either direction.
RATE_LIMIT_PERCENT: Final = 5.0

#: Option of the active goal select that stands for "no goal active". Goal
#: names are free text, so this one name is refused for a goal.
ACTIVE_GOAL_NONE: Final = "none"

STORAGE_VERSION: Final = 1

# --- Entity keys --------------------------------------------------------------

KEY_START_WEIGHT: Final = "start_weight"
KEY_TARGET_WEIGHT: Final = "target_weight"
KEY_RATE_PER_WEEK: Final = "rate_per_week"
KEY_RATE_PER_WEEK_FAST: Final = "rate_per_week_fast"
KEY_RATE_PERCENT_PER_WEEK: Final = "rate_percent_per_week"
KEY_RATE_PERCENT_PER_WEEK_FAST: Final = "rate_percent_per_week_fast"
KEY_RATE_UNIT: Final = "rate_unit"
KEY_TREND_PERCENT: Final = "trend_percent"
KEY_TOLERANCE: Final = "tolerance"
KEY_OVERDUE_DAYS: Final = "overdue_days"
KEY_MANUAL_WEIGHT: Final = "manual_weight"
KEY_MANUAL_DATE: Final = "manual_date"
KEY_START_DATE: Final = "start_date"
KEY_END_DATE: Final = "end_date"
KEY_WEIGHT: Final = "weight"
KEY_TARGET_WEIGHT_TODAY: Final = "target_weight_today"
KEY_DEVIATION: Final = "deviation"
KEY_TREND: Final = "trend"
KEY_WEIGHT_PROGRESS: Final = "weight_progress"
KEY_TIME_PROGRESS: Final = "time_progress"
KEY_REMAINING: Final = "remaining"
KEY_PROJECTED_DATE: Final = "projected_date"
KEY_STATUS: Final = "status"
KEY_LAST_MEASUREMENT: Final = "last_measurement"
KEY_RECORD_WEIGHT: Final = "record_weight"
KEY_ACTIVE_GOAL: Final = "active_goal"

# --- Statuses -----------------------------------------------------------------

STATUS_NO_GOAL: Final = "no_goal"
STATUS_AHEAD: Final = "ahead"
STATUS_ON_TRACK: Final = "on_track"
STATUS_BEHIND: Final = "behind"
STATUS_REACHED: Final = "reached"
STATUS_ENDED: Final = "ended"
#: The active goal starts on a later day; there is no plan to compare with yet.
STATUS_UPCOMING: Final = "upcoming"

STATUSES: Final = [
    STATUS_NO_GOAL,
    STATUS_UPCOMING,
    STATUS_AHEAD,
    STATUS_ON_TRACK,
    STATUS_BEHIND,
    STATUS_REACHED,
    STATUS_ENDED,
]

# --- Directions ---------------------------------------------------------------

DIRECTION_LOSE: Final = "lose"
DIRECTION_MAINTAIN: Final = "maintain"
DIRECTION_GAIN: Final = "gain"

# --- Services -----------------------------------------------------------------

SERVICE_RECORD_WEIGHT: Final = "record_weight"
SERVICE_SET_GOAL: Final = "set_goal"
SERVICE_RESET_GOAL: Final = "reset_goal"
SERVICE_IGNORE_LAST_MEASUREMENT: Final = "ignore_last_measurement"
SERVICE_GET_MEASUREMENTS: Final = "get_measurements"
SERVICE_IMPORT_HISTORY: Final = "import_history"
SERVICE_DELETE_MEASUREMENT: Final = "delete_measurement"
SERVICE_CREATE_GOAL: Final = "create_goal"

ATTR_WEIGHT: Final = "weight"
ATTR_TIMESTAMP: Final = "timestamp"
ATTR_DAYS: Final = "days"
ATTR_REPLACE: Final = "replace"
ATTR_WRITE_STATISTICS: Final = "write_statistics"
ATTR_TOLERANCE_MINUTES: Final = "tolerance_minutes"

#: Default window used to match a timestamp against a stored measurement.
DEFAULT_MATCH_MINUTES: Final = 5

#: Wall clock time a backdated manual measurement is stored at.
#:
#: The entry form asks for a day, not for a minute, so the time has to be
#: invented. Noon is the least wrong invention: it survives every daylight
#: saving shift without landing on the neighbouring day, and it sorts after a
#: morning reading from a scale, so a value typed in by hand afterwards becomes
#: the one that day ends on rather than being overruled by the scale.
MANUAL_BACKDATE_TIME: Final = time(12, 0)

# --- Events -------------------------------------------------------------------

EVENT_MEASUREMENT_RECORDED: Final = f"{DOMAIN}_measurement_recorded"
EVENT_STATUS_CHANGED: Final = f"{DOMAIN}_status_changed"
EVENT_GOAL_REACHED: Final = f"{DOMAIN}_goal_reached"
EVENT_GOAL_ENDED: Final = f"{DOMAIN}_goal_ended"
EVENT_MEASUREMENT_OVERDUE: Final = f"{DOMAIN}_measurement_overdue"

# --- Measurement sources ------------------------------------------------------

SOURCE_MANUAL: Final = "manual"
SOURCE_SENSOR: Final = "sensor"
SOURCE_SERVICE: Final = "service"
SOURCE_IMPORT: Final = "import"
#: A daily mean from the long term statistics, imported for a day the recorder
#: no longer has single readings for. Kept apart from ``import`` because it is
#: not a weigh-in, and a reading for the same day always replaces it.
SOURCE_STATISTICS: Final = "statistics"

