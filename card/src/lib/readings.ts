/**
 * The readings a goal can start from.
 *
 * A reading already is a day and a weight, which is all a start is, so the
 * forms offer the readings instead of asking for both. One per day, the first
 * of it: a goal starts on a day, and without the time two readings of the
 * same day could not be told apart. The same rule as `start_readings` in the
 * integration, so the card and the integration's dialog list the same days.
 */

import { formatDate, formatNumber, localeOf } from "./format";
import { fetchMeasurements } from "./measurements";
import { dayInZone, zonedMidnight } from "./plan";
import type { GoalModel } from "./goal";
import type { HomeAssistant, Measurement } from "../types";

export interface StartReading {
  /** `YYYY-MM-DD` in the instance's zone. */
  day: string;
  /** As measured, not rounded to the label. */
  weight: number;
}

/** The value of the "other start" option, next to the days. */
export const START_CUSTOM = "custom";

/** The first reading of each day, newest day first. */
export function startReadings(
  measurements: Measurement[],
  timeZone: string,
): StartReading[] {
  const first = new Map<string, StartReading>();
  const ordered = [...measurements].sort((a, b) => a.t - b.t);
  for (const measurement of ordered) {
    const day = dayInZone(measurement.t, timeZone);
    if (!first.has(day)) {
      first.set(day, { day, weight: measurement.v });
    }
  }
  return [...first.values()].sort((a, b) => b.day.localeCompare(a.day));
}

/**
 * The start readings of a goal.
 *
 * Always the integration's own readings, whatever source the chart uses: the
 * recorder still holds readings that were deleted or ignored, and a goal
 * should not start from one of those. Shares the chart's cache when the chart
 * asks for the same.
 */
export async function loadStartReadings(
  hass: HomeAssistant,
  model: GoalModel,
): Promise<StartReading[]> {
  const measurements = await fetchMeasurements(hass, {
    source: "measurements",
    target: model.context.target,
    stamp: model.stamp,
  });
  return startReadings(measurements, hass.config?.time_zone ?? "UTC");
}

export function readingLabel(
  hass: HomeAssistant | undefined,
  reading: StartReading,
  unit: string,
): string {
  const zone = hass?.config?.time_zone ?? "UTC";
  const day = localeOf(hass).toLowerCase().startsWith("de")
    ? // As the integration's dialog lists it, `_reading_label` there.
      reading.day.split("-").reverse().join(".")
    : formatDate(hass, zonedMidnight(reading.day, zone), true);
  return `${day} · ${formatNumber(hass, reading.weight, 1)} ${unit}`;
}

/** The reading a goal starts from, if its start is one; matched exactly. */
export function matchingReading(
  readings: StartReading[],
  startDate: string | null,
  startWeight: number | null,
): StartReading | null {
  if (!startDate || startWeight === null) {
    return null;
  }
  return (
    readings.find(
      (reading) => reading.day === startDate && Math.abs(reading.weight - startWeight) < 1e-6,
    ) ?? null
  );
}
