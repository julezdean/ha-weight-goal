"""Select entities for Road to Weight Goal: the active goal and its unit."""

from __future__ import annotations

from typing import Any

from homeassistant.components.select import ENTITY_ID_FORMAT, SelectEntity
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import WeightGoalConfigEntry
from .const import (
    ACTIVE_GOAL_NONE,
    DOMAIN,
    KEY_ACTIVE_GOAL,
    KEY_RATE_UNIT,
    MODE_TARGET,
    RATE_UNITS,
)
from .entity import WeightGoalEntity
from .manager import WeightGoalManager


async def async_setup_entry(
    hass: HomeAssistant,
    entry: WeightGoalConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the select entities."""
    manager = entry.runtime_data
    async_add_entities([ActiveGoalSelect(manager), RateUnitSelect(manager)])


class ActiveGoalSelect(WeightGoalEntity, SelectEntity):
    """Picks the goal the sensors, the status and the events follow.

    One entity rather than a switch per goal, so "only one goal is active" is
    a property of the entity instead of a rule switches have to keep between
    themselves.

    The goal list rides along as an attribute so a card can draw every goal
    without a service call. It is left out of the recorder: it changes with
    every edit of any goal, and its history says nothing the goals do not.
    """

    entity_id_format = ENTITY_ID_FORMAT
    _attr_icon = "mdi:flag-checkered"
    _unrecorded_attributes = frozenset({"goals"})

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        super().__init__(manager, KEY_ACTIVE_GOAL)

    @property
    def options(self) -> list[str]:
        """No goal, then every goal by name, earliest start first."""
        return [ACTIVE_GOAL_NONE, *(goal.title for goal in self._manager.goals)]

    @property
    def current_option(self) -> str:
        """Name of the active goal."""
        goal = self._manager.active_goal
        return ACTIVE_GOAL_NONE if goal is None else goal.title

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Every goal with its values and outcome."""
        return {"goals": self._manager.goals_payload()}

    async def async_select_option(self, option: str) -> None:
        """Make the named goal active."""
        if option == ACTIVE_GOAL_NONE:
            await self._manager.async_set_active_goal(None)
            return
        for goal in self._manager.goals:
            if goal.title == option:
                await self._manager.async_set_active_goal(goal.subentry_id)
                return
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key="unknown_goal"
        )


class RateUnitSelect(WeightGoalEntity, SelectEntity):
    """Whether the weekly change of the active goal is in kg or in percent.

    Switching converts the values at the start weight, so the fields of the
    new unit start from the same change rather than from nothing. A goal
    planned by its target derives its change, always in kg, and refuses
    percent.
    """

    entity_id_format = ENTITY_ID_FORMAT
    _attr_icon = "mdi:percent-outline"

    def __init__(self, manager: WeightGoalManager) -> None:
        """Initialise."""
        super().__init__(manager, KEY_RATE_UNIT)
        self._attr_options = list(RATE_UNITS)

    @property
    def available(self) -> bool:
        """Only while a goal is active; there is nothing to show or edit else."""
        return self._manager.active_goal is not None

    @property
    def current_option(self) -> str:
        """The unit of the active goal."""
        return self._manager.rate_unit

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Whether the unit can be changed at all, for a card to grey it out."""
        return {"derived": self._manager.goal_mode == MODE_TARGET}

    async def async_select_option(self, option: str) -> None:
        """Switch the unit of the change."""
        await self._manager.async_set_rate_unit(option)
