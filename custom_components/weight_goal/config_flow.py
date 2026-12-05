"""Config and options flow for Road to Weight Goal."""

from __future__ import annotations

from datetime import date
from typing import Any

import voluptuous as vol
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    ConfigSubentryFlow,
    OptionsFlow,
    SubentryFlowResult,
)
from homeassistant.const import CONF_NAME
from homeassistant.core import callback
from homeassistant.util import dt as dt_util
from homeassistant.helpers.selector import (
    ActionSelector,
    BooleanSelector,
    DateSelector,
    EntitySelector,
    EntitySelectorConfig,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
)

from .const import (
    CONF_ACTIVATE,
    CONF_ALLOW_MANUAL,
    CONF_END_DATE,
    CONF_GOAL_MODE,
    CONF_MAX_JUMP,
    CONF_MAX_WEIGHT,
    CONF_MIN_WEIGHT,
    CONF_OVERDUE_DAYS,
    CONF_RATE_PER_WEEK,
    CONF_RATE_PER_WEEK_FAST,
    CONF_RATE_UNIT,
    CONF_RECALCULATION_INTERVAL,
    CONF_SCRIPT_GOAL_ENDED,
    CONF_SCRIPT_GOAL_REACHED,
    CONF_SCRIPT_MEASUREMENT,
    CONF_SCRIPT_OVERDUE,
    CONF_SCRIPT_STATUS_CHANGED,
    CONF_SOURCE_ENTITY,
    CONF_START_DATE,
    CONF_START_WEIGHT,
    CONF_TARGET_WEIGHT,
    CONF_TOLERANCE,
    CONF_TREND_WINDOW_DAYS,
    DEFAULT_ALLOW_MANUAL,
    DEFAULT_GOAL_MODE,
    DEFAULT_MAX_JUMP,
    DEFAULT_MAX_WEIGHT,
    DEFAULT_MIN_WEIGHT,
    DEFAULT_OVERDUE_DAYS,
    DEFAULT_RECALCULATION_INTERVAL,
    DEFAULT_TOLERANCE,
    DEFAULT_TREND_WINDOW_DAYS,
    DOMAIN,
    GOAL_MODES,
    MODE_OPEN_END,
    MODE_RATE,
    MODE_TARGET,
    RATE_LIMIT_PER_WEEK,
    RATE_UNITS,
    SUBENTRY_GOAL,
)
from .helpers import (
    RATE_KEYS,
    goal_error,
    goal_name_error,
    goal_plan,
    goal_rate_unit,
    goal_rates,
    goal_weeks,
    normalise_goal,
    parse_date,
)

SCRIPT_OPTIONS = (
    CONF_SCRIPT_MEASUREMENT,
    CONF_SCRIPT_STATUS_CHANGED,
    CONF_SCRIPT_GOAL_REACHED,
    CONF_SCRIPT_GOAL_ENDED,
    CONF_SCRIPT_OVERDUE,
)


def _number(minimum: float, maximum: float, step: float, unit: str | None = None):
    config = NumberSelectorConfig(
        min=minimum, max=maximum, step=step, mode=NumberSelectorMode.BOX
    )
    if unit is not None:
        # The change per week has none of its own: its unit is a field of
        # the form, next to it.
        config["unit_of_measurement"] = unit
    return NumberSelector(config)


USER_SCHEMA = vol.Schema(
    {
        vol.Required(CONF_NAME): TextSelector(),
        vol.Optional(CONF_SOURCE_ENTITY): EntitySelector(
            EntitySelectorConfig(domain=["sensor", "number", "input_number"])
        ),
    }
)


class WeightGoalConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle the initial configuration."""

    VERSION = 3

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask for a name and the weight source; goals are added afterwards."""
        errors: dict[str, str] = {}
        if user_input is not None:
            name = user_input[CONF_NAME].strip()
            if not name:
                errors[CONF_NAME] = "invalid_name"
            else:
                self._async_abort_entries_match({CONF_NAME: name})
                options = {
                    CONF_MIN_WEIGHT: DEFAULT_MIN_WEIGHT,
                    CONF_MAX_WEIGHT: DEFAULT_MAX_WEIGHT,
                    CONF_TREND_WINDOW_DAYS: DEFAULT_TREND_WINDOW_DAYS,
                    CONF_MAX_JUMP: DEFAULT_MAX_JUMP,
                    CONF_RECALCULATION_INTERVAL: DEFAULT_RECALCULATION_INTERVAL,
                }
                source = user_input.get(CONF_SOURCE_ENTITY)
                # With a scale connected, manual entry starts off: an accidental
                # value is easy to produce and awkward to remove again.
                options[CONF_ALLOW_MANUAL] = not source
                if source:
                    options[CONF_SOURCE_ENTITY] = source
                return self.async_create_entry(
                    title=name, data={CONF_NAME: name}, options=options
                )

        return self.async_show_form(
            step_id="user", data_schema=USER_SCHEMA, errors=errors
        )

    @staticmethod
    @callback
    def async_get_options_flow(entry: ConfigEntry) -> WeightGoalOptionsFlow:
        """Return the options flow."""
        return WeightGoalOptionsFlow()

    @classmethod
    @callback
    def async_get_supported_subentry_types(
        cls, config_entry: ConfigEntry
    ) -> dict[str, type[ConfigSubentryFlow]]:
        """Goals are the subentries of a person."""
        return {SUBENTRY_GOAL: GoalSubentryFlow}


class WeightGoalOptionsFlow(OptionsFlow):
    """Handle the options."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show the settings menu."""
        return self.async_show_menu(
            step_id="init", menu_options=["settings", "actions"]
        )

    async def async_step_settings(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Edit the behavioural settings."""
        options = self.config_entry.options
        if user_input is not None:
            merged = dict(options)
            merged.update(user_input)
            if merged[CONF_MIN_WEIGHT] >= merged[CONF_MAX_WEIGHT]:
                return self.async_show_form(
                    step_id="settings",
                    data_schema=self._settings_schema(merged),
                    errors={"base": "invalid_range"},
                )
            return self.async_create_entry(data=merged)

        return self.async_show_form(
            step_id="settings", data_schema=self._settings_schema(options)
        )

    def _settings_schema(self, options: dict[str, Any]) -> vol.Schema:
        return vol.Schema(
            {
                vol.Optional(
                    CONF_SOURCE_ENTITY,
                    description={"suggested_value": options.get(CONF_SOURCE_ENTITY)},
                ): EntitySelector(
                    EntitySelectorConfig(domain=["sensor", "number", "input_number"])
                ),
                vol.Required(
                    CONF_MIN_WEIGHT,
                    default=options.get(CONF_MIN_WEIGHT, DEFAULT_MIN_WEIGHT),
                ): _number(1, 500, 0.5, "kg"),
                vol.Required(
                    CONF_MAX_WEIGHT,
                    default=options.get(CONF_MAX_WEIGHT, DEFAULT_MAX_WEIGHT),
                ): _number(1, 500, 0.5, "kg"),
                vol.Required(
                    CONF_TREND_WINDOW_DAYS,
                    default=options.get(
                        CONF_TREND_WINDOW_DAYS, DEFAULT_TREND_WINDOW_DAYS
                    ),
                ): _number(0, 90, 1, "d"),
                vol.Required(
                    CONF_MAX_JUMP, default=options.get(CONF_MAX_JUMP, DEFAULT_MAX_JUMP)
                ): _number(0, 50, 0.5, "kg"),
                vol.Required(
                    CONF_ALLOW_MANUAL,
                    default=options.get(CONF_ALLOW_MANUAL, DEFAULT_ALLOW_MANUAL),
                ): BooleanSelector(),
                vol.Required(
                    CONF_RECALCULATION_INTERVAL,
                    default=options.get(
                        CONF_RECALCULATION_INTERVAL, DEFAULT_RECALCULATION_INTERVAL
                    ),
                ): _number(0, 1440, 1, "min"),
            }
        )

    async def async_step_actions(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Edit the optional script actions."""
        options = self.config_entry.options
        if user_input is not None:
            merged = dict(options)
            for key in SCRIPT_OPTIONS:
                value = user_input.get(key)
                if value:
                    merged[key] = value
                else:
                    merged.pop(key, None)
            return self.async_create_entry(data=merged)

        schema = vol.Schema(
            {
                vol.Optional(
                    key, description={"suggested_value": options.get(key)}
                ): ActionSelector()
                for key in SCRIPT_OPTIONS
            }
        )
        return self.async_show_form(step_id="actions", data_schema=schema)


#: The field of the start step, and its option for typing the start instead.
START = "start"
START_CUSTOM = "custom"

_MONTHS_EN = (
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
)


def _reading_label(day: date, weight: float, language: str) -> str:
    """A reading as the start step lists it: its day and its weight.

    The options of a select carry finished labels, and a flow only knows the
    instance's language, not the user's, so this is that language's form for
    the two languages the integration speaks and ISO for any other.
    """
    if language.startswith("de"):
        weight_text = f"{weight:.1f}".replace(".", ",")
        return f"{day.day:02d}.{day.month:02d}.{day.year} · {weight_text} kg"
    if language.startswith("en"):
        return f"{_MONTHS_EN[day.month - 1]} {day.day}, {day.year} · {weight:.1f} kg"
    return f"{day.isoformat()} · {weight:.1f} kg"


def _form_field(key: str) -> str:
    """The form field a goal key is asked for in; the change has one pair."""
    for slow_key, fast_key in RATE_KEYS.values():
        if key == slow_key:
            return CONF_RATE_PER_WEEK
        if key == fast_key:
            return CONF_RATE_PER_WEEK_FAST
    return key


class GoalSubentryFlow(ConfigSubentryFlow):
    """Add a goal to a person, or change one.

    The values come last, because they are what the goal mode the first step
    chose is planned by: two of target weight, change per week and end date.
    Offering all three and ignoring one would be a form that lies about what
    it uses.

    The start in between is picked from the readings, one per day, since a
    reading already is a day and a weight. Typing them is the way out for a
    goal that starts on a day without one, which a planned goal always does.

    The change is asked for in a pair of fields whatever its unit, with the
    unit next to them; it is stored under the keys of that unit.
    """

    def __init__(self) -> None:
        """Initialise."""
        self._goal: dict[str, Any] = {}
        self._name = ""
        self._activate = True

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Name, goal mode and whether the new goal becomes active."""
        return await self._async_step_basics("user", user_input)

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Same as adding, prefilled. Activating is the select's job here."""
        if user_input is None and not self._name:
            goal = self._get_reconfigure_subentry()
            self._goal = dict(goal.data)
            self._name = goal.title
        return await self._async_step_basics("reconfigure", user_input)

    async def _async_step_basics(
        self, step_id: str, user_input: dict[str, Any] | None
    ) -> SubentryFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            name = user_input[CONF_NAME].strip()
            if error := self._name_error(name):
                errors[CONF_NAME] = error
            else:
                self._name = name
                self._goal[CONF_GOAL_MODE] = user_input[CONF_GOAL_MODE]
                self._activate = user_input.get(CONF_ACTIVATE, False)
                return await self.async_step_start()

        fields: dict[Any, Any] = {
            vol.Required(CONF_NAME, default=self._name): TextSelector(),
            vol.Required(
                CONF_GOAL_MODE,
                default=self._goal.get(CONF_GOAL_MODE, DEFAULT_GOAL_MODE),
            ): SelectSelector(
                SelectSelectorConfig(
                    options=list(GOAL_MODES),
                    translation_key=CONF_GOAL_MODE,
                    mode=SelectSelectorMode.DROPDOWN,
                )
            ),
        }
        if step_id == "user":
            fields[vol.Required(CONF_ACTIVATE, default=True)] = BooleanSelector()
        return self.async_show_form(
            step_id=step_id, data_schema=vol.Schema(fields), errors=errors
        )

    def _name_error(self, name: str) -> str | None:
        """Names pick the goal in the active goal select, so they must differ."""
        own = self._reconfigure_subentry_id if self.source == "reconfigure" else None
        return goal_name_error(
            name,
            (
                goal.title
                for goal_id, goal in self._get_entry().subentries.items()
                if goal_id != own
            ),
        )

    def _manager(self) -> Any:
        return getattr(self._get_entry(), "runtime_data", None)

    async def async_step_start(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Where the goal starts: one of the readings, or typed in."""
        manager = self._manager()
        readings = [] if manager is None else manager.start_readings()
        if not readings:
            return await self.async_step_start_custom()
        if user_input is not None:
            chosen = user_input[START]
            for day, weight in readings:
                if day.isoformat() == chosen:
                    self._goal[CONF_START_DATE] = chosen
                    self._goal[CONF_START_WEIGHT] = weight
                    return await self.async_step_values()
            return await self.async_step_start_custom()

        language = self.hass.config.language or "en"
        options: list[dict[str, str]] = [
            {"value": day.isoformat(), "label": _reading_label(day, weight, language)}
            for day, weight in readings
        ]
        # The label comes from the translations; this one is only the fallback.
        options.append({"value": START_CUSTOM, "label": START_CUSTOM})
        schema = vol.Schema(
            {
                vol.Required(
                    START, default=self._start_choice(readings)
                ): SelectSelector(
                    SelectSelectorConfig(
                        options=options,
                        translation_key=START,
                        mode=SelectSelectorMode.DROPDOWN,
                    )
                )
            }
        )
        return self.async_show_form(step_id="start", data_schema=schema)

    def _start_choice(self, readings: list[tuple[date, float]]) -> str:
        """The option shown first: the reading the goal starts from.

        A new goal starts from the latest reading. A goal being changed keeps
        its start, which is a reading only if day and weight both match one;
        otherwise it was typed, and typing it again is where it is shown.
        """
        start_date = self._goal.get(CONF_START_DATE)
        start_weight = self._goal.get(CONF_START_WEIGHT)
        if start_date is None or start_weight is None:
            return readings[0][0].isoformat()
        for day, weight in readings:
            if (
                day.isoformat() == str(start_date)
                and abs(weight - float(start_weight)) < 1e-6
            ):
                return day.isoformat()
        return START_CUSTOM

    async def async_step_start_custom(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Start date and start weight, typed in."""
        if user_input is not None:
            self._goal[CONF_START_DATE] = user_input[CONF_START_DATE]
            self._goal[CONF_START_WEIGHT] = user_input[CONF_START_WEIGHT]
            return await self.async_step_values()

        entry = self._get_entry()
        manager = self._manager()
        current = None if manager is None else manager.current_weight
        minimum = float(entry.options.get(CONF_MIN_WEIGHT, DEFAULT_MIN_WEIGHT))
        maximum = float(entry.options.get(CONF_MAX_WEIGHT, DEFAULT_MAX_WEIGHT))
        weight = self._goal.get(CONF_START_WEIGHT, current)
        day = self._goal.get(CONF_START_DATE, dt_util.now().date().isoformat())
        schema = vol.Schema(
            {
                vol.Required(
                    CONF_START_WEIGHT,
                    description={} if weight is None else {"suggested_value": weight},
                ): _number(minimum, maximum, 0.1, "kg"),
                vol.Required(
                    CONF_START_DATE, description={"suggested_value": day}
                ): DateSelector(),
            }
        )
        return self.async_show_form(step_id="start_custom", data_schema=schema)

    async def async_step_values(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """The values the goal mode is planned by, and the tolerance and
        overdue days of the goal. The start is set by the steps before."""
        mode = self._goal.get(CONF_GOAL_MODE, MODE_TARGET)
        errors: dict[str, str] = {}
        if user_input is not None:
            goal = self._from_form({**self._goal}, user_input, mode)
            if mode != MODE_OPEN_END and goal_weeks(
                parse_date(goal.get(CONF_START_DATE)),
                parse_date(goal.get(CONF_END_DATE)),
            ) is None:
                errors[CONF_END_DATE] = "invalid_dates"
            else:
                goal = normalise_goal(goal)
                if error := goal_error(goal):
                    errors[_form_field(error[0])] = error[1]
                elif goal_plan(goal) is None:
                    errors["base"] = "invalid_dates"
                else:
                    return self._async_finish(goal)
            # Shown again with what was typed, not with what was stored.
            self._goal = self._from_form({**self._goal}, user_input, mode)

        entry = self._get_entry()
        manager = self._manager()
        # A new goal starts from the settings of the active one, the way it
        # starts from the latest weight; there is no second place to set them.
        active = None if manager is None else manager.active_goal
        template = {} if active is None else active.data
        minimum = float(entry.options.get(CONF_MIN_WEIGHT, DEFAULT_MIN_WEIGHT))
        maximum = float(entry.options.get(CONF_MAX_WEIGHT, DEFAULT_MAX_WEIGHT))

        def suggested(key: str, fallback: Any = None) -> dict[str, Any]:
            value = self._goal.get(key, fallback)
            return {} if value is None else {"suggested_value": value}

        def shown(value: Any) -> dict[str, Any]:
            return {} if value is None else {"suggested_value": value}

        fields: dict[Any, Any] = {}
        if mode != MODE_OPEN_END:
            fields[
                vol.Required(CONF_END_DATE, description=suggested(CONF_END_DATE))
            ] = DateSelector()
        if mode != MODE_RATE:
            fields[
                vol.Required(
                    CONF_TARGET_WEIGHT, description=suggested(CONF_TARGET_WEIGHT)
                )
            ] = _number(minimum, maximum, 0.1, "kg")
        if mode != MODE_TARGET:
            # A goal switched over from target mode starts from the change its
            # target worked out to, in kg.
            slow, fast = goal_rates(self._goal)
            if slow is None and self._goal.get(CONF_RATE_PER_WEEK) is not None:
                slow = float(self._goal[CONF_RATE_PER_WEEK])
            fields[
                vol.Required(
                    CONF_RATE_UNIT, default=goal_rate_unit(self._goal)
                )
            ] = SelectSelector(
                SelectSelectorConfig(
                    options=list(RATE_UNITS),
                    translation_key=CONF_RATE_UNIT,
                    mode=SelectSelectorMode.LIST,
                )
            )
            fields[vol.Required(CONF_RATE_PER_WEEK, description=shown(slow))] = (
                _number(-RATE_LIMIT_PER_WEEK, RATE_LIMIT_PER_WEEK, 0.01)
            )
            fields[
                vol.Optional(
                    CONF_RATE_PER_WEEK_FAST,
                    description=shown(None if fast == slow else fast),
                )
            ] = _number(-RATE_LIMIT_PER_WEEK, RATE_LIMIT_PER_WEEK, 0.01)
        fields[
            vol.Required(
                CONF_TOLERANCE,
                default=self._goal.get(
                    CONF_TOLERANCE, template.get(CONF_TOLERANCE, DEFAULT_TOLERANCE)
                ),
            )
        ] = _number(0, 20, 0.1, "kg")
        fields[
            vol.Required(
                CONF_OVERDUE_DAYS,
                default=self._goal.get(
                    CONF_OVERDUE_DAYS,
                    template.get(CONF_OVERDUE_DAYS, DEFAULT_OVERDUE_DAYS),
                ),
            )
        ] = _number(0, 90, 1, "d")
        return self.async_show_form(
            step_id="values", data_schema=vol.Schema(fields), errors=errors
        )

    @staticmethod
    def _from_form(
        goal: dict[str, Any], user_input: dict[str, Any], mode: str
    ) -> dict[str, Any]:
        """Merge the form into a goal, the change under the keys of its unit."""
        values = dict(user_input)
        slow = values.pop(CONF_RATE_PER_WEEK, None)
        fast = values.pop(CONF_RATE_PER_WEEK_FAST, None)
        goal.update(values)
        for keys in RATE_KEYS.values():
            for key in keys:
                goal.pop(key, None)
        if mode == MODE_TARGET:
            return goal
        slow_key, fast_key = RATE_KEYS[goal_rate_unit(goal)]
        if slow is not None:
            goal[slow_key] = slow
        if fast is not None:
            goal[fast_key] = fast
        if mode == MODE_OPEN_END:
            goal.pop(CONF_END_DATE, None)
        return goal

    @callback
    def _async_finish(self, goal: dict[str, Any]) -> SubentryFlowResult:
        if self.source == "reconfigure":
            return self.async_update_and_abort(
                self._get_entry(),
                self._get_reconfigure_subentry(),
                title=self._name,
                data=goal,
            )
        return self.async_create_entry(
            title=self._name, data={**goal, CONF_ACTIVATE: self._activate}
        )
