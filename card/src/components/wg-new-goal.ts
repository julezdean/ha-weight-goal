import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { DOMAIN } from "../const";
import { formatInput, parseDecimal } from "../lib/format";
import { todayInZone } from "../lib/plan";
import {
  START_CUSTOM,
  loadStartReadings,
  readingLabel,
  type StartReading,
} from "../lib/readings";
import { translator } from "../localize";
import { sharedStyles } from "../shared-styles";
import { errorMessage } from "./wg-actions";
import type { GoalModel } from "../lib/goal";
import type { HomeAssistant } from "../types";

interface Draft {
  name: string;
  mode: "target" | "rate" | "open_end";
  unit: "kg" | "percent";
  /** The day of the reading the goal starts from, or `custom` to type it. */
  start: string;
  startDate: string;
  startWeight: string;
  endDate: string;
  target: string;
  rate: string;
  /** The other end of a range; empty for a single value. */
  rateFast: string;
  activate: boolean;
}

/**
 * Adding a goal from the dashboard.
 *
 * The integration page has the same dialog, but only an administrator can
 * reach it, and a goal is something everyone in the household may want to set
 * for themselves. This form sends `weight_goal.create_goal`, so the checks and
 * their messages are the integration's, not a second copy kept in the card.
 *
 * The start is picked from the readings, the latest one first: a reading
 * already is a day and a weight. "Other start" types them instead, for a goal
 * that starts on a day without a reading, and is all there is before the
 * first one.
 *
 * The fields follow the goal mode: two of target weight, change per week and
 * end date, the same two the integration's dialog asks for.
 */
@customElement("wg-new-goal")
export class WgNewGoal extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @property({ attribute: false }) public model?: GoalModel;

  @state() private _draft: Draft | null = null;

  @state() private _error: string | null = null;

  @state() private _busy = false;

  /** `null` while loading. */
  @state() private _readings: StartReading[] | null = null;

  protected override render(): TemplateResult | typeof nothing {
    const hass = this.hass;
    const model = this.model;
    if (!hass || !model?.context.target) {
      return nothing;
    }
    const t = translator(hass);
    const draft = this._draft;
    if (!draft) {
      return html`<button class="control open" @click=${this._open}>
        <ha-icon icon="mdi:plus"></ha-icon>
        <span>${t("goals.new")}</span>
      </button>`;
    }

    const unit = model.unit;
    const byTarget = draft.mode !== "rate";
    const byRate = draft.mode !== "target";
    const byEnd = draft.mode !== "open_end";
    const rateUnit = draft.unit === "percent" ? "%" : unit;
    const text = (key: keyof Draft, label: string, signed = false) => html`<label class="field">
      <span class="muted">${label}</span>
      <input
        type="text"
        name=${key}
        inputmode=${signed ? "text" : "decimal"}
        autocomplete="off"
        .value=${draft[key] as string}
        @input=${(e: Event) => this._set(key, (e.target as HTMLInputElement).value)}
      />
    </label>`;
    const date = (key: "startDate" | "endDate", label: string) => html`<label class="field">
      <span class="muted">${label}</span>
      <input
        type="date"
        name=${key}
        class=${hass.themes?.darkMode ? "dark" : ""}
        .value=${draft[key]}
        @input=${(e: Event) => this._set(key, (e.target as HTMLInputElement).value)}
      />
    </label>`;
    return html`
      <form class="form" @submit=${this._submit} novalidate>
        <label class="field wide">
          <span class="muted">${t("goals.form.name")}</span>
          <input
            type="text"
            name="name"
            autocomplete="off"
            .value=${draft.name}
            @input=${(e: Event) => this._set("name", (e.target as HTMLInputElement).value)}
          />
        </label>
        <label class="field wide">
          <span class="muted">${t("goals.form.mode")}</span>
          <select
            name="mode"
            .value=${draft.mode}
            @change=${(e: Event) =>
              this._set("mode", (e.target as HTMLSelectElement).value as Draft["mode"])}
          >
            <option value="target" ?selected=${draft.mode === "target"}>
              ${t("goals.form.mode_target")}
            </option>
            <option value="rate" ?selected=${draft.mode === "rate"}>
              ${t("goals.form.mode_rate")}
            </option>
            <option value="open_end" ?selected=${draft.mode === "open_end"}>
              ${t("goals.form.mode_open_end")}
            </option>
          </select>
        </label>
        ${this._startField(draft)}
        ${draft.start === START_CUSTOM
          ? html`${date("startDate", t("goals.form.start_date"))}
            ${text("startWeight", t("goals.form.start_weight", { unit }))}`
          : nothing}
        ${byEnd ? date("endDate", t("goals.form.end_date")) : nothing}
        ${byTarget ? text("target", t("goals.form.target_weight", { unit })) : nothing}
        ${byRate
          ? html`<label class="field wide">
                <span class="muted">${t("goals.form.unit")}</span>
                <select
                  name="unit"
                  .value=${draft.unit}
                  @change=${(e: Event) =>
                    this._set("unit", (e.target as HTMLSelectElement).value as Draft["unit"])}
                >
                  <option value="kg" ?selected=${draft.unit === "kg"}>
                    ${t("goal.unit_kg", { unit })}
                  </option>
                  <option value="percent" ?selected=${draft.unit === "percent"}>
                    ${t("goal.unit_percent")}
                  </option>
                </select>
              </label>
              ${text("rate", t("goals.form.rate", { unit: rateUnit }), true)}
              ${text("rateFast", t("goals.form.rate_fast", { unit: rateUnit }), true)}`
          : nothing}
        <label class="check wide">
          <input
            type="checkbox"
            name="activate"
            .checked=${draft.activate}
            @change=${(e: Event) => this._set("activate", (e.target as HTMLInputElement).checked)}
          />
          <span>${t("goals.form.activate")}</span>
        </label>
        ${this._error
          ? html`<div class="error wide" role="alert">${this._error}</div>`
          : nothing}
        <div class="buttons wide">
          <button type="button" class="control" ?disabled=${this._busy} @click=${this._close}>
            ${t("goals.form.cancel")}
          </button>
          <button type="submit" class="control primary" ?disabled=${this._busy}>
            <ha-icon icon="mdi:check"></ha-icon>
            <span>${t("goals.form.save")}</span>
          </button>
        </div>
      </form>
    `;
  }

  /** The start, picked from the readings; absent when there are none. */
  private _startField(draft: Draft): TemplateResult | typeof nothing {
    const hass = this.hass;
    const readings = this._readings;
    if (readings !== null && readings.length === 0) {
      return nothing;
    }
    const t = translator(hass);
    const unit = this.model?.unit ?? "kg";
    return html`<label class="field wide">
      <span class="muted">${t("goals.form.start")}</span>
      <select
        name="start"
        .value=${draft.start}
        ?disabled=${readings === null}
        @change=${(e: Event) => this._set("start", (e.target as HTMLSelectElement).value)}
      >
        ${(readings ?? []).map(
          (reading) =>
            html`<option value=${reading.day} ?selected=${draft.start === reading.day}>
              ${readingLabel(hass, reading, unit)}
            </option>`,
        )}
        <option value=${START_CUSTOM} ?selected=${draft.start === START_CUSTOM}>
          ${t("goals.form.start_custom")}
        </option>
      </select>
    </label>`;
  }

  private async _loadReadings(): Promise<void> {
    const hass = this.hass;
    const model = this.model;
    if (!hass || !model) {
      return;
    }
    let readings: StartReading[] = [];
    try {
      readings = await loadStartReadings(hass, model);
    } catch {
      // Without the list the start is typed, as before there were readings.
    }
    this._readings = readings;
    const draft = this._draft;
    if (draft && draft.start === "") {
      this._draft = { ...draft, start: readings[0]?.day ?? START_CUSTOM };
    }
  }

  private _open = (): void => {
    const hass = this.hass;
    const current = this.model?.currentWeight ?? null;
    this._readings = null;
    void this._loadReadings();
    this._draft = {
      name: "",
      mode: "target",
      unit: "kg",
      start: "",
      startDate: todayInZone(hass?.config?.time_zone),
      startWeight: current === null ? "" : formatInput(hass, current),
      endDate: "",
      target: "",
      rate: "",
      rateFast: "",
      activate: true,
    };
    this._error = null;
  };

  private _close = (): void => {
    this._draft = null;
    this._error = null;
  };

  private _set<K extends keyof Draft>(key: K, value: Draft[K]): void {
    if (this._draft) {
      this._draft = { ...this._draft, [key]: value };
    }
  }

  private _submit = async (event: Event): Promise<void> => {
    event.preventDefault();
    const hass = this.hass;
    const draft = this._draft;
    const target = this.model?.context.target;
    if (!hass || !draft || !target) {
      return;
    }
    const t = translator(hass);
    const byTarget = draft.mode !== "rate";
    const byRate = draft.mode !== "target";
    const byEnd = draft.mode !== "open_end";
    const targetWeight = parseDecimal(draft.target);
    const rate = parseDecimal(draft.rate);
    const rateFast = draft.rateFast.trim() ? parseDecimal(draft.rateFast) : null;
    const startWeight = draft.startWeight.trim() ? parseDecimal(draft.startWeight) : null;
    // Only what the integration cannot say better itself: an empty or
    // unreadable number would otherwise arrive as a schema error in English.
    if (
      (byEnd && !draft.endDate) ||
      (byTarget && targetWeight === null) ||
      (byRate && rate === null) ||
      (draft.rateFast.trim() && rateFast === null) ||
      (draft.start === START_CUSTOM && draft.startWeight.trim() && startWeight === null)
    ) {
      this._error = t("goals.form.incomplete");
      return;
    }

    const data: Record<string, unknown> = {
      name: draft.name,
      goal_mode: draft.mode,
      activate: draft.activate,
    };
    if (byEnd) data.end_date = draft.endDate;
    if (byTarget) data.target_weight = targetWeight;
    if (byRate) {
      const key = draft.unit === "percent" ? "rate_percent_per_week" : "rate_per_week";
      data[key] = rate;
      if (rateFast !== null) data[`${key}_fast`] = rateFast;
    }
    const reading = this._readings?.find((candidate) => candidate.day === draft.start);
    if (reading) {
      data.start_date = reading.day;
      data.start_weight = reading.weight;
    } else {
      if (draft.startDate) data.start_date = draft.startDate;
      if (startWeight !== null) data.start_weight = startWeight;
    }

    this._busy = true;
    try {
      await hass.callService(DOMAIN, "create_goal", data, { entity_id: target });
      this._close();
    } catch (error) {
      this._error = await errorMessage(hass, error);
    } finally {
      this._busy = false;
    }
  };

  public static override styles = [
    sharedStyles,
    css`
      button.control.open {
        width: 100%;
        margin-bottom: 8px;
      }
      button.control ha-icon {
        --mdc-icon-size: 18px;
      }
      .form {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px 10px;
        margin-bottom: 10px;
        padding: 10px;
        border-radius: 10px;
        background: var(--secondary-background-color, #f2f2f2);
      }
      .wide {
        grid-column: 1 / -1;
      }
      .field {
        display: grid;
        gap: 4px;
        min-width: 0;
        font-size: 12px;
      }
      .field input,
      .field select {
        width: 100%;
        min-width: 0;
      }
      select {
        min-height: 44px;
        box-sizing: border-box;
        padding: 0 10px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 10px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #212121);
        font: inherit;
        font-size: 14px;
      }
      input[type="date"] {
        color-scheme: light;
      }
      input[type="date"].dark {
        color-scheme: dark;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 36px;
        font-size: 13px;
      }
      .check input {
        min-height: 0;
        width: 18px;
        height: 18px;
        margin: 0;
      }
      .buttons {
        display: flex;
        gap: 8px;
      }
      .buttons button {
        flex: 1 1 0;
      }
      /* The form sits on the colour of a plain button already. */
      .buttons button:not(.primary) {
        background: var(--card-background-color, #fff);
      }
      .error {
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--error-color, #db4437);
        color: var(--text-primary-color, #fff);
        font-size: 13px;
      }
      /* Two columns of date fields do not fit a narrow card. */
      @container (max-width: 300px) {
        .form {
          grid-template-columns: 1fr;
        }
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "wg-new-goal": WgNewGoal;
  }
}
