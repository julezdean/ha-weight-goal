import { describe, expect, it } from "vitest";

import { parseBound, rangeErrors, resolveRange } from "../src/lib/range";

const DAY = 86_400_000;

/** Wall clock times, as the card computes them. */
const NOW = new Date(2026, 11, 8, 14, 30).getTime(); // 8 December 2026, 14:30
const GOAL = {
  begin: new Date(2026, 8, 1).getTime(), // 1 September 2026
  finish: new Date(2027, 0, 1).getTime(), // midnight after 31 December
};

function at(from: unknown, to?: unknown) {
  return resolveRange({ from, to }, GOAL, NOW);
}

describe("parseBound", () => {
  it.each(["now", "-30d", "+10d", "start", "end", "start-7d", "end+2w", "2026-01-01", "2026-01-01+1M", "-3m", "-1y", " - 30 d ", "NOW", "End+1W"])(
    "reads %s",
    (text) => {
      expect(parseBound(text)).not.toBeNull();
    },
  );

  it.each(["", "yesterday", "-30", "30", "d", "-30h", "now-", "2026-02-30", "2026-1-1", "start end", "-30d+1w"])(
    "refuses %s",
    (text) => {
      expect(parseBound(text)).toBeNull();
    },
  );

  it("refuses what is not text", () => {
    expect(parseBound(30)).toBeNull();
    expect(parseBound(undefined)).toBeNull();
    expect(parseBound({})).toBeNull();
  });
});

describe("resolveRange", () => {
  it("counts an offset without an anchor from now", () => {
    expect(at("-30d", "+10d")).toEqual({ from: NOW - 30 * DAY, to: NOW + 10 * DAY });
  });

  it("ends at now when to is left out", () => {
    expect(at("-2w")).toEqual({ from: NOW - 14 * DAY, to: NOW });
    expect(resolveRange({ from: "-2w", to: "" }, GOAL, NOW)).toEqual({ from: NOW - 14 * DAY, to: NOW });
  });

  it("anchors at the goal", () => {
    expect(at("start-7d", "end")).toEqual({ from: GOAL.begin - 7 * DAY, to: GOAL.finish });
  });

  it("reads a date as its wall clock midnight", () => {
    expect(at("2026-01-01")).toEqual({ from: new Date(2026, 0, 1).getTime(), to: NOW });
  });

  it("reads the timestamp YAML makes of a date as that date", () => {
    const date = new Date(Date.UTC(2026, 0, 1));
    expect(at(date)).toEqual({ from: new Date(2026, 0, 1).getTime(), to: NOW });
    expect(at(date.toISOString())).toEqual({ from: new Date(2026, 0, 1).getTime(), to: NOW });
  });

  it("takes m and M as months on the calendar", () => {
    const expected = new Date(2026, 8, 8, 14, 30).getTime();
    expect(at("-3M")).toEqual({ from: expected, to: NOW });
    expect(at("-3m")).toEqual({ from: expected, to: NOW });
  });

  it("stops a month at the end of a shorter one", () => {
    const result = at("2026-01-31", "2026-01-31+1M");
    expect(result).toEqual({
      from: new Date(2026, 0, 31).getTime(),
      to: new Date(2026, 1, 28).getTime(),
    });
  });

  it("counts a year as twelve months", () => {
    expect(at("-1y")).toEqual({ from: new Date(2025, 11, 8, 14, 30).getTime(), to: NOW });
  });

  it("falls back to now without a goal, and says so", () => {
    expect(resolveRange({ from: "start", to: "end+10d" }, null, NOW)).toEqual({
      from: NOW,
      to: NOW + 10 * DAY,
      issue: "no_goal",
    });
  });

  it("says nothing about the goal when no end uses it", () => {
    expect(resolveRange({ from: "-30d" }, null, NOW)).toEqual({ from: NOW - 30 * DAY, to: NOW });
  });

  it("names the end it cannot read", () => {
    expect(at("soon", "now")).toEqual({ issue: "invalid", field: "from" });
    expect(at("-30d", "later")).toEqual({ issue: "invalid", field: "to" });
    expect(at(undefined)).toEqual({ issue: "invalid", field: "from" });
  });

  it("refuses a range that does not run forwards", () => {
    expect(at("+10d", "-10d")).toEqual({ issue: "order", field: "to" });
    expect(at("now", "now")).toEqual({ issue: "order", field: "to" });
    // Only the goal tells this one apart: it ends after now.
    expect(at("end", "now")).toEqual({ issue: "order", field: "to" });
  });
});

describe("rangeErrors", () => {
  it("names both ends it cannot read", () => {
    expect(rangeErrors({ from: "x", to: "y" })).toEqual({ from: "invalid", to: "invalid" });
  });

  it("checks the order when it does not depend on the goal", () => {
    expect(rangeErrors({ from: "2026-02-01", to: "2026-01-01" })).toEqual({ to: "order" });
    expect(rangeErrors({ from: "-30d", to: "+10d" })).toEqual({});
  });

  it("leaves the order of goal anchors to the card", () => {
    expect(rangeErrors({ from: "end", to: "now" })).toEqual({});
  });
});
