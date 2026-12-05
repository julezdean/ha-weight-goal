import {
  LitElement,
  css,
  html,
  nothing,
  type PropertyValues,
  type TemplateResult,
} from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { DOMAIN } from "../const";
import { attributeOf, formatInput, parseDecimal } from "../lib/format";
import {
  START_CUSTOM,
  loadStartReadings,
  matchingReading,
  readingLabel,
  type StartReading,
} from "../lib/readings";
import { entityLabel, localize } from "../localize";
import { sharedStyles } from "../shared-styles";
import { errorMessage } from "./wg-actions";
import type { GoalModel } from "../lib/goal";
import type { HomeAssistant } from "../types";

/**
 * Editing the goal itself.
 *
 * Of target weight, change per week and end date two are what the goal is
 * planned by and the third is derived; the integration decides which, by the
 * goal mode. The derived one is rendered read only and says so, using the
 * `goal_mode` attribute the status sensor exposes. On an older integration
 * that attribute is missing, in which case everything stays editable and a
 * rejected write is shown as an error rather than guessed at.
 *
 * The change has a unit, kg or percent, with its own pair of entities each;
 * only the pair of the goal's unit is shown. Its second field is the other
 * end of an optional range: the same value as the first means no range.
 *
 * The start is picked from the readings, as in the form for a new goal, and
 * changes day and weight in one `set_goal`: two writes would leave the goal
 * for a moment with the new day and the old weight, and its status would
 * follow that. A start that is no reading shows as "other start", with the
 * two fields it was typed in.
 */
@customElement("wg-goal-editor")
export class WgGoalEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @property({ attribute: false }) public model?: GoalModel;

  @property({ type: Boolean }) public open = false;

  @state() private _error: string | null = null;

  @state() private _readings: StartReading[] = [];

  /** "Other start" picked, though the start is one of the readings. */
  @state() private _customStart = false;

  private _readingsStamp: string | null = null;

  protected override updated(changed: PropertyValues): void {
    super.updated(changed);
    const model = this.model;
    // Only on an integration with goal modes: an older one has no start that
    // set_goal changes in one go along with the rest.
    if (!this.hass || !model?.context.target || model.goalMode === null) {
      return;
    }
    if (model.stamp !== this._readingsStamp) {
      this._readingsStamp = model.stamp;
      void this._loadReadings(this.hass, model);
    }
  }

  private async _loadReadings(hass: HomeAssistant, model: GoalModel): Promise<void> {
    try {
      const readings = await loadStartReadings(hass, model);
      if (this._readingsStamp === model.stamp) {
        this._readings = readings;
      }
    } catch {
      // The two fields stay, as they were before there was a list.
    }
  }

  protected override render(): TemplateResult | typeof nothing {
    const model = this.model;
    if (!model || !this.hass) {
      return nothing;
    }
    const entities = model.context.entities;
    const mode = model.goalMode;
    const percent = model.rateUnit === "percent";
    const rateUnit = percent ? "%/w" : `${model.unit}/w`;
    const rateEntity = percent ? entities.rate_percent_per_week : entities.rate_per_week;
    const rateFastEntity = percent
      ? entities.rate_percent_per_week_fast
      : entities.rate_per_week_fast;
    const active = model.goals.find((goal) => goal.active);
    // Only an integration with a goal list can have none active; an older
    // one shows its single goal as before.
    if (entities.active_goal && !active) {
      return html`
        <details ?open=${this.open}>
          <summary>
            <ha-icon icon="mdi:target"></ha-icon>
            <span>${localize(this.hass, "goal.title")}</span>
          </summary>
          <p class="hint muted">${localize(this.hass, "goal.none")}</p>
        </details>
      `;
    }

    return html`
      <details ?open=${this.open}>
        <summary>
          <ha-icon icon="mdi:target"></ha-icon>
          <span>${localize(this.hass, "goal.title")}</span>
          ${active ? html`<span class="muted">${active.name}</span>` : nothing}
        </summary>
        <div class="grid">
          ${this._startRows()}
          ${this._numberRow(entities.target_weight, model.unit, mode === "rate")}
          ${mode === "target" ? nothing : this._unitRow(entities.rate_unit)}
          ${this._numberRow(rateEntity, rateUnit, mode === "target")}
          ${mode === "target" ? nothing : this._numberRow(rateFastEntity, rateUnit, false)}
          ${this._dateRow(entities.end_date, mode === "open_end")}
          ${this._numberRow(entities.tolerance, model.unit, false)}
          ${this._numberRow(
            entities.overdue_days,
            attributeOf<string>(this.hass, entities.overdue_days, "unit_of_measurement") ?? "d",
            false,
          )}
        </div>
        ${mode === null
          ? nothing
          : html`<p id="derived" class="hint muted">
              ${localize(this.hass, "goal.derived_hint")}
            </p>`}
        ${this._error
          ? html`<div class="error" role="alert">${this._error}</div>`
          : nothing}
      </details>
    `;
  }

  /**
   * One field of the goal.
   *
   * `derived` and unavailable both disable the input, but only the first one
   * is worth explaining: a greyed out box with no reason next to it reads as a
   * bug, which is why the field says so and points at the hint below the grid.
   *
   * Text rather than `type="number"`, for the reason given on `wg-actions`.
   * A field that can go negative keeps the full keyboard: the decimal keypad
   * on a phone has no minus key.
   */
  private _numberRow(entityId: string | undefined, unit: string, derived: boolean) {
    if (!entityId || !this.hass) {
      return nothing;
    }
    const state = this.hass.states[entityId];
    if (!state) {
      return nothing;
    }
    const signed = (attributeOf<number>(this.hass, entityId, "min") ?? 0) < 0;
    // A number input used to drop "unknown" and "unavailable" on its own; a
    // text field would show them.
    const current = Number(state.state);
    const shown =
      state.state.trim() !== "" && Number.isFinite(current) ? formatInput(this.hass, current) : "";
    return html`<label class="field">
      <span class="muted">
        ${entityLabel(this.hass, entityId, this.model?.context.name)}
        ${derived
          ? html`<span class="tag">${localize(this.hass, "goal.derived")}</span>`
          : nothing}
      </span>
      <span class="input">
        <input
          class="number"
          type="text"
          inputmode=${signed ? "text" : "decimal"}
          autocomplete="off"
          .value=${shown}
          ?disabled=${derived || state.state === "unavailable"}
          aria-describedby=${derived ? "derived" : nothing}
          @change=${(event: Event) =>
            this._setNumber(entityId, (event.target as HTMLInputElement).value)}
        />
        <span class="unit muted">${unit}</span>
      </span>
    </label>`;
  }

  private _dateRow(entityId: string | undefined, derived: boolean) {
    if (!entityId || !this.hass?.states[entityId]) {
      return nothing;
    }
    const state = this.hass.states[entityId];
    return html`<label class="field">
      <span class="muted"
        >${entityLabel(this.hass, entityId, this.model?.context.name)}
        ${derived
          ? html`<span class="tag">${localize(this.hass, "goal.derived")}</span>`
          : nothing}</span
      >
      <span class="input">
        <input
          type="date"
          .value=${state.state === "unknown" || state.state === "unavailable" ? "" : state.state}
          ?disabled=${derived || state.state === "unavailable"}
          aria-describedby=${derived ? "derived" : nothing}
          @change=${(event: Event) =>
            this._setDate(entityId, (event.target as HTMLInputElement).value)}
        />
      </span>
    </label>`;
  }

  /** The start: a reading to pick, and the two fields when it is typed. */
  private _startRows(): TemplateResult | typeof nothing {
    const hass = this.hass;
    const model = this.model;
    if (!hass || !model) {
      return nothing;
    }
    const entities = model.context.entities;
    const typed = html`${this._numberRow(entities.start_weight, model.unit, false)}
    ${this._dateRow(entities.start_date, false)}`;
    if (this._readings.length === 0 || !model.context.target) {
      return typed;
    }
    const match = matchingReading(this._readings, model.startDate, model.startWeight);
    const selected = match && !this._customStart ? match.day : START_CUSTOM;
    const unavailable = entities.start_weight
      ? hass.states[entities.start_weight]?.state === "unavailable"
      : true;
    return html`<label class="field">
        <span class="muted">${localize(hass, "goals.form.start")}</span>
        <span class="input">
          <select
            name="start"
            .value=${selected}
            ?disabled=${unavailable}
            @change=${(event: Event) =>
              this._pickStart((event.target as HTMLSelectElement).value)}
          >
            ${this._readings.map(
              (reading) =>
                html`<option value=${reading.day} ?selected=${selected === reading.day}>
                  ${readingLabel(hass, reading, model.unit)}
                </option>`,
            )}
            <option value=${START_CUSTOM} ?selected=${selected === START_CUSTOM}>
              ${localize(hass, "goals.form.start_custom")}
            </option>
          </select>
        </span>
      </label>
      ${selected === START_CUSTOM ? typed : nothing}`;
  }

  private async _pickStart(value: string): Promise<void> {
    const hass = this.hass;
    const target = this.model?.context.target;
    if (value === START_CUSTOM) {
      this._customStart = true;
      return;
    }
    const reading = this._readings.find((candidate) => candidate.day === value);
    if (!hass || !target || !reading) {
      return;
    }
    this._customStart = false;
    try {
      await hass.callService(
        DOMAIN,
        "set_goal",
        { start_date: reading.day, start_weight: reading.weight },
        { entity_id: target },
      );
      this._error = null;
    } catch (error) {
      this._error = await errorMessage(hass, error);
    }
  }

  /** Kilograms or percent. Switching converts the values at the start weight
   * in the integration, so the fields of the new unit are filled at once. */
  private _unitRow(entityId: string | undefined) {
    if (!entityId || !this.hass?.states[entityId]) {
      return nothing;
    }
    const hass = this.hass;
    const state = hass.states[entityId];
    const current = state.state === "percent" ? "percent" : "kg";
    return html`<label class="field">
      <span class="muted">${entityLabel(hass, entityId, this.model?.context.name)}</span>
      <span class="input">
        <select
          .value=${current}
          ?disabled=${state.state === "unavailable"}
          @change=${(event: Event) =>
            this._setOption(entityId, (event.target as HTMLSelectElement).value)}
        >
          <option value="kg" ?selected=${current === "kg"}>
            ${localize(hass, "goal.unit_kg", { unit: this.model?.unit ?? "kg" })}
          </option>
          <option value="percent" ?selected=${current === "percent"}>
            ${localize(hass, "goal.unit_percent")}
          </option>
        </select>
      </span>
    </label>`;
  }

  private async _setOption(entityId: string, option: string): Promise<void> {
    if (!this.hass) {
      return;
    }
    try {
      await this.hass.callService("select", "select_option", { option }, { entity_id: entityId });
      this._error = null;
    } catch (error) {
      this._error = await errorMessage(this.hass, error);
    }
  }

  private async _setNumber(entityId: string, raw: string): Promise<void> {
    const value = parseDecimal(raw);
    if (!this.hass || value === null) {
      return;
    }
    try {
      await this.hass.callService("number", "set_value", { value }, { entity_id: entityId });
      this._error = null;
    } catch (error) {
      this._error = await errorMessage(this.hass, error);
    }
  }

  private async _setDate(entityId: string, value: string): Promise<void> {
    if (!this.hass || !value) {
      return;
    }
    try {
      await this.hass.callService("date", "set_value", { date: value }, { entity_id: entityId });
      this._error = null;
    } catch (error) {
      this._error = await errorMessage(this.hass, error);
    }
  }

  public static override styles = [
    sharedStyles,
    css`
      details {
        border-top: 1px solid var(--divider-color, #e0e0e0);
        padding-top: 6px;
      }
      summary {
        display: flex;
        align-items: center;
        gap: 6px;
        min-height: 40px;
        font-size: 14px;
        cursor: pointer;
        list-style: none;
      }
      summary::-webkit-details-marker {
        display: none;
      }
      summary ha-icon {
        --mdc-icon-size: 18px;
        color: var(--secondary-text-color, #727272);
      }
      summary::after {
        content: "";
        margin-left: auto;
        width: 8px;
        height: 8px;
        border-right: 2px solid var(--secondary-text-color, #727272);
        border-bottom: 2px solid var(--secondary-text-color, #727272);
        transform: rotate(45deg) translateY(-2px);
      }
      details[open] summary::after {
        transform: rotate(-135deg) translateY(-2px);
      }
      .grid {
        display: grid;
        gap: 8px;
        padding: 4px 0 8px;
      }
      .field {
        display: grid;
        grid-template-columns: 1fr minmax(120px, 46%);
        align-items: center;
        gap: 10px;
        font-size: 13px;
      }
      .input {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .input input,
      .input select {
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
      .unit {
        font-size: 12px;
        flex: 0 0 auto;
      }
      .tag {
        margin-left: 6px;
        padding: 1px 6px;
        border-radius: 8px;
        background: var(--secondary-background-color, #f2f2f2);
        font-size: 11px;
        white-space: nowrap;
      }
      .hint {
        margin: 0 0 8px;
        font-size: 12px;
        line-height: 1.4;
      }
      .error {
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--error-color, #db4437);
        color: var(--text-primary-color, #fff);
        font-size: 13px;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "wg-goal-editor": WgGoalEditor;
  }
}
