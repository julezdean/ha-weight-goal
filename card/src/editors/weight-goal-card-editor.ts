import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { CARD_TYPE } from "../const";
import { DEFAULT_BADGES } from "../lib/badges";
import { discover } from "../lib/discovery";
import { rangeErrors, isCustomRange } from "../lib/range";
import { localize, translator } from "../localize";
import { rangeFromForm, rangeToForm, type RangeForm } from "./range-form";
import {
  actionsSchema,
  anchorSchema,
  badgeSchema,
  chartSchema,
  computeHelper,
  computeLabel,
  ensureFormLoaded,
  sectionsSchema,
  type FormSchema,
} from "./schema";
import type { HomeAssistant, WeightGoalCardConfig } from "../types";

@customElement(`${CARD_TYPE}-editor`)
export class WeightGoalCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: WeightGoalCardConfig;

  @state() private _ready = false;

  public setConfig(config: WeightGoalCardConfig): void {
    this._config = config;
  }

  public override connectedCallback(): void {
    super.connectedCallback();
    void ensureFormLoaded().then(() => {
      this._ready = true;
    });
  }

  private _schema(): FormSchema[] {
    const t = translator(this.hass);
    return [
      ...anchorSchema(),
      badgeSchema(this.hass),
      {
        name: "",
        type: "expandable",
        title: t("editor.sections"),
        schema: sectionsSchema(t, {
          manual: this._manualOffered(),
          record: this._config?.show_record !== false,
        }),
      },
      {
        name: "",
        type: "expandable",
        title: t("editor.chart"),
        schema: chartSchema(t, { customRange: this._form().range === "custom" }),
      },
      {
        name: "",
        type: "expandable",
        title: t("editor.interactions"),
        schema: actionsSchema(),
      },
    ];
  }

  /** Same test as the card's record row, so the editor offers what it shows. */
  private _manualOffered(): boolean {
    if (!this.hass || !this._config) {
      return false;
    }
    const entityId = discover(this.hass, this._config).entities.manual_weight;
    const state = entityId ? this.hass.states[entityId] : undefined;
    return !!state && state.state !== "unavailable";
  }

  protected override render():TemplateResult | typeof nothing {
    if (!this.hass || !this._config) {
      return nothing;
    }
    if (!this._ready && !customElements.get("ha-form")) {
      return html`<p class="fallback">
        ${localize(this.hass, "editor.loading")}
      </p>`;
    }
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._defaults()}
        .schema=${this._schema()}
        .computeLabel=${(schema: { name: string; title?: string }) =>
          computeLabel(this.hass, schema)}
        .computeHelper=${(schema: { name: string }) =>
          this._rangeError(schema.name) ?? computeHelper(this.hass, schema)}
        @value-changed=${this._changed}
      ></ha-form>
    `;
  }

  private _form(): RangeForm {
    return rangeToForm(this._config?.range);
  }

  /**
   * Why an end of a custom range cannot be used, in place of its help text.
   * In the help text because `ha-form` does not hand errors on to the fields
   * inside an expandable section, and this one sits in **Chart**.
   */
  private _rangeError(name: string): string | undefined {
    const range = this._config?.range;
    if ((name !== "range_from" && name !== "range_to") || !isCustomRange(range)) {
      return undefined;
    }
    const issue = rangeErrors(range)[name === "range_from" ? "from" : "to"];
    return issue ? localize(this.hass, `editor.range_error_${issue === "order" ? "order" : "invalid"}`) : undefined;
  }

  /** `ha-form` renders an unset boolean as off, which would read as "hidden"
   * for sections that are shown by default. */
  private _defaults(): Omit<WeightGoalCardConfig, "range"> & RangeForm {
    const config = this._config!;
    return {
      show_header: true,
      header: "full",
      show_hero: true,
      show_badges: true,
      show_chart: true,
      show_progress: true,
      show_record: true,
      show_record_date: true,
      show_goal_editor: true,
      show_goals: true,
      source: "measurements",
      line: "smooth",
      average: 7,
      ...config,
      ...this._form(),
      // The picker shows the device; what the config keeps is an entity of it.
      device_id: config.device_id ?? this._entityDevice(),
      // Custom badges are objects, which the multi-select cannot represent.
      // Showing only the built-in ones keeps the picker honest; the object
      // form stays available in YAML and is restored on change.
      badges: (config.badges ?? DEFAULT_BADGES).filter(
        (badge) => typeof badge === "string",
      ),
      y_axis: { mode: "nice", include_goal: true, ...(config.y_axis ?? {}) },
      show: {
        band: true,
        plan: true,
        goals: true,
        average: true,
        projection: true,
        points: true,
        today: true,
        grid: true,
        axis: true,
        ...(config.show ?? {}),
      },
    };
  }

  /** The device of the configured `entity`, if the registry knows one. */
  private _entityDevice(): string | undefined {
    const entity = this._config?.entity;
    return (entity && this.hass?.entities?.[entity]?.device_id) || undefined;
  }

  private _changed = (event: CustomEvent): void => {
    event.stopPropagation();
    const value = { ...(event.detail.value as WeightGoalCardConfig) };
    // The picker chooses a device, but a device id says nothing to someone
    // reading the YAML. The card keeps an entity of it instead, the status
    // sensor, which is also what a tap opens. An entity already of the picked
    // device stays, whichever one it is.
    const picked = value.device_id;
    delete value.device_id;
    if (picked && picked !== this._entityDevice()) {
      const status = this.hass ? discover(this.hass, { device_id: picked }).target : undefined;
      if (status) {
        value.entity = status;
      } else {
        // A device without entities known to the frontend: better unreadable
        // than lost.
        value.device_id = picked;
      }
    }
    const form = value as { range_from?: unknown; range_to?: unknown };
    const range = rangeFromForm(value, this._config?.range);
    delete form.range_from;
    delete form.range_to;
    if (range === undefined) {
      delete value.range;
    } else {
      value.range = range;
    }
    // Custom badges were filtered out for the picker; put them back so editing
    // an unrelated field does not silently delete them.
    const custom = (this._config?.badges ?? []).filter(
      (badge) => typeof badge === "object",
    );
    if (custom.length) {
      value.badges = [...(value.badges ?? []), ...custom];
    }
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: value },
        bubbles: true,
        composed: true,
      }),
    );
  };

  public static override styles = css`
    .fallback {
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "weight-goal-card-editor": WeightGoalCardEditor;
  }
}
