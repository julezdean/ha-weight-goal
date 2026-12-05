import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { formatInput, parseDecimal } from "../lib/format";
import { todayInZone } from "../lib/plan";
import { localize, translator } from "../localize";
import { sharedStyles } from "../shared-styles";
import type { GoalModel } from "../lib/goal";
import type { HomeAssistant } from "../types";

/**
 * Both actions here are deliberately two step in the integration, and the card
 * keeps it that way: typing a weight stages it, pressing "Save reading" records
 * it. Collapsing that into one control would hand back exactly the mistyped
 * reading the integration is built to avoid.
 *
 * The day sits next to the weight rather than behind a toggle. It is prefilled
 * with today and can be ignored, so it costs a glance; hidden, catching up on a
 * missed reading would be a feature nobody finds. That is why it is on by
 * default, and `show_record_date` only lets a dashboard that never backdates --
 * a scale writes the readings, the card confirms them -- take the field away.
 *
 * The weight is a text field with a decimal keypad, not `type="number"`. A
 * number input reports an empty value for anything it cannot parse, and on a
 * German iPhone that is "73," the moment the comma is typed; rendering that
 * empty value back wiped the field under the user's thumb. Parsing is the
 * card's job instead, and it takes both separators.
 */
@customElement("wg-actions")
export class WgActions extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @property({ attribute: false }) public model?: GoalModel;

  /** A scale user may never type a weight. */
  @property({ type: Boolean }) public showRecord = true;

  /** With the day field hidden, a reading is always today's: an invisible
   * date that quietly files a reading under another day is the trap the reset
   * after each save exists to avoid. */
  @property({ type: Boolean }) public showRecordDate = true;

  @state() private _draft: string | null = null;

  /** ISO day, or `null` while the field still follows the staged entity. */
  @state() private _dayDraft: string | null = null;

  @state() private _error: string | null = null;

  @state() private _busy = false;

  protected override render(): TemplateResult | typeof nothing {
    const model = this.model;
    if (!model || !this.hass) {
      return nothing;
    }
    const t = translator(this.hass);
    const entities = model.context.entities;
    const canEnter =
      this.showRecord && model.manualAvailable && !!entities.manual_weight;

    if (!canEnter) {
      return nothing;
    }

    const shown =
      this._draft ?? (model.manualWeight === null ? "" : formatInput(this.hass, model.manualWeight));
    const today = todayInZone(this.hass.config?.time_zone);
    const day = this._day(model, today);

    return html`
      ${this._error
        ? html`<div class="error" role="alert">
            <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
            <span>${this._error}</span>
          </div>`
        : nothing}

      <div class="actions">
        ${canEnter
          ? html`
              ${this.showRecordDate
                ? html`<input
                    class="day ${this.hass.themes?.darkMode ? "dark" : ""}"
                    type="date"
                    max=${today}
                    .value=${day}
                    aria-label=${t("actions.date_input")}
                    ?disabled=${this._busy}
                    @input=${this._onDayInput}
                    @keydown=${this._onKeydown}
                  />`
                : nothing}
              <input
                class="weight"
                type="text"
                inputmode="decimal"
                autocomplete="off"
                .value=${shown}
                aria-label=${t("actions.weight_input", { unit: model.unit })}
                placeholder=${model.unit}
                ?disabled=${this._busy}
                @input=${this._onInput}
                @keydown=${this._onKeydown}
              />
              <button
                class="control primary"
                ?disabled=${this._busy || !this._hasDraft(model)}
                @click=${() => this._save(model)}
              >
                <ha-icon icon="mdi:check"></ha-icon>
                <span>${t("actions.save")}</span>
              </button>
            `
          : nothing}
      </div>
    `;
  }

  /**
   * The day the next reading is filed under.
   *
   * Follows `date.<name>_manual_date` until the field is touched, so a day
   * staged from a dashboard is the day the card records for as well. An empty
   * field means today rather than nothing: a date input can be cleared, and
   * refusing to save afterwards would be a dead end.
   *
   * Without the field there is nothing to follow and nothing to see, so the
   * entity is ignored rather than obeyed from behind the scenes.
   */
  private _day(model: GoalModel, today: string): string {
    if (!this.showRecordDate) {
      return today;
    }
    return this._dayDraft ?? model.manualDate ?? today;
  }

  private _hasDraft(model: GoalModel): boolean {
    if (this._draft !== null) {
      return parseDecimal(this._draft) !== null;
    }
    return model.manualPending;
  }

  private _onInput = (event: Event): void => {
    this._draft = (event.target as HTMLInputElement).value;
    this._error = null;
  };

  private _onDayInput = (event: Event): void => {
    this._dayDraft = (event.target as HTMLInputElement).value;
    this._error = null;
  };

  private _onKeydown = (event: KeyboardEvent): void => {
    if (event.key === "Enter" && this.model) {
      event.preventDefault();
      void this._save(this.model);
    }
  };

  /**
   * Records straight through `weight_goal.record_weight` rather than writing
   * the number entity and then pressing the button. One call, so a failure
   * cannot leave a staged value behind.
   */
  private async _save(model: GoalModel): Promise<void> {
    const target = model.context.target;
    if (!this.hass || !target) {
      return;
    }
    const raw = this._draft ?? String(model.manualWeight ?? "");
    const weight = parseDecimal(raw);
    if (weight === null) {
      this._error = localize(this.hass, "actions.enter_number");
      return;
    }
    const today = todayInZone(this.hass.config?.time_zone);
    const day = this._day(model, today) || today;
    if (day > today) {
      this._error = localize(this.hass, "actions.future_date");
      return;
    }
    this._busy = true;
    this._error = null;
    try {
      await this.hass.callService(
        "weight_goal",
        "record_weight",
        // Today keeps the current time. An earlier day has no time of its own,
        // so it gets noon -- written without an offset, which Home Assistant
        // reads in its own zone, the same instant the integration picks for a
        // reading staged through the entities.
        day === today ? { weight } : { weight, timestamp: `${day}T12:00:00` },
        { entity_id: target },
      );
      this._draft = null;
      // Back to today rather than back to the entity: the day was for that one
      // reading, and a stale one would quietly backdate the next.
      this._dayDraft = today;
    } catch (error) {
      this._error = await errorMessage(this.hass, error);
    } finally {
      this._busy = false;
    }
  }

  public static override styles = [
    sharedStyles,
    css`
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      input.weight {
        flex: 1 1 90px;
        min-width: 80px;
      }
      input.day {
        flex: 1 1 130px;
        min-width: 120px;
        /* The calendar glyph is drawn by the browser and ignores the CSS
           color; color-scheme is what flips it, and it has to come from the
           Home Assistant theme rather than from the system: a dark theme on a
           light machine would otherwise put a black icon on a dark field. */
        color-scheme: light;
      }
      input.day.dark {
        color-scheme: dark;
      }
      button.control {
        flex: 1 1 auto;
      }
      button.control ha-icon {
        --mdc-icon-size: 18px;
      }
      .error {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 8px;
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--error-color, #db4437);
        color: var(--text-primary-color, #fff);
        font-size: 13px;
      }
      @container (max-width: 320px) {
        button.control span {
          display: none;
        }
        button.control {
          flex: 0 0 44px;
        }
      }
    `,
  ];
}

interface ServiceError {
  message?: unknown;
  translation_domain?: string;
  translation_key?: string;
  translation_placeholders?: Record<string, unknown> | null;
}

/**
 * The message of a failed action, in the user's language.
 *
 * The `message` of an error is not translated: Home Assistant renders an
 * exception's text in English whatever the language, and the websocket puts
 * "Validation error: " in front of a refused value. It sends the translation
 * key alongside, and the frontend's own error toast looks that up in the
 * integration's `exceptions` translations; so does this. The plain message is
 * the fallback for an error that has no key, and the card's own text the one
 * for an error without even a message.
 */
export async function errorMessage(
  hass: HomeAssistant | undefined,
  error: unknown,
): Promise<string> {
  const failure: ServiceError | null =
    error && typeof error === "object" ? (error as ServiceError) : null;
  const domain = failure?.translation_domain;
  const key = failure?.translation_key;
  if (domain && key && hass?.loadBackendTranslation) {
    try {
      const translate = await hass.loadBackendTranslation("exceptions", domain);
      const text = translate(
        `component.${domain}.exceptions.${key}.message`,
        failure?.translation_placeholders ?? undefined,
      );
      if (text) {
        return text;
      }
    } catch {
      // No translation to be had; the message below still says what failed.
    }
  }
  const message = failure?.message ? String(failure.message) : "";
  return message || localize(hass, "actions.failed");
}

declare global {
  interface HTMLElementTagNameMap {
    "wg-actions": WgActions;
  }
}
