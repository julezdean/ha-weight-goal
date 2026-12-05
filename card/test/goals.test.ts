// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";

import "../src/components/wg-goal-editor";
import "../src/components/wg-goals";
import "../src/components/wg-new-goal";
import { errorMessage } from "../src/components/wg-actions";
import { readGoal, readGoals } from "../src/lib/goal";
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

describe("adding a goal from the card", () => {
  async function openForm(): Promise<{ hass: HomeAssistant; root: ShadowRoot; el: HTMLElement }> {
    const hass = buildHass(GOALS);
    const model = { ...readGoal(hass, CONTEXT), currentWeight: 78.4 };
    const el = await render<HTMLElement>("wg-new-goal", { hass, model });
    const root = el.shadowRoot!;
    (root.querySelector("button.open") as HTMLButtonElement).click();
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    return { hass, root, el };
  }

  async function type(el: HTMLElement, field: HTMLInputElement, value: string) {
    field.value = value;
    field.dispatchEvent(new Event("input"));
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
  }

  async function submit(el: HTMLElement, root: ShadowRoot) {
    root.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    await Promise.resolve();
  }

  it("suggests today and the latest weight, but sends what is typed", async () => {
    const { hass, root, el } = await openForm();
    const inputs = [...root.querySelectorAll("input")] as HTMLInputElement[];
    const [name, startDate, startWeight, endDate, value] = inputs;
    expect(startWeight.value).toBe("78.4");
    expect(startDate.value).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    await type(el, name, "Summer");
    await type(el, startDate, "2026-11-01");
    await type(el, endDate, "2027-01-31");
    await type(el, value, "75,5");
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
    const select = root.querySelector("select")!;
    select.value = "rate";
    select.dispatchEvent(new Event("change"));
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    const inputs = [...root.querySelectorAll("input")] as HTMLInputElement[];
    await type(el, inputs[0], "Steady");
    await type(el, inputs[3], "2027-01-31");
    await type(el, inputs[4], "-0.25");
    (root.querySelector("input[type=checkbox]") as HTMLInputElement).click();
    await submit(el, root);

    const data = (hass.callService as ReturnType<typeof vi.fn>).mock.calls[0][2];
    expect(data.rate_per_week).toBe(-0.25);
    expect(data.target_weight).toBeUndefined();
    expect(data.goal_mode).toBe("rate");
    expect(data.activate).toBe(false);
  });

  it("asks for the missing numbers instead of sending them", async () => {
    const { hass, root, el } = await openForm();
    await submit(el, root);
    expect(hass.callService).not.toHaveBeenCalled();
    expect(root.querySelector(".error")!.textContent).toContain("Fill in every field");
  });

  async function pick(el: HTMLElement, select: HTMLSelectElement, value: string) {
    select.value = value;
    select.dispatchEvent(new Event("change"));
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
  }

  it("sends a range in percent under the percent keys", async () => {
    const { hass, root, el } = await openForm();
    await pick(el, root.querySelector("select")!, "rate");
    const selects = [...root.querySelectorAll("select")] as HTMLSelectElement[];
    await pick(el, selects[1], "percent");
    const inputs = [...root.querySelectorAll("input")] as HTMLInputElement[];
    const [name, , , endDate, rate, rateFast] = inputs;
    await type(el, name, "Cut");
    await type(el, endDate, "2027-01-31");
    await type(el, rate, "-0,5");
    await type(el, rateFast, "-1");
    await submit(el, root);

    const data = (hass.callService as ReturnType<typeof vi.fn>).mock.calls[0][2];
    expect(data.rate_percent_per_week).toBe(-0.5);
    expect(data.rate_percent_per_week_fast).toBe(-1);
    expect(data.rate_per_week).toBeUndefined();
    expect(data.target_weight).toBeUndefined();
  });

  it("asks an open end for target and change, and no end date", async () => {
    const { hass, root, el } = await openForm();
    await pick(el, root.querySelector("select")!, "open_end");
    expect(root.querySelectorAll("input[type=date]").length).toBe(1);
    const inputs = [...root.querySelectorAll("input")] as HTMLInputElement[];
    const [name, , , target, rate] = inputs;
    await type(el, name, "Steady");
    await type(el, target, "74");
    await type(el, rate, "-0.5");
    await submit(el, root);

    const data = (hass.callService as ReturnType<typeof vi.fn>).mock.calls[0][2];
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
    const inputs = [...root.querySelectorAll("input")] as HTMLInputElement[];
    await type(el, inputs[0], "Spring");
    await type(el, inputs[3], "2027-01-31");
    await type(el, inputs[4], "75");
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
    const inputs = [...root.querySelectorAll("input")] as HTMLInputElement[];
    await type(el, inputs[0], "Spring");
    await type(el, inputs[3], "2027-01-31");
    await type(el, inputs[4], "75");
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
