/**
 * How much time the chart shows, and how much of it has to be loaded.
 *
 * Both are plain arithmetic over the goal, the readings and the options, so
 * they live here rather than inside the chart element, where testing them
 * would need a DOM.
 */

import type { ChartRange, Measurement } from "../types";
import type { Goal } from "./plan";
import { isCustomRange, resolveRange, type RangeIssue } from "./range";

const DAY_MS = 86_400_000;

/** The furthest back the measurement service accepts. */
const MAX_FETCH_DAYS = 3650;

/** The run up a moving average needs before it is honest at the left edge. */
const MIN_BUFFER_DAYS = 7;

export interface TimeWindow {
  from: number;
  to: number;
  /** Set when the window is not quite what the range asked for. */
  issue?: RangeIssue;
}

/**
 * The time window the x axis covers.
 *
 * `goal` is the goal period and nothing more. The option calls itself "whole
 * goal period", so starting it days earlier reads as a bug rather than as
 * context; readings from before the start are what `all` and a plain number of
 * days are for.
 */
export function chartWindow(
  range: ChartRange | undefined,
  goal: Goal | null | undefined,
  points: readonly Measurement[],
  now: number,
): TimeWindow {
  const chosen = range ?? "goal";

  if (isCustomRange(chosen)) {
    // Shown as written, into the future too: right of today there are no
    // readings, but the plan and the projection are what a `+10d` is for.
    // A range the card cannot use shows the goal instead, and says so.
    const resolved = resolveRange(chosen, goal, now);
    if ("field" in resolved) {
      return { ...chartWindow("goal", goal, points, now), issue: resolved.issue };
    }
    return resolved;
  }

  if (chosen === "goal" && goal) {
    const last = points[points.length - 1]?.t ?? now;
    return { from: goal.begin, to: Math.max(goal.finish, last, now) };
  }

  if (typeof chosen === "number" && chosen > 0) {
    return { from: now - chosen * DAY_MS, to: now };
  }

  const from = points[0]?.t ?? now - 30 * DAY_MS;
  const to = Math.max(points[points.length - 1]?.t ?? now, now);
  return { from, to: to > from ? to : from + DAY_MS };
}

/**
 * Days of readings to request.
 *
 * More than the window shows on purpose: the moving average is built from the
 * whole series and only then clipped, so a chart that starts at the goal still
 * needs a full average window of readings from before it. Loading just the
 * goal period would leave the average wrong exactly where the chart begins,
 * which is why the buffer grows with `average` instead of staying at a week.
 * The same holds for a number of days and for a range with its own ends.
 */
export function fetchDays(
  range: ChartRange | undefined,
  average: number | undefined,
  goal: Goal | null | undefined,
  now: number,
): number {
  const chosen = range ?? "goal";
  const buffer = Math.max(MIN_BUFFER_DAYS, Math.ceil(average ?? 0));
  if (isCustomRange(chosen)) {
    const resolved = resolveRange(chosen, goal, now);
    if (!("field" in resolved)) {
      const days = Math.ceil((now - resolved.from) / DAY_MS);
      return Math.min(MAX_FETCH_DAYS, Math.max(0, days) + buffer);
    }
    return fetchDays("goal", average, goal, now);
  }
  if (typeof chosen === "number") {
    return Math.min(MAX_FETCH_DAYS, Math.ceil(chosen) + buffer);
  }
  if (chosen === "all") {
    // Everything means everything, not everything since the active goal:
    // the goals before it are what a long view is for.
    return MAX_FETCH_DAYS;
  }
  if (!goal) {
    return 365;
  }
  const days = Math.ceil((now - goal.begin) / DAY_MS) + buffer;
  return days > 0 ? Math.min(MAX_FETCH_DAYS, Math.max(30, days)) : 365;
}
