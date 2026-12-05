/**
 * The planned trajectory, ported from `helpers.py` of the integration.
 *
 * The card draws the same line the backend computes, so
 * `sensor.<name>_target_weight_today` and the point the plan line passes
 * through "now" must agree. Any change here has a counterpart in
 * `custom_components/weight_goal/helpers.py`.
 */

import type { Direction } from "../types";

/** Start and target closer than this make it a "maintain" goal. */
export const MAINTAIN_EPSILON = 0.01;

const DAY_MS = 86_400_000;

/**
 * Offset of a time zone from UTC at a given instant, in milliseconds.
 *
 * `Intl` is the only way to ask the browser about a zone it is not running in,
 * and Home Assistant's configured zone is frequently not the browser's.
 */
function zoneOffset(instant: number, timeZone: string): number {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const parts: Record<string, number> = {};
  for (const part of formatter.formatToParts(new Date(instant))) {
    if (part.type !== "literal") {
      parts[part.type] = Number(part.value);
    }
  }
  const asUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
  );
  // Sub-second parts are dropped by the formatter; ignore them on both sides.
  return asUtc - Math.floor(instant / 1000) * 1000;
}

/**
 * Wall clock midnight of an ISO date (`YYYY-MM-DD`) in `timeZone`, as epoch ms.
 *
 * Two passes: the first guesses the offset from UTC midnight, the second uses
 * the offset that actually applies at the resulting instant. That resolves the
 * two days a year on which the offset changes.
 */
export function zonedMidnight(isoDate: string, timeZone: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate);
  if (!match) {
    return null;
  }
  const utcMidnight = Date.UTC(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
  );
  let guess = utcMidnight - zoneOffset(utcMidnight, timeZone);
  guess = utcMidnight - zoneOffset(guess, timeZone);
  return guess;
}

/**
 * Today as `YYYY-MM-DD` in `timeZone`, or in the browser's zone without one.
 *
 * The browser is frequently somewhere else than the instance, and a date field
 * prefilled with the browser's idea of today would be off by a day for anyone
 * travelling -- exactly the person most likely to be catching up on readings.
 */
export function todayInZone(timeZone?: string): string {
  return dayInZone(Date.now(), timeZone);
}

/** The day an instant falls on in `timeZone`, as `YYYY-MM-DD`. */
export function dayInZone(instant: number, timeZone?: string): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(instant));
  const field = (type: string): string =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${field("year")}-${field("month")}-${field("day")}`;
}

export function addDays(isoDate: string, days: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate);
  if (!match) {
    return isoDate;
  }
  const shifted = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) +
      days * DAY_MS,
  );
  return shifted.toISOString().slice(0, 10);
}

/**
 * One edge of the plan: a change per week, applied for a while.
 *
 * In kilograms the line is straight. In percent the change applies to the
 * weight the plan has reached so far, compounded week by week from the start
 * weight, so the line bends. After `weeks` the line stays where it arrived.
 * Mirrors `PlanLine` in `helpers.py`.
 */
export interface PlanLine {
  rate: number;
  percent: boolean;
  weeks: number;
}

export function lineWeight(line: PlanLine, startWeight: number, weeks: number): number {
  const elapsed = Math.min(Math.max(weeks, 0), line.weeks);
  if (line.percent) {
    return startWeight * (1 + line.rate / 100) ** elapsed;
  }
  return startWeight + line.rate * elapsed;
}

/** How long a change of `rate` a week takes from start to target, or `null`
 * when it never arrives. Mirrors `weeks_to_reach` in `helpers.py`. */
export function weeksToReach(
  startWeight: number,
  targetWeight: number,
  rate: number,
  percent: boolean,
): number | null {
  let weeks: number;
  if (percent) {
    const factor = 1 + rate / 100;
    if (factor <= 0 || targetWeight <= 0 || startWeight <= 0) {
      return null;
    }
    if (Math.abs(Math.log(factor)) < 1e-12) {
      return null;
    }
    weeks = Math.log(targetWeight / startWeight) / Math.log(factor);
  } else {
    if (Math.abs(rate) < 1e-12) {
      return null;
    }
    weeks = (targetWeight - startWeight) / rate;
  }
  return weeks > 0 ? weeks : null;
}

export interface Goal {
  startWeight: number;
  /** Where the slow line arrives; with a single value, where the plan does. */
  targetWeight: number;
  /** Epoch ms of wall clock midnight on the first day. */
  begin: number;
  /** Epoch ms of wall clock midnight after the last day. */
  finish: number;
  /** Length of the period in weeks; the end day counts in full. */
  weeks: number;
  slow: PlanLine;
  /** The same line as `slow` without a range. */
  fast: PlanLine;
  hasRange: boolean;
}

export type GoalMode = "target" | "rate" | "open_end";

export type RateUnit = "kg" | "percent";

/** Everything the plan is built from, as the integration reports it. */
export interface GoalInput {
  startWeight: number | null;
  targetWeight: number | null;
  startDate: string | null;
  /** The latest end of a range. */
  endDate: string | null;
  /** `null` on integration versions before the modes; read as `target`. */
  mode?: GoalMode | null;
  unit?: RateUnit | null;
  /** The change per week in `unit`, the slow end of a range. */
  rate?: number | null;
  /** The fast end; the same as `rate`, or `null`, without a range. */
  rateFast?: number | null;
}

/**
 * Build the plan, or `null` when the configuration is incomplete.
 *
 * The end day counts towards the goal in full, so the window runs to midnight
 * of the following day — the same span `goal_weeks()` divides by. Mirrors
 * `goal_plan` in `helpers.py`: by target, a straight line onto the target over
 * the whole period; by change, its lines over the whole period; with an open
 * end, each line until it meets the target.
 */
export function buildGoal(input: GoalInput, timeZone: string): Goal | null {
  const { startWeight, targetWeight, startDate, endDate } = input;
  if (
    startWeight === null ||
    targetWeight === null ||
    !startDate ||
    !endDate ||
    !Number.isFinite(startWeight) ||
    !Number.isFinite(targetWeight)
  ) {
    return null;
  }
  const begin = zonedMidnight(startDate, timeZone);
  const finish = zonedMidnight(addDays(endDate, 1), timeZone);
  if (begin === null || finish === null || finish - begin < DAY_MS) {
    return null;
  }
  const weeks = (calendarDays(startDate, endDate) + 1) / 7;
  const base = { startWeight, targetWeight, begin, finish, weeks };

  const mode = input.mode ?? "target";
  const rate = input.rate ?? null;
  if (mode === "target" || rate === null || !Number.isFinite(rate)) {
    const line = { rate: (targetWeight - startWeight) / weeks, percent: false, weeks };
    return { ...base, slow: line, fast: line, hasRange: false };
  }
  const percent = input.unit === "percent";
  const fastRate =
    input.rateFast === null || input.rateFast === undefined || !Number.isFinite(input.rateFast)
      ? rate
      : input.rateFast;
  const hasRange = Math.abs(fastRate - rate) > 1e-9;
  if (mode === "rate") {
    return {
      ...base,
      slow: { rate, percent, weeks },
      fast: { rate: fastRate, percent, weeks },
      hasRange,
    };
  }
  const slowWeeks = weeksToReach(startWeight, targetWeight, rate, percent);
  const fastWeeks = weeksToReach(startWeight, targetWeight, fastRate, percent);
  if (slowWeeks === null || fastWeeks === null) {
    return null;
  }
  return {
    ...base,
    slow: { rate, percent, weeks: Math.min(slowWeeks, weeks) },
    fast: { rate: fastRate, percent, weeks: Math.min(fastWeeks, weeks) },
    hasRange,
  };
}

/** Whole calendar days from one ISO date to another. */
function calendarDays(from: string, to: string): number {
  const a = zonedMidnight(from, "UTC");
  const b = zonedMidnight(to, "UTC");
  return a === null || b === null ? 0 : Math.round((b - a) / DAY_MS);
}

/** Weeks of the plan elapsed at an instant, clamped to the goal window. */
export function elapsedWeeks(goal: Goal, instant: number): number {
  const span = goal.finish - goal.begin;
  if (span <= 0) {
    return goal.weeks;
  }
  const fraction = Math.min(1, Math.max(0, (instant - goal.begin) / span));
  return fraction * goal.weeks;
}

/** Planned weight of the slow and of the fast line at an instant. */
export function plannedWeights(goal: Goal, instant: number): [number, number] {
  const weeks = elapsedWeeks(goal, instant);
  return [
    lineWeight(goal.slow, goal.startWeight, weeks),
    lineWeight(goal.fast, goal.startWeight, weeks),
  ];
}

/** Planned weight at an instant, clamped to the goal window; the slow line of
 * a range. */
export function plannedWeight(goal: Goal, instant: number): number {
  return plannedWeights(goal, instant)[0];
}

/**
 * How far a weight is off the plan: to the nearest line, 0 between the two.
 * Without a range, simply the weight minus the planned weight. Mirrors
 * `deviation` in `manager.py`.
 */
export function offPlan(goal: Goal, instant: number, weight: number): number {
  const [slow, fast] = plannedWeights(goal, instant);
  const low = Math.min(slow, fast);
  const high = Math.max(slow, fast);
  if (weight > high) {
    return weight - high;
  }
  if (weight < low) {
    return weight - low;
  }
  return 0;
}

/** Instants inside the window where a line bends or stops: where a straight
 * segment is not enough to draw it. */
export function planInstants(goal: Goal, from: number, to: number, steps = 48): number[] {
  const start = Math.max(from, goal.begin);
  const end = Math.min(to, goal.finish);
  if (end <= start) {
    return [];
  }
  const instants = new Set<number>([start, end]);
  const curved = goal.slow.percent || goal.fast.percent;
  if (curved) {
    for (let i = 1; i < steps; i++) {
      instants.add(start + ((end - start) * i) / steps);
    }
  }
  const span = goal.finish - goal.begin;
  for (const line of [goal.slow, goal.fast]) {
    if (line.weeks < goal.weeks && span > 0) {
      const arrival = goal.begin + (line.weeks / goal.weeks) * span;
      if (arrival > start && arrival < end) {
        instants.add(arrival);
      }
    }
  }
  return [...instants].sort((a, b) => a - b);
}

/** Where the plan leads, judged by its fast end: the slow end of a range may
 * hold the weight. Mirrors `goal_direction` in `helpers.py`. */
export function directionOf(goal: Goal): Direction {
  const delta = lineWeight(goal.fast, goal.startWeight, goal.weeks) - goal.startWeight;
  if (delta < -MAINTAIN_EPSILON) {
    return "lose";
  }
  if (delta > MAINTAIN_EPSILON) {
    return "gain";
  }
  return "maintain";
}

export function directionSign(direction: Direction): number {
  if (direction === "gain") {
    return 1;
  }
  if (direction === "lose") {
    return -1;
  }
  return 0;
}
