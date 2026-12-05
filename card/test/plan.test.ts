import { afterEach, describe, expect, it, vi } from "vitest";

import {
  addDays,
  buildGoal,
  directionOf,
  directionSign,
  offPlan,
  planInstants,
  plannedWeight,
  plannedWeights,
  todayInZone,
  weeksToReach,
  zonedMidnight,
  type GoalInput,
} from "../src/lib/plan";

const TZ = "Europe/Berlin";
const WEEK_MS = 7 * 86_400_000;

function goalOf(
  startWeight: number | null,
  targetWeight: number | null,
  startDate: string | null,
  endDate: string | null,
): GoalInput {
  return { startWeight, targetWeight, startDate, endDate };
}

describe("zonedMidnight", () => {
  it("returns wall clock midnight in the given zone", () => {
    const winter = zonedMidnight("2026-01-15", TZ)!;
    expect(new Date(winter).toISOString()).toBe("2026-01-14T23:00:00.000Z");

    const summer = zonedMidnight("2026-07-15", TZ)!;
    expect(new Date(summer).toISOString()).toBe("2026-07-14T22:00:00.000Z");
  });

  it("handles the day the clocks change", () => {
    // 29 March 2026, the day Berlin goes to summer time.
    const shift = zonedMidnight("2026-03-29", TZ)!;
    expect(new Date(shift).toISOString()).toBe("2026-03-28T23:00:00.000Z");
  });

  it("rejects nonsense", () => {
    expect(zonedMidnight("", TZ)).toBeNull();
    expect(zonedMidnight("not-a-date", TZ)).toBeNull();
  });
});

describe("addDays", () => {
  it("crosses month and year boundaries", () => {
    expect(addDays("2026-02-28", 1)).toBe("2026-03-01");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });
});

describe("buildGoal", () => {
  it("needs both weights and both dates", () => {
    expect(buildGoal(goalOf(null, 73, "2026-03-01", "2026-06-30"), TZ)).toBeNull();
    expect(buildGoal(goalOf(84, null, "2026-03-01", "2026-06-30"), TZ)).toBeNull();
    expect(buildGoal(goalOf(84, 73, null, "2026-06-30"), TZ)).toBeNull();
    expect(buildGoal(goalOf(84, 73, "2026-03-01", null), TZ)).toBeNull();
  });

  it("rejects a range shorter than a day", () => {
    expect(buildGoal(goalOf(84, 73, "2026-06-30", "2026-06-29"), TZ)).toBeNull();
  });

  it("accepts a single day goal, because the end day counts in full", () => {
    const goal = buildGoal(goalOf(84, 83, "2026-06-30", "2026-06-30"), TZ);
    expect(goal).not.toBeNull();
    expect(goal!.finish - goal!.begin).toBe(86_400_000);
  });

  it("runs to midnight after the end day", () => {
    const goal = buildGoal(goalOf(84, 73, "2026-03-01", "2026-06-30"), TZ)!;
    expect(goal.finish).toBe(zonedMidnight("2026-07-01", TZ));
  });
});

describe("plannedWeight", () => {
  const goal = buildGoal(goalOf(80, 70, "2026-01-01", "2026-01-10"), TZ)!;

  it("starts at the start weight and ends at the target", () => {
    expect(plannedWeight(goal, goal.begin)).toBeCloseTo(80, 9);
    expect(plannedWeight(goal, goal.finish)).toBeCloseTo(70, 9);
  });

  it("interpolates linearly", () => {
    const middle = goal.begin + (goal.finish - goal.begin) / 2;
    expect(plannedWeight(goal, middle)).toBeCloseTo(75, 9);
  });

  it("clamps outside the window", () => {
    expect(plannedWeight(goal, goal.begin - 86_400_000)).toBeCloseTo(80, 9);
    expect(plannedWeight(goal, goal.finish + 86_400_000)).toBeCloseTo(70, 9);
  });
});

describe("direction", () => {
  it("classifies the three cases", () => {
    expect(directionOf(buildGoal(goalOf(84, 73, "2026-01-01", "2026-06-30"), TZ)!)).toBe("lose");
    expect(directionOf(buildGoal(goalOf(63, 70, "2026-01-01", "2026-06-30"), TZ)!)).toBe("gain");
    expect(directionOf(buildGoal(goalOf(73, 73, "2026-01-01", "2026-06-30"), TZ)!)).toBe(
      "maintain",
    );
  });

  it("treats a difference under the epsilon as maintain", () => {
    expect(directionOf(buildGoal(goalOf(73, 73.005, "2026-01-01", "2026-06-30"), TZ)!)).toBe(
      "maintain",
    );
  });

  it("maps to a sign", () => {
    expect(directionSign("lose")).toBe(-1);
    expect(directionSign("gain")).toBe(1);
    expect(directionSign("maintain")).toBe(0);
  });
});

describe("a range of the change", () => {
  // The same goal the integration's tests use: 80 kg, ten weeks from 1 March,
  // 0.25 to 0.5 kg a week. In UTC, so whole weeks are whole multiples.
  const goal = buildGoal(
    {
      startWeight: 80,
      targetWeight: 77.5,
      startDate: "2026-03-01",
      endDate: "2026-05-09",
      mode: "rate",
      unit: "kg",
      rate: -0.25,
      rateFast: -0.5,
    },
    "UTC",
  )!;

  it("draws a slow and a fast line", () => {
    expect(goal.hasRange).toBe(true);
    const [slow, fast] = plannedWeights(goal, goal.begin + 4 * WEEK_MS);
    expect(slow).toBeCloseTo(79, 9);
    expect(fast).toBeCloseTo(78, 9);
    expect(plannedWeight(goal, goal.begin + 4 * WEEK_MS)).toBeCloseTo(79, 9);
  });

  it("counts everything between the lines as on plan", () => {
    const at = goal.begin + 4 * WEEK_MS;
    expect(offPlan(goal, at, 78.5)).toBe(0);
    expect(offPlan(goal, at, 77.3)).toBeCloseTo(-0.7, 9);
    expect(offPlan(goal, at, 79.6)).toBeCloseTo(0.6, 9);
  });

  it("takes the direction from the fast end, so holding at one end still loses", () => {
    const holding = buildGoal(
      {
        startWeight: 80,
        targetWeight: 80,
        startDate: "2026-03-01",
        endDate: "2026-05-09",
        mode: "rate",
        unit: "kg",
        rate: 0,
        rateFast: -0.5,
      },
      "UTC",
    )!;
    expect(directionOf(holding)).toBe("lose");
  });

  it("is no range when both ends are the same", () => {
    const single = buildGoal(
      {
        startWeight: 80,
        targetWeight: 75,
        startDate: "2026-03-01",
        endDate: "2026-05-09",
        mode: "rate",
        unit: "kg",
        rate: -0.5,
        rateFast: -0.5,
      },
      "UTC",
    )!;
    expect(single.hasRange).toBe(false);
    expect(planInstants(single, single.begin, single.finish)).toEqual([
      single.begin,
      single.finish,
    ]);
  });
});

describe("a change in percent", () => {
  const goal = buildGoal(
    {
      startWeight: 80,
      targetWeight: 80 * 0.99 ** 10,
      startDate: "2026-03-01",
      endDate: "2026-05-09",
      mode: "rate",
      unit: "percent",
      rate: -1,
    },
    "UTC",
  )!;

  it("compounds on the planned weight", () => {
    expect(plannedWeight(goal, goal.begin + 5 * WEEK_MS)).toBeCloseTo(80 * 0.99 ** 5, 9);
    expect(plannedWeight(goal, goal.finish)).toBeCloseTo(80 * 0.99 ** 10, 9);
  });

  it("is drawn from enough points to bend", () => {
    expect(planInstants(goal, goal.begin, goal.finish).length).toBeGreaterThan(10);
  });
});

describe("an open end", () => {
  const goal = buildGoal(
    {
      startWeight: 80,
      targetWeight: 75,
      startDate: "2026-03-01",
      endDate: "2026-07-18",
      mode: "open_end",
      unit: "kg",
      rate: -0.25,
      rateFast: -0.5,
    },
    "UTC",
  )!;

  it("lets the fast line arrive and stay on the target", () => {
    const [slow, fast] = plannedWeights(goal, goal.begin + 13 * WEEK_MS);
    expect(fast).toBeCloseTo(75, 9);
    expect(slow).toBeCloseTo(80 - 0.25 * 13, 9);
    expect(plannedWeight(goal, goal.finish)).toBeCloseTo(75, 9);
  });

  it("draws the bend where the fast line arrives", () => {
    const arrival = goal.begin + 10 * WEEK_MS;
    expect(planInstants(goal, goal.begin, goal.finish)).toContain(arrival);
  });

  it("finds the weeks to the target in both units", () => {
    expect(weeksToReach(80, 75, -0.5, false)).toBeCloseTo(10, 9);
    expect(weeksToReach(80, 72, -1, true)).toBeCloseTo(Math.log(0.9) / Math.log(0.99), 9);
    expect(weeksToReach(80, 75, 0.5, false)).toBeNull();
    expect(weeksToReach(80, 75, 0, false)).toBeNull();
  });
});

describe("todayInZone", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("answers in the zone it is given, not in the browser's", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    // Half past midnight in Berlin is still the previous day in UTC, and the
    // day after next in nobody's zone.
    vi.setSystemTime(new Date("2026-09-16T22:30:00Z"));
    expect(todayInZone(TZ)).toBe("2026-09-17");
    expect(todayInZone("UTC")).toBe("2026-09-16");
    expect(todayInZone("Pacific/Auckland")).toBe("2026-09-17");
  });

  it("pads to a value a date input accepts", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-01-05T12:00:00Z"));
    expect(todayInZone(TZ)).toBe("2026-01-05");
  });
});
