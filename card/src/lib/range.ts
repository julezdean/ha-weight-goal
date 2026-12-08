/**
 * A chart range given by its two ends, such as `-30d` to `+10d` or
 * `start-7d` to `end`.
 *
 * Each end is an anchor and an optional offset. The anchor is `now`, the
 * `start` or `end` of the active goal, or a date; without one it is `now`, so
 * `-30d` reads as thirty days ago. The offset counts days, weeks, months or
 * years: `d`, `w`, `m` or `M`, `y`. There are no minutes on a weight chart, so
 * `m` is a month as well, which is what someone typing it would mean.
 */

const DAY_MS = 86_400_000;

export interface CustomRange {
  from?: unknown;
  to?: unknown;
}

type Anchor = "now" | "start" | "end" | { date: number };

interface Bound {
  anchor: Anchor;
  sign: 1 | -1;
  amount: number;
  unit: "d" | "w" | "m" | "y";
}

const BOUND =
  /^(now|start|end|\d{4}-\d{2}-\d{2})?(?:([+-])(\d+)([dwmy]))?$/i;

/** What happens to an end, and why it is not what was written. */
export type RangeIssue =
  /** An end the card cannot read. */
  | "invalid"
  /** `from` is not before `to`. */
  | "order"
  /** `start` or `end` without an active goal; read as `now`. */
  | "no_goal";

export function isCustomRange(value: unknown): value is CustomRange {
  return typeof value === "object" && value !== null && !(value instanceof Date);
}

/**
 * Wall clock midnight of a calendar date.
 *
 * A date pasted into the YAML editor may arrive as a `Date` or as its ISO
 * string at UTC midnight, since YAML reads `2026-01-01` as a timestamp. Both
 * mean the calendar day that was written, not one o'clock in Germany.
 */
function calendarDay(year: number, month: number, day: number): number | null {
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date.getTime();
}

function fromUtcMidnight(date: Date): number | null {
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return calendarDay(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
}

/** Read one end, or `null` when it does not follow the syntax. */
export function parseBound(value: unknown): Bound | null {
  if (value instanceof Date) {
    const date = fromUtcMidnight(value);
    return date === null ? null : { anchor: { date }, sign: 1, amount: 0, unit: "d" };
  }
  if (typeof value !== "string") {
    return null;
  }
  let text = value.replace(/\s+/g, "");
  // The YAML timestamp of a plain date, turned back into the date.
  const iso = /^(\d{4}-\d{2}-\d{2})T00:00:00(?:\.000)?Z/i.exec(text);
  if (iso) {
    text = iso[1] + text.slice(iso[0].length);
  }
  const match = BOUND.exec(text);
  if (!match || (!match[1] && !match[2])) {
    return null;
  }
  let anchor: Anchor = "now";
  const word = match[1]?.toLowerCase();
  if (word === "start" || word === "end" || word === "now") {
    anchor = word;
  } else if (word) {
    const [year, month, day] = word.split("-").map(Number);
    const date = calendarDay(year, month, day);
    if (date === null) {
      return null;
    }
    anchor = { date };
  }
  return {
    anchor,
    sign: match[2] === "-" ? -1 : 1,
    amount: match[3] ? Number(match[3]) : 0,
    unit: (match[4]?.toLowerCase() ?? "d") as Bound["unit"],
  };
}

/** Whether an end depends on the active goal. */
function usesGoal(bound: Bound): boolean {
  return bound.anchor === "start" || bound.anchor === "end";
}

/**
 * Add whole months on the calendar. A month after 31 January is the last day
 * of February, not 3 March.
 */
function addMonths(t: number, months: number): number {
  const date = new Date(t);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, last));
  return date.getTime();
}

function offset(t: number, bound: Bound): number {
  const n = bound.sign * bound.amount;
  switch (bound.unit) {
    case "w":
      return t + n * 7 * DAY_MS;
    case "m":
      return addMonths(t, n);
    case "y":
      return addMonths(t, 12 * n);
    default:
      return t + n * DAY_MS;
  }
}

export interface GoalSpan {
  begin: number;
  finish: number;
}

function resolveBound(bound: Bound, goal: GoalSpan | null | undefined, now: number): number {
  const anchor = bound.anchor;
  let t: number;
  if (typeof anchor === "object") {
    t = anchor.date;
  } else if (anchor === "start" && goal) {
    t = goal.begin;
  } else if (anchor === "end" && goal) {
    t = goal.finish;
  } else {
    t = now;
  }
  return offset(t, bound);
}

export type ResolvedRange =
  | { from: number; to: number; issue?: "no_goal" }
  | { issue: "invalid" | "order"; field: "from" | "to" };

/**
 * Both ends as instants, or why there are none.
 *
 * A missing `to` is `now`; a missing `from` is not guessed. `start` and `end`
 * without an active goal fall back to `now` and say so, which is what the card
 * tells the reader below the chart.
 */
export function resolveRange(
  range: CustomRange,
  goal: GoalSpan | null | undefined,
  now: number,
): ResolvedRange {
  const from = parseBound(range.from);
  if (!from) {
    return { issue: "invalid", field: "from" };
  }
  const to = range.to === undefined || range.to === null || range.to === "" ? parseBound("now") : parseBound(range.to);
  if (!to) {
    return { issue: "invalid", field: "to" };
  }
  const start = resolveBound(from, goal, now);
  const end = resolveBound(to, goal, now);
  if (start >= end) {
    return { issue: "order", field: "to" };
  }
  const fellBack = !goal && (usesGoal(from) || usesGoal(to));
  return fellBack ? { from: start, to: end, issue: "no_goal" } : { from: start, to: end };
}

/**
 * The problems the editor can name before the card runs.
 *
 * The order is only checked when neither end depends on the goal: whether
 * `start` lies before `now` is a matter of the goal, and the editor does not
 * know it. The card checks that again with the goal at hand.
 */
export function rangeErrors(range: CustomRange): { from?: RangeIssue; to?: RangeIssue } {
  const from = parseBound(range.from);
  const to = range.to === undefined || range.to === null || range.to === "" ? parseBound("now") : parseBound(range.to);
  const errors: { from?: RangeIssue; to?: RangeIssue } = {};
  if (!from) {
    errors.from = "invalid";
  }
  if (!to) {
    errors.to = "invalid";
  }
  if (from && to && !usesGoal(from) && !usesGoal(to)) {
    const now = Date.now();
    if (resolveBound(from, null, now) >= resolveBound(to, null, now)) {
      errors.to = "order";
    }
  }
  return errors;
}
