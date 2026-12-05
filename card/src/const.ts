export const DOMAIN = "weight_goal";

export const CARD_TYPE = "weight-goal-card";

export const CARD_VERSION = "0.12.0-beta.3";

export const REPOSITORY = "https://github.com/julezdean/ha-weight-goal";

/** Status colours. Every status also has its own icon, so colour is never the
 * only thing carrying the meaning. */
export const STATUS_COLOR: Record<string, string> = {
  no_goal: "var(--disabled-text-color, #9e9e9e)",
  upcoming: "var(--secondary-text-color, #727272)",
  on_track: "var(--primary-color, #03a9f4)",
  ahead: "var(--success-color, #43a047)",
  behind: "var(--warning-color, #ffa726)",
  reached: "var(--success-color, #43a047)",
  ended: "var(--secondary-text-color, #727272)",
};

/** Faster than a range allows is worth knowing, not worth a cheer: the upper
 * end of a range says faster is not wanted. Not `--info-color`: in the default
 * theme that is the same blue as `--primary-color`, which on track already
 * uses, and the warning colour belongs to behind. */
export const AHEAD_OF_RANGE_COLOR = "var(--purple-color, #926bc7)";

/** The colour of a status for a goal; `ahead` reads as information when the
 * goal's change is a range. */
export function statusColor(
  model: { status: string; hasRange?: boolean },
  fallback: keyof typeof STATUS_COLOR = "no_goal",
): string {
  if (model.status === "ahead" && model.hasRange) {
    return AHEAD_OF_RANGE_COLOR;
  }
  return STATUS_COLOR[model.status] ?? STATUS_COLOR[fallback];
}

export const STATUS_ICON: Record<string, string> = {
  no_goal: "mdi:target-variant",
  upcoming: "mdi:calendar-clock",
  on_track: "mdi:check-circle-outline",
  ahead: "mdi:rocket-launch-outline",
  behind: "mdi:alert-circle-outline",
  reached: "mdi:flag-checkered",
  ended: "mdi:calendar-check-outline",
};

export const UNAVAILABLE_STATES = new Set(["unavailable", "unknown"]);
