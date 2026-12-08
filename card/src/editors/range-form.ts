/**
 * `range` between the card configuration and the editor form.
 *
 * The form has a choice and two text fields; the configuration has `goal`,
 * `all`, a number of days or `{ from, to }`. Every choice also fills the two
 * fields with what it means, so picking **Custom** starts from the range that
 * was shown rather than from empty fields.
 */

import { isCustomRange } from "../lib/range";
import type { ChartRange } from "../types";

export interface RangeForm {
  range: string;
  range_from: string;
  range_to: string;
}

const PRESET_DAYS = [30, 90, 365];

/** An end as the text field shows it. A date YAML turned into a timestamp is
 * shown as the date that was written. */
function boundText(value: unknown): string {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? "" : value.toISOString().slice(0, 10);
  }
  if (typeof value !== "string") {
    return "";
  }
  return value.replace(/^(\d{4}-\d{2}-\d{2})T00:00:00(?:\.000)?Z/i, "$1");
}

export function rangeToForm(range: ChartRange | string | undefined): RangeForm {
  if (isCustomRange(range)) {
    const to = range.to === undefined || range.to === null ? "now" : boundText(range.to);
    return { range: "custom", range_from: boundText(range.from), range_to: to };
  }
  const days = typeof range === "string" && /^\d+$/.test(range) ? Number(range) : range;
  if (typeof days === "number" && days > 0) {
    const choice = PRESET_DAYS.includes(days) ? String(days) : "custom";
    return { range: choice, range_from: `-${days}d`, range_to: "now" };
  }
  if (days === "all") {
    return { range: "all", range_from: "-1y", range_to: "now" };
  }
  return { range: "goal", range_from: "start", range_to: "end" };
}

/**
 * The configuration for a form value.
 *
 * A custom range that still reads as it did keeps its original form: a card
 * configured with `range: 180` stays at `180` when something else in the
 * editor changes, rather than turning into `{ from: "-180d", to: "now" }`.
 */
export function rangeFromForm(
  value: { range?: unknown; range_from?: unknown; range_to?: unknown },
  original: ChartRange | undefined,
): ChartRange | undefined {
  const choice = value.range;
  if (choice !== "custom") {
    if (typeof choice === "string" && /^\d+$/.test(choice)) {
      return Number(choice);
    }
    return choice as ChartRange | undefined;
  }
  const before = rangeToForm(original);
  const from = typeof value.range_from === "string" ? value.range_from.trim() : before.range_from;
  const to = typeof value.range_to === "string" ? value.range_to.trim() : before.range_to;
  if (before.range === "custom" && from === before.range_from && to === before.range_to) {
    return original;
  }
  return { from, to: to || "now" };
}
