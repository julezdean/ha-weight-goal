"""Number entities for Road to Weight Goal."""

from __future__ import annotations

from typing import Any

from homeassistant.components.number import (
    ENTITY_ID_FORMAT,
    NumberDeviceClass,
    NumberEntity,
    NumberMode,
)
from homeassistant.const import PERCENTAGE, UnitOfMass, UnitOfTime
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import WeightGoalConfigEntry
from .const import (
    CONF_OVERDUE_DAYS,
    CONF_START_WEIGHT,
    CONF_TARGET_WEIGHT,
    CONF_TOLERANCE,
    DOMAIN,
    KEY_MANUAL_WEIGHT,
    KEY_OVERDUE_DAYS,
    KEY_RATE_PER_WEEK,
    KEY_RATE_PER_WEEK_FAST,
    KEY_RATE_PERCENT_PER_WEEK,
    KEY_RATE_PERCENT_PER_WEEK_FAST,
    KEY_START_WEIGHT,
    KEY_TARGET_WEIGHT,
    KEY_TOLERANCE,
    MODE_TARGET,
    RATE_LIMIT_PER_WEEK,
    RATE_LIMIT_PERCENT,
    RATE_UNIT_KG,
    RATE_UNIT_PERCENT,
)
from .entity import WeightGoalEntity
from .manager import WeightGoalManager


async def async_setup_entry(
    hass: HomeAssistant,
    entry: WeightGoalConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the number entities."""
    manager = entry.runtime_data
    async_add_entities(
        [
            StartWeightNumber(manager),
            TargetWeightNumber(manager),
            RatePerWeekNumber(manager),
            RatePerWeekFastNumber(manager),
            RatePercentNumber(manager),
            RatePercentFastNumber(manager),
            ToleranceNumber(manager),
            OverdueDaysNumber(manager),
            ManualWeightNumber(manager),
        ]
    )


class WeightGoalNumber(WeightGoalEntity, NumberEntity):
    """Base class for the number entities."""

    entity_id_format = ENTITY_ID_FORMAT
    _attr_mode = NumberMode.BOX


class _WeightNumber(WeightGoalNumber):
    """A number holding a weight in kilograms."""

    _attr_device_class = NumberDeviceClass.WEIGHT
    _attr_native_unit_of_measurement = UnitOfMass.KILOGRAMS
    _attr_native_step = 0.1
    _attr_suggested_display_precision = 1

    @property
    def native_min_value(self) -> float:
        """Lower bound from the options."""
        return self._manager.min_weight

    @property
    def native_max_value(self) -> float:
        """Upper bound from the options."""
        return self._manager.max_weight


class StartWeightNumber(_WeightNumber):
    """The weight the goal started from."""

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        super().__init__(manager, KEY_START_WEIGHT)

    @property
    def available(self) -> bool:
        """Only while a goal is active; there is nothing to show or edit else."""
        return self._manager.active_goal is not None

    @property
    def native_value(self) -> float | None:
        """Return the configured start weight."""
        return self._manager.start_weight

    async def async_set_native_value(self, value: float) -> None:
        """Store a new start weight."""
        await self._manager.async_set_goal(**{CONF_START_WEIGHT: value})


class TargetWeightNumber(_WeightNumber):
    """The weight the goal aims for."""

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        super().__init__(manager, KEY_TARGET_WEIGHT)

    @property
    def available(self) -> bool:
        """Only while a goal is active; there is nothing to show or edit else."""
        return self._manager.active_goal is not None

    @property
    def native_value(self) -> float | None:
        """Return the configured or derived target weight.

        With a range of the change in rate mode, where its slow end arrives.
        """
        return self._manager.target_weight

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Where the fast end of a range arrives, in rate mode."""
        return {"target_weight_fast": self._manager.target_weight_fast}

    async def async_set_native_value(self, value: float) -> None:
        """Store a new target weight; refused in rate mode, which derives it."""
        await self._manager.async_set_goal(**{CONF_TARGET_WEIGHT: value})


class _RateNumber(WeightGoalNumber):
    """One end of the planned weight change per week, in one unit.

    Each unit has its own entities rather than one entity whose unit follows
    the goal: a unit that changes under an entity turns its history into a
    mix of two scales. The pair of the unit the active goal does not use is
    unavailable.

    Without a range the fast end shows the same value as the slow one.
    """

    _attr_native_step = 0.01
    _unit: str = RATE_UNIT_KG
    _fast: bool = False

    @property
    def available(self) -> bool:
        """While a goal is active and plans in this unit."""
        return (
            self._manager.active_goal is not None
            and self._manager.rate_unit == self._unit
            and (not self._fast or self._manager.goal_mode != MODE_TARGET)
        )

    @property
    def native_value(self) -> float | None:
        """Return the configured or derived value, at the precision of the step.

        In target mode the rate is derived and carries four decimals, which
        is a precision the goal does not have and that the step of 0.01 cannot
        express: a box offering them invites an accuracy nobody can enter.
        Only the display is rounded. The stored option keeps every decimal, so
        switching the goal mode derives the same target back rather than moving
        it by a rounding error.

        ``suggested_display_precision`` would be the obvious way to say this,
        but it is a sensor feature and a number entity ignores it.
        """
        slow, fast = self._manager.rates(self._unit)
        value = fast if self._fast else slow
        return None if value is None else round(value, 2)

    async def async_set_native_value(self, value: float) -> None:
        """Store a new end; refused in target mode, which derives the rate."""
        await self._manager.async_set_rate(value, unit=self._unit, fast=self._fast)


class RatePerWeekNumber(_RateNumber):
    """The planned weight change per week; the slow end of a range."""

    _attr_native_unit_of_measurement = f"{UnitOfMass.KILOGRAMS}/w"
    _attr_native_min_value = -RATE_LIMIT_PER_WEEK
    _attr_native_max_value = RATE_LIMIT_PER_WEEK

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        super().__init__(manager, KEY_RATE_PER_WEEK)


class RatePerWeekFastNumber(RatePerWeekNumber):
    """The fast end of a range of the weekly change, in kg."""

    _fast = True

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        WeightGoalNumber.__init__(self, manager, KEY_RATE_PER_WEEK_FAST)


class RatePercentNumber(_RateNumber):
    """The planned change per week in percent; the slow end of a range."""

    _attr_native_unit_of_measurement = f"{PERCENTAGE}/w"
    _attr_native_min_value = -RATE_LIMIT_PERCENT
    _attr_native_max_value = RATE_LIMIT_PERCENT
    _unit = RATE_UNIT_PERCENT

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        super().__init__(manager, KEY_RATE_PERCENT_PER_WEEK)


class RatePercentFastNumber(RatePercentNumber):
    """The fast end of a range of the weekly change, in percent."""

    _fast = True

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        WeightGoalNumber.__init__(self, manager, KEY_RATE_PERCENT_PER_WEEK_FAST)


class ToleranceNumber(WeightGoalNumber):
    """Half width of the band around the plan of the active goal."""

    _attr_device_class = NumberDeviceClass.WEIGHT
    _attr_native_unit_of_measurement = UnitOfMass.KILOGRAMS
    _attr_native_step = 0.1
    _attr_native_min_value = 0
    _attr_native_max_value = 20

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        super().__init__(manager, KEY_TOLERANCE)

    @property
    def available(self) -> bool:
        """Only while a goal is active; there is nothing to show or edit else."""
        return self._manager.active_goal is not None

    @property
    def native_value(self) -> float | None:
        """Return the tolerance of the active goal."""
        return self._manager.tolerance

    async def async_set_native_value(self, value: float) -> None:
        """Store a new tolerance."""
        await self._manager.async_set_goal(**{CONF_TOLERANCE: value})


class OverdueDaysNumber(WeightGoalNumber):
    """Days without a reading before the active goal reminds of one."""

    _attr_native_unit_of_measurement = UnitOfTime.DAYS
    _attr_native_step = 1
    _attr_native_min_value = 0
    _attr_native_max_value = 90

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        super().__init__(manager, KEY_OVERDUE_DAYS)

    @property
    def available(self) -> bool:
        """Only while a goal is active; there is nothing to show or edit else."""
        return self._manager.active_goal is not None

    @property
    def native_value(self) -> int | None:
        """Return the overdue days of the active goal. Zero is off."""
        return self._manager.overdue_days

    async def async_set_native_value(self, value: float) -> None:
        """Store new overdue days."""
        await self._manager.async_set_goal(**{CONF_OVERDUE_DAYS: int(value)})


class ManualWeightNumber(_WeightNumber):
    """Holds a weight until the confirm button records it.

    Deliberately not a one step entry: an entity that records on every change
    turns a mistyped value into a measurement that then has to be hunted down
    and deleted again.
    """

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        super().__init__(manager, KEY_MANUAL_WEIGHT)

    @property
    def available(self) -> bool:
        """Unavailable while a scale is the configured source."""
        return self._manager.manual_entry_enabled

    @property
    def native_value(self) -> float | None:
        """Return the staged weight."""
        return self._manager.manual_weight

    @property
    def extra_state_attributes(self) -> dict[str, bool]:
        """Expose whether this value still needs confirming."""
        return {"pending": self._manager.manual_pending}

    async def async_set_native_value(self, value: float) -> None:
        """Stage the value; the confirm button records it."""
        if not self._manager.manual_entry_enabled:
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key="manual_entry_disabled"
            )
        await self._manager.async_stage_manual_weight(value)
