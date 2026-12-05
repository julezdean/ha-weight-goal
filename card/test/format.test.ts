import { describe, expect, it } from "vitest";

import { kilogramsOf, parseDecimal } from "../src/lib/format";
import type { HomeAssistant } from "../src/types";

describe("parseDecimal", () => {
  it.each([
    ["73", 73],
    ["73,2", 73.2],
    ["73.2", 73.2],
    ["73,", 73],
    [",5", 0.5],
    ["-0,38", -0.38],
    [" 74.1 ", 74.1],
  ])("reads %j as %d", (raw, value) => {
    expect(parseDecimal(raw)).toBe(value);
  });

  it.each(["", " ", ",", "-", "7a", "1e3", "73,2,1", "73.2.1", "1,5.2"])(
    "refuses %j",
    (raw) => {
      expect(parseDecimal(raw)).toBeNull();
    },
  );
});

describe("kilogramsOf", () => {
  const hassWith = (state: string, unit?: string) =>
    ({
      states: {
        "sensor.julien_weight": {
          entity_id: "sensor.julien_weight",
          state,
          attributes: unit ? { unit_of_measurement: unit } : {},
          last_changed: "",
          last_updated: "",
        },
      },
    }) as unknown as HomeAssistant;

  it.each([
    ["72.5", "kg", 72.5],
    ["160", "lb", 72.5747792],
    ["11.5", "st", 73.02837157],
    ["72500", "g", 72.5],
    ["72.5", undefined, 72.5],
  ])("reads %s %s as %d kg", (state, unit, kilograms) => {
    expect(kilogramsOf(hassWith(state, unit), "sensor.julien_weight")).toBeCloseTo(kilograms, 6);
  });

  it("has nothing for a state without a number", () => {
    expect(kilogramsOf(hassWith("unknown", "lb"), "sensor.julien_weight")).toBeNull();
  });
});
