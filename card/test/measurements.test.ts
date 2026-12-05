// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";

import { clearMeasurementCache, fetchMeasurements } from "../src/lib/measurements";
import type { HomeAssistant } from "../src/types";

afterEach(() => clearMeasurementCache());

describe("the history source", () => {
  it("reads a weight sensor set to pounds back in kilograms", async () => {
    const hass = {
      states: {
        "sensor.julien_weight": {
          entity_id: "sensor.julien_weight",
          state: "160",
          attributes: { unit_of_measurement: "lb" },
          last_changed: "",
          last_updated: "",
        },
      },
      connection: {
        // The recorder keeps the states as shown: in pounds.
        sendMessagePromise: vi.fn(async () => ({
          "sensor.julien_weight": [
            { s: "160", lu: 1_780_000_000 },
            { s: "unavailable", lu: 1_780_000_100 },
          ],
        })),
      },
    } as unknown as HomeAssistant;

    const measurements = await fetchMeasurements(hass, {
      source: "history",
      weightEntity: "sensor.julien_weight",
      days: 30,
      stamp: "",
    });
    expect(measurements).toHaveLength(1);
    expect(measurements[0].v).toBeCloseTo(72.5747792, 6);
  });
});
