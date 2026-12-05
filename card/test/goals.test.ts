// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";

import "../src/components/wg-goal-editor";
import "../src/components/wg-goals";
import "../src/components/wg-new-goal";
import { errorMessage } from "../src/components/wg-actions";
import { readGoal, readGoals } from "../src/lib/goal";
import { clearMeasurementCache } from "../src/lib/measurements";
import { readingLabel, startReadings } from "../src/lib/readings";
import type { GoalContext, HomeAssistant } from "../src/types";

const SELECT = "select.julien_active_goal";

const GOALS = [
  {
    id: "a",
    name: "Winter",
    active: false,
    goal_mode: "target",
    start_weight: 82,
    target_weight: 80,
    rate_per_week: -0.18,
    start_date: "2025-12-01",
    end_date: "2026-02-15",
    result: { weight: 79.6, timestamp: "2026-02-09T12:00:00+00:00", reached: true },
  },
  {
    id: "b",
    name: "Spring",
    active: true,
    goal_mode: "rate",
    start_weight: 80,
    target_weight: 75,
    rate_per_week: -0.5,
    start_date: "2026-03-01",
    end_date: "2026-05-09",
    result: null,
  },
  {
    id: "c",
    name: "Broken",
    active: false,
    goal_mode: "target",
    start_weight: null,
    target_weight: 70,
    rate_per_week: null,
    start_date: null,
    end_date: null,
    result: null,
  },
];

function buildHass(goals: unknown, active = "Spring"): HomeAssistant {
  return {
    locale: { language: "en" },
    config: { time_zone: "UTC" },
    states: {
      [SELECT]: {
        entity_id: SELECT,
        state: active,
        attributes: { goals },
        last_changed: "",
        last_updated: "",
      },
    },
    callService: vi.fn().mockResolvedValue({}),
  } as unknown as HomeAssistant;
}

const CONTEXT: GoalContext = {
  name: "Julien",
  entities: { active_goal: SELECT },
  target: "sensor.julien_status",
};

afterEach(() => {
  document.body.innerHTML = "";
  clearMeasurementCache();
});

/** Lets the readings arrive and the element render them. */
async function settle(el: HTMLElement) {
  await new Promise((resolve) => setTimeout(resolve, 0));
  await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
}

/** A `callService` that answers `get_measurements` with these readings. */
function answering(readings: Array<[string, number]>) {
  return vi.fn(async (_domain: string, service: string) =>
    service === "get_measurements"
      ? {
          response: {
            entries: {
              "sensor.julien_status": {
                measurements: readings.map(([timestamp, weight]) => ({ timestamp, weight })),
              },
            },
          },
        }
      : {},
  );
}

const READINGS: Array<[string, number]> = [
  ["2026-12-03T06:10:00Z", 73.1],
  ["2026-12-04T06:05:00Z", 72.9],
  ["2026-12-04T18:30:00Z", 73.6],
  ["2026-12-05T06:00:00Z", 72.514],
];

describe("the readings a goal can start from", () => {
  it("are the first of each day in the instance's zone, newest first", () => {
    const measurements = [
      // 23:30 UTC is already the next day in Berlin.
      { t: Date.parse("2026-12-03T23:30:00Z"), v: 73.0 },
      { t: Date.parse("2026-12-04T18:30:00Z"), v: 73.6 },
      { t: Date.parse("2026-12-05T06:00:00Z"), v: 72.5 },
    ];
    expect(startReadings(measurements, "Europe/Berlin")).toEqual([
      { day: "2026-12-05", weight: 72.5 },
      { day: "2026-12-04", weight: 73.0 },
    ]);
  });
});

async function render<T extends HTMLElement>(tag: string, props: object): Promise<T> {
  const el = document.createElement(tag) as T;
  Object.assign(el, props);
  document.body.appendChild(el);
  await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
  return el;
}

describe("reading the goal list", () => {
  it("reads every goal from the select", () => {
    const goals = readGoals(buildHass(GOALS), SELECT);
    expect(goals.map((goal) => goal.name)).toEqual(["Winter", "Spring", "Broken"]);
    expect(goals[0].result).toEqual({
      weight: 79.6,
      timestamp: Date.parse("2026-02-09T12:00:00Z"),
      reached: true,
    });
    expect(goals[1].goalMode).toBe("rate");
    expect(goals[2].startWeight).toBeNull();
  });

  it("is empty for an integration without a goal list", () => {
    expect(readGoals(buildHass(undefined), SELECT)).toEqual([]);
    expect(readGoals(buildHass(GOALS), undefined)).toEqual([]);
  });

  it("offers the chart only the other goals with a complete plan", () => {
    const model = readGoal(buildHass(GOALS), CONTEXT);
    expect(model.otherGoals.map(({ summary }) => summary.name)).toEqual(["Winter"]);
    const winter = model.otherGoals[0].goal;
    expect(winter.begin).toBe(Date.parse("2025-12-01T00:00:00Z"));
    // The end day counts in full.
    expect(winter.finish).toBe(Date.parse("2026-02-16T00:00:00Z"));
  });
});

describe("the goal list section", () => {
  it("lists the latest goal first and marks the active one", async () => {
    const hass = buildHass(GOALS);
    const model = readGoal(hass, CONTEXT);
    const el = await render("wg-goals", { hass, model });
    const rows = [...el.shadowRoot!.querySelectorAll("li")];
    expect(rows.map((row) => row.querySelector(".name")!.textContent!.trim())).toEqual([
      expect.stringMatching(/^Broken/),
      expect.stringMatching(/^Spring\s+active$/),
      expect.stringMatching(/^Winter/),
    ]);
    expect(rows[1].classList.contains("active")).toBe(true);
    // Only the goals that are not active can be activated.
    expect(rows[1].querySelector("button")).toBeNull();
    expect(rows[2].textContent).toContain("Reached at 79.6 kg");
  });

  it("activates a goal through the select", async () => {
    const hass = buildHass(GOALS);
    const model = readGoal(hass, CONTEXT);
    const el = await render("wg-goals", { hass, model });
    const winter = [...el.shadowRoot!.querySelectorAll("li")][2];
    winter.querySelector("button")!.click();
    expect(hass.callService).toHaveBeenCalledWith(
      "select",
      "select_option",
      { option: "Winter" },
      { entity_id: SELECT },
    );
  });

  it("is absent on an integration without a goal list", async () => {
    const hass = buildHass(GOALS);
    const model = readGoal(hass, { ...CONTEXT, entities: {} });
    const el = await render("wg-goals", { hass, model });
    expect(el.shadowRoot!.querySelector("details")).toBeNull();
  });
});

describe("the goal editor without an active goal", () => {
  it("says so instead of showing empty fields", async () => {
    const goals = GOALS.map((goal) => ({ ...goal, active: false }));
    const hass = buildHass(goals, "none");
    const model = readGoal(hass, CONTEXT);
    const el = await render("wg-goal-editor", { hass, model, open: true });
    expect(el.shadowRoot!.querySelector(".grid")).toBeNull();
    expect(el.shadowRoot!.textContent).toContain("No goal is active");
  });
});

describe("the label of a reading", () => {
  const reading = { day: "2026-12-05", weight: 72.514 };
  const hassIn = (language: string) =>
    ({ locale: { language }, config: { time_zone: "Europe/Berlin" } }) as unknown as HomeAssistant;

  it("reads as in the integration's dialog", () => {
    expect(readingLabel(hassIn("de"), reading, "kg")).toBe("05.12.2026 · 72,5 kg");
    expect(readingLabel(hassIn("en"), reading, "kg")).toBe("Dec 5, 2026 · 72.5 kg");
  });
});

describe("adding a goal from the card", () => {
  async function openForm(): Promise<{ hass: HomeAssistant; root: ShadowRoot; el: HTMLElement }> {
    const hass = buildHass(GOALS);
    const model = { ...readGoal(hass, CONTEXT), currentWeight: 78.4 };
    const el = await render<HTMLElement>("wg-new-goal", { hass, model });
    const root = el.shadowRoot!;
    (root.querySelector("button.open") as HTMLButtonElement).click();
    await settle(el);
    return { hass, root, el };
  }

  async function openFormWith(readings: Array<[string, number]>) {
    const hass = buildHass(GOALS);
    hass.callService = answering(readings) as unknown as HomeAssistant["callService"];
    const model = { ...readGoal(hass, CONTEXT), currentWeight: 72.5 };
    const el = await render<HTMLElement>("wg-new-goal", { hass, model });
    const root = el.shadowRoot!;
    (root.querySelector("button.open") as HTMLButtonElement).click();
    await settle(el);
    return { hass, root, el };
  }

  /** The field of the form by its name. */
  function field<T extends Element = HTMLInputElement>(root: ShadowRoot, name: string): T {
    const found = root.querySelector(`[name="${name}"]`);
    if (!found) throw new Error(`no field ${name}`);
    return found as T;
  }

  /** What the form sent to create_goal, if it sent anything. */
  function created(hass: HomeAssistant): Record<string, unknown> | undefined {
    const calls = (hass.callService as ReturnType<typeof vi.fn>).mock.calls;
    return calls.find((args) => args[1] === "create_goal")?.[2];
  }

  async function type(el: HTMLElement, name: string, value: string) {
    const input = field(el.shadowRoot!, name);
    input.value = value;
    input.dispatchEvent(new Event("input"));
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
  }

  async function pick(el: HTMLElement, name: string, value: string) {
    const select = field<HTMLSelectElement>(el.shadowRoot!, name);
    select.value = value;
    select.dispatchEvent(new Event("change"));
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
  }

  async function submit(el: HTMLElement, root: ShadowRoot) {
    root.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    await Promise.resolve();
  }

  it("offers the readings as the start, the latest picked", async () => {
    const { root } = await openFormWith(READINGS);
    const select = field<HTMLSelectElement>(root, "start");
    const options = [...select.options].map((option) => option.value);
    expect(options).toEqual(["2026-12-05", "2026-12-04", "2026-12-03", "custom"]);
    expect(select.value).toBe("2026-12-05");
    expect(select.options[1].textContent!.trim()).toBe("Dec 4, 2026 · 72.9 kg");
    // Picked from a reading, so there is nothing to type.
    expect(root.querySelector('[name="startDate"]')).toBeNull();
    expect(root.querySelector('[name="startWeight"]')).toBeNull();
  });

  it("sends the day and the weight of the picked reading as measured", async () => {
    const { hass, root, el } = await openFormWith(READINGS);
    await pick(el, "start", "2026-12-04");
    await type(el, "name", "Winter");
    await type(el, "endDate", "2027-03-31");
    await type(el, "target", "70");
    await submit(el, root);
    expect(created(hass)).toMatchObject({ start_date: "2026-12-04", start_weight: 72.9 });
  });

  it("types the start for other start", async () => {
    const { hass, root, el } = await openFormWith(READINGS);
    await pick(el, "start", "custom");
    await type(el, "name", "Later");
    await type(el, "startDate", "2027-01-10");
    await type(el, "startWeight", "71");
    await type(el, "endDate", "2027-03-31");
    await type(el, "target", "68");
    await submit(el, root);
    expect(created(hass)).toMatchObject({ start_date: "2027-01-10", start_weight: 71 });
  });

  it("asks for the start without readings, suggesting today and the latest weight", async () => {
    const { hass, root, el } = await openForm();
    expect(root.querySelector('[name="start"]')).toBeNull();
    expect(field(root, "startWeight").value).toBe("78.4");
    expect(field(root, "startDate").value).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    await type(el, "name", "Summer");
    await type(el, "startDate", "2026-11-01");
    await type(el, "endDate", "2027-01-31");
    await type(el, "target", "75,5");
    await submit(el, root);

    expect(hass.callService).toHaveBeenCalledWith(
      "weight_goal",
      "create_goal",
      {
        name: "Summer",
        goal_mode: "target",
        start_date: "2026-11-01",
        start_weight: 78.4,
        end_date: "2027-01-31",
        target_weight: 75.5,
        activate: true,
      },
      { entity_id: "sensor.julien_status" },
    );
    // Closed again once the goal exists.
    expect(root.querySelector("form")).toBeNull();
  });

  it("sends the rate when the goal is defined by it", async () => {
    const { hass, root, el } = await openForm();
    await pick(el, "mode", "rate");
    await type(el, "name", "Steady");
    await type(el, "endDate", "2027-01-31");
    await type(el, "rate", "-0.25");
    field(root, "activate").click();
    await submit(el, root);

    const data = created(hass)!;
    expect(data.rate_per_week).toBe(-0.25);
    expect(data.target_weight).toBeUndefined();
    expect(data.goal_mode).toBe("rate");
    expect(data.activate).toBe(false);
  });

  it("asks for the missing numbers instead of sending them", async () => {
    const { hass, root, el } = await openForm();
    await submit(el, root);
    expect(created(hass)).toBeUndefined();
    expect(root.querySelector(".error")!.textContent).toContain("Fill in every field");
  });

  it("sends a range in percent under the percent keys", async () => {
    const { hass, root, el } = await openForm();
    await pick(el, "mode", "rate");
    await pick(el, "unit", "percent");
    await type(el, "name", "Cut");
    await type(el, "endDate", "2027-01-31");
    await type(el, "rate", "-0,5");
    await type(el, "rateFast", "-1");
    await submit(el, root);

    const data = created(hass)!;
    expect(data.rate_percent_per_week).toBe(-0.5);
    expect(data.rate_percent_per_week_fast).toBe(-1);
    expect(data.rate_per_week).toBeUndefined();
    expect(data.target_weight).toBeUndefined();
  });

  it("asks an open end for target and change, and no end date", async () => {
    const { hass, root, el } = await openForm();
    await pick(el, "mode", "open_end");
    expect(root.querySelector('[name="endDate"]')).toBeNull();
    await type(el, "name", "Steady");
    await type(el, "target", "74");
    await type(el, "rate", "-0.5");
    await submit(el, root);

    const data = created(hass)!;
    expect(data.goal_mode).toBe("open_end");
    expect(data.target_weight).toBe(74);
    expect(data.rate_per_week).toBe(-0.5);
    expect(data.rate_per_week_fast).toBeUndefined();
    expect(data.end_date).toBeUndefined();
  });

  it("shows what the integration refused and keeps the form open", async () => {
    const { hass, root, el } = await openForm();
    (hass.callService as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new Error("Another goal already has this name."),
    );
    await type(el, "name", "Spring");
    await type(el, "endDate", "2027-01-31");
    await type(el, "target", "75");
    await submit(el, root);
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(root.querySelector(".error")!.textContent).toContain("already has this name");
    expect(root.querySelector("form")).not.toBeNull();
  });

  it("shows a refusal in the user's language, not the English message", async () => {
    const { hass, root, el } = await openForm();
    // The shape Home Assistant rejects with: an English message behind the
    // websocket's prefix, and the key to translate it.
    (hass.callService as ReturnType<typeof vi.fn>).mockRejectedValueOnce({
      code: "service_validation_error",
      message: "Validation error: The change has to lead to the target weight.",
      translation_domain: "weight_goal",
      translation_key: "open_end_rate",
      translation_placeholders: null,
    });
    const load = vi.fn(async () => (key: string) =>
      key === "component.weight_goal.exceptions.open_end_rate.message"
        ? "Gib eine Änderung pro Woche ungleich 0 an."
        : "",
    );
    (hass as { loadBackendTranslation?: unknown }).loadBackendTranslation = load;
    await type(el, "name", "Spring");
    await type(el, "endDate", "2027-01-31");
    await type(el, "target", "75");
    await submit(el, root);
    await new Promise((resolve) => setTimeout(resolve, 0));
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(load).toHaveBeenCalledWith("exceptions", "weight_goal");
    const text = root.querySelector(".error")!.textContent!;
    expect(text).toContain("Gib eine Änderung pro Woche ungleich 0 an.");
    expect(text).not.toContain("Validation error");
  });
});

describe("the message of a failed action", () => {
  const hass = { language: "en", locale: { language: "en" } } as unknown as HomeAssistant;

  it("falls back to the message when there is no key", async () => {
    expect(await errorMessage(hass, new Error("Entity not found"))).toBe("Entity not found");
  });

  it("falls back to the message when the translation is missing", async () => {
    const withLoader = {
      ...hass,
      loadBackendTranslation: async () => () => "",
    } as unknown as HomeAssistant;
    const error = { message: "Validation error: refused", translation_domain: "weight_goal", translation_key: "nope" };
    expect(await errorMessage(withLoader, error)).toBe("Validation error: refused");
  });

  it("falls back to the message when loading the translations fails", async () => {
    const failing = {
      ...hass,
      loadBackendTranslation: async () => {
        throw new Error("offline");
      },
    } as unknown as HomeAssistant;
    const error = { message: "refused", translation_domain: "weight_goal", translation_key: "x" };
    expect(await errorMessage(failing, error)).toBe("refused");
  });

  it("passes the placeholders on", async () => {
    const seen: unknown[] = [];
    const withLoader = {
      ...hass,
      loadBackendTranslation: async () => (_key: string, values?: unknown) => {
        seen.push(values);
        return "translated";
      },
    } as unknown as HomeAssistant;
    const error = {
      message: "x",
      translation_domain: "weight_goal",
      translation_key: "other_rate_unit",
      translation_placeholders: { unit: "percent" },
    };
    expect(await errorMessage(withLoader, error)).toBe("translated");
    expect(seen).toEqual([{ unit: "percent" }]);
  });

  it("says something even without a message", async () => {
    expect(await errorMessage(hass, {})).not.toBe("");
  });
});

describe("a goal with a range of the change", () => {
  const RANGE = [
    {
      id: "r",
      name: "Cut",
      active: false,
      goal_mode: "rate",
      start_weight: 80,
      target_weight: 76.1,
      target_weight_fast: 72.35,
      rate_unit: "percent",
      rate_per_week: null,
      rate_percent_per_week: -0.5,
      rate_percent_per_week_fast: -1,
      start_date: "2026-03-01",
      end_date: "2026-05-09",
      end_date_fast: null,
      result: null,
    },
    {
      id: "o",
      name: "Steady",
      active: true,
      goal_mode: "open_end",
      start_weight: 80,
      target_weight: 75,
      target_weight_fast: null,
      rate_unit: "kg",
      rate_per_week: -0.25,
      rate_per_week_fast: -0.5,
      start_date: "2026-03-01",
      end_date: "2026-07-18",
      end_date_fast: "2026-05-09",
      result: null,
    },
  ];

  it("reads the change in its own unit", () => {
    const [cut, steady] = readGoals(buildHass(RANGE, "Steady"), SELECT);
    expect(cut.rateUnit).toBe("percent");
    expect(cut.rate).toBe(-0.5);
    expect(cut.rateFast).toBe(-1);
    expect(steady.goalMode).toBe("open_end");
    expect(steady.rate).toBe(-0.25);
    expect(steady.endDateFast).toBe("2026-05-09");
  });

  it("draws the other goal's curve, not a straight line", () => {
    const model = readGoal(buildHass(RANGE, "Steady"), CONTEXT);
    const cut = model.otherGoals[0].goal;
    expect(cut.slow.percent).toBe(true);
    expect(cut.hasRange).toBe(true);
  });

  it("lists both ends of a range", async () => {
    const hass = buildHass(RANGE, "Steady");
    const model = readGoal(hass, CONTEXT);
    const el = await render("wg-goals", { hass, model });
    const [steady, cut] = [...el.shadowRoot!.querySelectorAll("li")];
    expect(cut.textContent).toContain("76.1 … 72.4");
    expect(steady.textContent!.replace(/\s+/g, " ")).toMatch(/– .* … /);
  });
});

describe("the goal editor of a goal planned by its change", () => {
  function state(entityId: string, value: string, attributes: object = {}) {
    return {
      entity_id: entityId,
      state: value,
      attributes: { friendly_name: `Julien ${entityId.split(".")[1]}`, ...attributes },
      last_changed: "",
      last_updated: "",
    };
  }

  function hassWith(mode: string, unit: string): HomeAssistant {
    const hass = buildHass(GOALS);
    const percent = unit === "percent";
    Object.assign(hass.states, {
      "sensor.julien_status": state("sensor.julien_status", "on_track", {
        goal_mode: mode,
        rate_unit: unit,
        rate: -0.5,
        rate_fast: -1,
        has_range: true,
      }),
      "number.julien_target_weight": state("number.julien_target_weight", "76.1"),
      "number.julien_rate_per_week": state(
        "number.julien_rate_per_week",
        percent ? "unavailable" : "-0.5",
        { min: -5 },
      ),
      "number.julien_rate_per_week_fast": state(
        "number.julien_rate_per_week_fast",
        percent ? "unavailable" : "-1",
        { min: -5 },
      ),
      "number.julien_rate_percent_per_week": state(
        "number.julien_rate_percent_per_week",
        percent ? "-0.5" : "unavailable",
        { min: -5 },
      ),
      "number.julien_rate_percent_per_week_fast": state(
        "number.julien_rate_percent_per_week_fast",
        percent ? "-1" : "unavailable",
        { min: -5 },
      ),
      "select.julien_rate_unit": state("select.julien_rate_unit", unit),
      "date.julien_end_date": state("date.julien_end_date", "2026-05-09"),
    });
    return hass;
  }

  const ENTITIES = {
    active_goal: SELECT,
    status: "sensor.julien_status",
    target_weight: "number.julien_target_weight",
    rate_per_week: "number.julien_rate_per_week",
    rate_per_week_fast: "number.julien_rate_per_week_fast",
    rate_percent_per_week: "number.julien_rate_percent_per_week",
    rate_percent_per_week_fast: "number.julien_rate_percent_per_week_fast",
    rate_unit: "select.julien_rate_unit",
    end_date: "date.julien_end_date",
  };

  it("shows the pair of the goal's unit and the unit to switch to", async () => {
    const hass = hassWith("rate", "percent");
    const model = readGoal(hass, { ...CONTEXT, entities: ENTITIES });
    const el = await render("wg-goal-editor", { hass, model, open: true });
    const root = el.shadowRoot!;
    const values = [...root.querySelectorAll("input.number")].map(
      (input) => (input as HTMLInputElement).value,
    );
    expect(values).toEqual(["76.1", "-0.5", "-1"]);
    expect(root.textContent).toContain("%/w");
    const select = root.querySelector("select")!;
    expect(select.value).toBe("percent");
    select.value = "kg";
    select.dispatchEvent(new Event("change"));
    expect(hass.callService).toHaveBeenCalledWith(
      "select",
      "select_option",
      { option: "kg" },
      { entity_id: "select.julien_rate_unit" },
    );
  });

  /** The option the editor marks as picked. happy-dom gets `select.value`
   * wrong when the options arrive after the value: it reports the second
   * option, where a browser takes the one marked `selected`. */
  function chosen(root: ShadowRoot): string | undefined {
    const options = root.querySelectorAll('select[name="start"] option[selected]');
    expect(options.length).toBe(1);
    return (options[0] as HTMLOptionElement).value;
  }

  function hassStarting(weight: string, day: string): HomeAssistant {
    const hass = hassWith("target", "kg");
    hass.callService = answering(READINGS) as unknown as HomeAssistant["callService"];
    Object.assign(hass.states, {
      "number.julien_start_weight": state("number.julien_start_weight", weight),
      "date.julien_start_date": state("date.julien_start_date", day),
    });
    return hass;
  }

  const STARTING = {
    ...ENTITIES,
    start_weight: "number.julien_start_weight",
    start_date: "date.julien_start_date",
  };

  it("shows a start that is a reading as that reading", async () => {
    const hass = hassStarting("72.9", "2026-12-04");
    const model = readGoal(hass, { ...CONTEXT, entities: STARTING });
    const el = await render<HTMLElement>("wg-goal-editor", { hass, model, open: true });
    await settle(el);
    const root = el.shadowRoot!;
    expect(chosen(root)).toBe("2026-12-04");
    // Nothing to type while a reading is the start.
    expect(root.querySelector("input[type=date]:not([disabled])")).not.toBeNull();
    expect(root.querySelectorAll("input[type=date]").length).toBe(1);
  });

  it("sets day and weight of a picked reading in one call", async () => {
    const hass = hassStarting("72.9", "2026-12-04");
    const model = readGoal(hass, { ...CONTEXT, entities: STARTING });
    const el = await render<HTMLElement>("wg-goal-editor", { hass, model, open: true });
    await settle(el);
    const select = el.shadowRoot!.querySelector('select[name="start"]') as HTMLSelectElement;
    select.value = "2026-12-05";
    select.dispatchEvent(new Event("change"));
    expect(hass.callService).toHaveBeenCalledWith(
      "weight_goal",
      "set_goal",
      { start_date: "2026-12-05", start_weight: 72.514 },
      { entity_id: "sensor.julien_status" },
    );
  });

  it("shows a typed start as other start, with its fields", async () => {
    const hass = hassStarting("74", "2026-11-20");
    const model = readGoal(hass, { ...CONTEXT, entities: STARTING });
    const el = await render<HTMLElement>("wg-goal-editor", { hass, model, open: true });
    await settle(el);
    const root = el.shadowRoot!;
    expect(chosen(root)).toBe("custom");
    const dates = [...root.querySelectorAll("input[type=date]")] as HTMLInputElement[];
    expect(dates.map((input) => input.value)).toEqual(["2026-11-20", "2026-05-09"]);
  });

  it("marks the end date of an open end as calculated", async () => {
    const hass = hassWith("open_end", "kg");
    const model = readGoal(hass, { ...CONTEXT, entities: ENTITIES });
    const el = await render("wg-goal-editor", { hass, model, open: true });
    const date = el.shadowRoot!.querySelector("input[type=date]") as HTMLInputElement;
    expect(date.disabled).toBe(true);
    const target = el.shadowRoot!.querySelector("input.number") as HTMLInputElement;
    expect(target.disabled).toBe(false);
  });
});
