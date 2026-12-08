# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project uses
[semantic versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- The change per week in percent of the weight, next to kilograms.
  `select.<name>_rate_unit` switches a running goal between the two and
  converts the change at the start weight. The plan line of a change in
  percent curves slightly, since each week is a share of the weight planned
  for that week.
- The change per week as a range, such as 0.25 to 0.5 kg or 0.5 to 1 % a week,
  in kilograms and in percent. The plan becomes a funnel of two lines, and
  everything between them, widened by the tolerance, is on track. New entities
  `number.<name>_rate_per_week_fast`, `number.<name>_rate_percent_per_week` and
  `number.<name>_rate_percent_per_week_fast` hold the ends.
- A third goal mode, open end: target weight and change per week given, the
  end date calculated. With a range the end date is a range too, from the
  `end_date_fast` attribute to `date.<name>_end_date`. Only the size of the
  change counts there, since the target says which way it goes: 0.5 to 1 %
  a week loses weight on a target below the start weight.
- With a range in the change per week and end date mode, the target is a
  range; `number.<name>_target_weight` carries the fast end as
  `target_weight_fast`.
- `sensor.<name>_trend_percent`, the trend as a change per week in percent of
  the weight, and the matching `trend_percent` badge.
- The status sensor carries `rate_unit`, `rate`, `rate_fast` and `has_range`.
- The card draws both lines of a range, the funnel as the band, and offers the
  unit, the range and the open end in the goal editor and in **New goal**.
- `weight_goal.create_goal` and `weight_goal.set_goal` take
  `rate_percent_per_week` and the `_fast` ends; `create_goal` takes
  `goal_mode: open_end`, where `end_date` is not needed.
- The start of a goal is picked from the readings: a list of days with the
  first weight of each, latest first, in **New goal**, in the goal editor of
  the card and in the dialog on the integration page. A day sets start date
  and start weight together, with the weight as measured. **Other start…**
  asks for both, as before, and without readings only that is asked.
- The chart's time range takes its own ends, such as `-30d` to `+10d` or
  `start-7d` to `end`: `range: {from, to}` in YAML, **Custom** with **From**
  and **Until** in the card editor. An end is `now`, `start` or `end` of the
  active goal, or a date, with an optional offset in days, weeks, months or
  years; an end in the future shows the plan and the projection ahead. Without
  an active goal `start` and `end` count from now, and a range the card cannot
  use shows the default view; both say so below the chart.

### Changed

- Requires Home Assistant 2026.1 or later. The fallback for the name
  `TargetSelectorData`, which Home Assistant replaced in 2026.1 and is
  removing, is gone. Contributed by @gjohansson-ST.
- A goal defined by its change per week no longer turns `reached` while it
  runs. It is about the change, so it is judged on its last day, and
  `weight_goal_goal_reached` fires then, right before
  `weight_goal_goal_ended`. Arriving early reads `ahead`.
- `deviation` is measured to the nearer line of a range and is 0 inside it.
  Without a range nothing changes.
- With a range, `ahead` shows in purple in the card rather than in the success
  colour: the fast end says faster is not wanted.

### Fixed

- A chart range given in days loads the days the moving average needs before
  its left edge, as the goal range already did. With `range: 30` and a 7 day
  average its first days were averaged over fewer readings than the rest.
- The card shows weights in kilograms only. A weight sensor set to pounds in
  its entity settings put pounds next to kilograms in the card: the current
  weight, the planned weight and the history in pounds, the start and target
  weights and the readings in kilograms, and the record field labelled in
  pounds while it stored kilograms. The README no longer claims that Home
  Assistant shows the weights in pounds on an imperial instance; it does not.
- The card shows the integration's refusals in the user's language. It showed
  the English text Home Assistant puts in an error, behind "Validation error:",
  rather than looking up the translation the error names, as Home Assistant's
  own error messages do.

## [0.11.0] - 2026-11-13

### Added

- A list of goals per person. Goals are added, changed and deleted on the
  integration page with **Add goal**, each with its own name, period and
  goal mode, and they may overlap. Exactly one is active, or none: the sensors,
  the status, the events and the goal entities follow it.
- `select.<name>_active_goal` picks the active goal. Its `goals` attribute
  carries the whole list with the values of each goal and, once a goal is
  over, its outcome: the last weight inside its period and whether it reached
  the target. The attribute is kept out of the recorder.
- The chart draws the goals that are not active as thin lines over their own
  period, with their names, so past goals show where they were set.
  `show.goals` switches them off.
- The card has a goal list, newest first, with the outcome of finished goals
  and a button to activate another one. `show_goals` switches it off.
- **New goal** in the card's goal list adds a goal from the dashboard, for
  everyone who sees it rather than only administrators. Start date and start
  weight are suggested as today and the latest weight, not fixed.
- `weight_goal.create_goal` adds a goal from an automation, with the same
  defaults and the same refusals as the dialog, and returns the new goal's id.
- Status `upcoming` for an active goal that begins on a later day.
- Every event carries `goal`, the name of the active goal.
- `get_measurements` returns the goal list next to the readings.
- The card takes `tap_action`, `hold_action` and `double_tap_action`, with
  every action type Home Assistant knows, `confirmation` and browser_mod's
  `fire-dom-event` included. Set, they cover the whole card and the weight,
  status and badges stop opening more-info on their own; the record field,
  goal settings, goal list and chart keep their clicks. Without them nothing
  changes. The visual editor has them under **Interactions**.
- `number.<name>_tolerance` and `number.<name>_overdue_days` hold the on
  track tolerance and the remind after days of the active goal. The card's goal
  settings show both, and `set_goal` and `create_goal` take `tolerance` and
  `overdue_days`.

### Changed

- The single goal of earlier versions becomes the first goal of the list,
  named after its period, and stays active. Entity IDs, values and status are
  unchanged. A config entry migrated this way cannot be loaded by 0.10 or
  earlier again.
- The goal mode belongs to each goal and is no longer asked for at setup or
  under **Configure → Settings**.
- `reset_goal` leaves no goal active instead of clearing the goal; the goal
  stays in the list. The goal entities are unavailable while no goal is active.
- Plan line and tolerance band cover the period of the active goal and nothing
  else. Readings before or after it are no longer drawn hollow or compared
  with a plan that was flattened onto them.
- `range: all` loads every reading. It used to load only what the active goal
  covered, plus the run up for the average.
- Before an active goal begins, `deviation`, `target_weight_today` and
  `weight_progress` are unknown.
- A card that shows only chosen sections now also needs `show_goals: false`,
  or the goal list appears below it after the update.
- The on track tolerance and the remind after days belong to each goal and are
  no longer set under **Configure → Settings**. Updating copies the values the
  person had into the goal, and a new goal takes them over from the active one.
  Without an active goal there is no overdue reminder.
- A goal that ends within its tolerance of the target counts as reached, for a
  goal that loses or gains weight as well, not only for one that holds it. The
  outcome uses the goal's own tolerance, so changing the tolerance today no
  longer changes the outcome of a goal that is already over. While a goal runs,
  `reached` still needs the target itself.
- Actions ask for the person, with a picker of the integration's devices,
  instead of a target that listed every entity of every person. Every entity
  led to the same goal, so the choice between them meant nothing. Calls in YAML
  that name an entity, area, floor or label keep working.
- The card's visual editor picks the person in the same way and writes the
  status sensor of that person as `entity`, so the YAML stays readable. A card
  whose `entity` already belongs to the person keeps it, and a `device_id` is
  replaced by the status sensor once the card is saved in the editor. A card
  written with `device_id` alone opens the status sensor on a tap without
  `tap_action`.
- The visual editor offers **Save reading** only for a goal that takes manual
  readings, and **Day of the reading** only while **Save reading** is on. Both
  used to be there for a card that cannot show them. Values already in the
  config are kept.

### Removed

- `button.<name>_start_today` and `button.<name>_confirm_start_today`, with
  the card's **Restart today** and its `show_restart` option. Moving the start
  of the active goal to today rewrote its plan for every day before, which is
  what the goal list exists to prevent; add a new goal instead. The two
  entities are removed from the entity registry on start up, so automations
  and dashboards that press them need changing. A card config that still sets
  `show_restart` keeps loading.

## [0.10.0] - 2026-10-04

### Fixed

- `import_history` no longer fills the history with the scale repeating
  itself. The recorded states it reads contain every reconnect of the scale
  as a separate state, and each became a weigh-in; one day could hold
  eighteen copies of the same weight.
- `import_history` no longer adds a daily average next to real readings. The
  average sat at midnight and could be half a kilo off the readings of the
  same day, which showed as a spike in the chart. A daily average is now only
  added for a day without a reading from the scale, an import or an
  automation, never for today, and not when it merely repeats the value
  before it.
- Both kinds of leftovers from earlier imports are removed on start up.
- Imported readings keep the precision the scale reported. They were rounded
  to ten grams, so an echo of a live 72.658 came in as 72.66 and counted as a
  new reading.

### Added

- Daily averages from the statistics carry their own source, `statistics`,
  and the card's `source` badge shows them as "Daily average". Averages
  imported by earlier versions are recognised once, by sitting exactly on
  local midnight in the current time zone.

## [0.9.0] - 2026-10-04

### Fixed

- The chart showed only the last three months or so, however long the goal.
  The internal history was capped at 400 readings, and every time the weight
  sensor came back from unavailable or Home Assistant restarted, the
  unchanged value was recorded as a new weigh-in. One day could take a dozen
  places, and 400 places lasted about 90 days. A sensor reading that only
  repeats the previous one is no longer recorded, and the history is now
  limited by age instead of count: two years, with a ceiling of 5000 readings
  that only a source reporting far more often than a scale would reach.
- Repeated sensor readings already in the history are removed on start up.
  They inflated the weight of the days they fell on in the trend and the
  projection.
- A sensor reading that was deleted or ignored no longer comes back on the
  next restart.

### Changed

- `import_history` accepts at most 730 days, the age the history keeps.

## [0.8.1] - 2026-09-18

### Fixed

- A weight typed with a comma stays in the field. On a German iPhone the
  keypad offers a comma, and the moment it was typed the card emptied the
  field: a number input reports "73," as no value at all, and the card wrote
  that back. The weight and the goal fields are text fields now, take a comma
  or a point, and show their value with the separator of the Home Assistant
  language. They keep the decimal keypad, except the rate per week, which
  needs the minus key that keypad does not have.
- Clearing a goal field no longer writes zero. An empty field used to be read
  as 0 and sent to the entity on leaving it.

## [0.8.0] - 2026-09-18

### Changed

- The status follows the latest reading. A reading inside the tolerance band
  is `on_track`, whatever the status was before; until now a goal that had
  left the band only came back at half the tolerance. That hysteresis was
  invisible: the card draws the full band, so a reading plainly inside it
  could still say `behind`. A weight on the edge of the band may now change
  the status with each measurement, and the tolerance is the knob for that.

## [0.7.0] - 2026-09-16

### Added

- `show_record_date` takes the day field away from the card's weight input.
  It stays on by default, because a hidden way to catch up on a missed reading
  is one nobody finds; a dashboard fed by a scale, where the card only confirms
  what was measured today, can now drop the field it never uses. With the field
  gone every reading the card saves is today's, `date.<name>_manual_date`
  included — a day nobody can see would move readings without saying so.

## [0.6.1] - 2026-09-16

### Fixed

- Every service accepts the target the picker offered it. The picker lists the
  device, an area, a floor and a label next to the entity, but the services
  only ever read `entity_id`, so picking the device failed validation instead
  of recording anything. All five now resolve to the goal behind them, and a
  call with no target at all says so in words rather than as a schema error.

## [0.6.0] - 2026-09-16

### Added

- A reading can be entered for an earlier day. `date.<name>_manual_date` sits
  next to the weight and shows today, so nothing changes for the usual case;
  picking a day before confirming files the reading under that day. The card
  has the same field next to its weight input. A day of its own does not arm
  the confirm button, and the field returns to today after each reading, so a
  forgotten day cannot backdate the next one. Days in the future are refused.
- A backdated reading is stored at 12:00 local time. A day has no time of its
  own, and noon is the one that sits after a morning reading from a scale and
  far enough from midnight to survive a daylight saving shift.

### Changed

- The plausibility jump check and the duplicate check compare a new reading
  against the one before it in time rather than against the newest one. For a
  reading recorded now this is the same measurement as before; for one entered
  for an earlier day it is the difference that reading actually represents,
  instead of the distance the goal has covered since.
- Entering a reading for an earlier day no longer re-arms the overdue
  reminder. The gap in the readings is still there; it was only documented.

## [0.5.2] - 2026-09-16

### Changed

- HACS installs from an archive attached to the release rather than from the
  repository itself. `zip_release` in `hacs.json` points at a `weight_goal.zip`
  that a release workflow builds from the contents of
  `custom_components/weight_goal`, the committed card bundle included, so an
  install arrives with its cards and HACS has an asset to count downloads on.

### Fixed

- The top and bottom label of the vertical axis name the value their line is
  at. With a tight or pinned axis the ends sit wherever the data put them, but
  they were printed with the grid's precision: a plan ending at 73 kg with a
  0.5 kg band showed its lowest line as 73 instead of 72.5, below a second 73,
  so the plan seemed to stop short of its target. The ends now carry the
  decimals they need, up to two.

## [0.5.1] - 2026-09-04

### Changed

- New brand icon: the weight trend curve with its confidence band, drawn as a
  road with a dashed centre line, replaces the badge with the scale. Dark
  variants ship alongside it, so the icon keeps its contrast on a dark theme.
  The SVG source and the script that renders the PNGs live under `assets/`.

## [0.5.0] - 2026-09-02

### Added

- `header: compact` replaces the icon, the end date and the status with one line
  of name and current weight, for a card that is mostly chart.
- `show_record` and `show_restart` switch the two actions, and nothing else
  does. Saving a reading and restarting the goal today have little to do with
  each other: a scale user never types a weight, and a goal nobody restarts
  does not need the button in the way.
- `show_badges` turns the badges on and off on their own. They were part of the
  current weight before, so hiding the big number also dropped the chips
  underneath it; the two are separate sections now.

### Changed

- The derived one of target weight and rate per week is marked as calculated in
  the card, with a line saying where it comes from. It has always been read
  only, but nothing said so, which made a field that refuses to be edited look
  broken rather than deliberate.
- A staged `start_today` expires after thirty seconds rather than two minutes.
  The second press exists to catch a stray tap, and a confirmation still
  standing minutes later is one nobody connects to what they pressed.
- `range: goal` covers the goal period and nothing else. It used to pull the
  chart back to the earliest reading it had loaded, up to a week before the
  start, so the option disagreed with the name it carries in the editor.
  Readings from before the goal are still there under `all` and under a plain
  number of days, which is what those are for.

### Removed

- `show_actions`, which switched both actions at once. With `show_record` and
  `show_restart` doing that individually, a third option on top only raised the
  question of which one wins. A dashboard setting `show_actions: false` has to
  set both of the new ones instead, or the actions come back.
- The separate chart card, `custom:weight-goal-chart-card`. The card does the
  same thing with the other sections switched off, and `header: compact` covers
  the one thing that was only the chart card's: a heading small enough to sit
  over a chart. A dashboard still using the old type has to be changed to
  `custom:weight-goal-card`, or the card will not load at all.

### Fixed

- The weekly rate is shown with two decimals rather than four. When it is
  derived it carried a precision that its own step of 0.01 cannot enter. Only
  the display is rounded: the stored value keeps every decimal, so switching
  the goal mode derives the same target back.
- A debug line about a missed goal end passed four arguments to three
  placeholders, and the wrong constant among them, so it wrote a logging
  traceback instead of the message it meant.
- The hint under the armed restart button was hardcoded English while its
  translation sat unused in both locale files, so a German instance got one
  English paragraph in an otherwise German card.
- The card's read only goal fields pointed `aria-describedby` at an element
  that did not exist, so a screen reader announced nothing where an
  explanation was promised.
- The moving average no longer starts on a partial window when `average` is
  longer than a week. The card loaded a fixed seven days of readings from
  before the goal; it now loads a whole average window, so the line is right
  where the chart begins rather than a few days in.

## [0.4.0] - 2026-09-02

### Added

- The badges under the current weight are configurable. `badges:` takes any of
  the built-in names in any order, `[]` hides them, and an object with an
  `entity` puts any other entity next to the weight. The visual editor offers
  the built-in ones and leaves entity badges in the configuration untouched.

### Changed

- The cards now follow the language set in the Home Assistant profile instead
  of being English with a few translated pieces mixed in. Entity names, units
  and the status value are read from the integration's own translations rather
  than being duplicated in the card, so they stay in step with the more-info
  dialog. The card's own sentences ship in English and German, with English as
  the fallback for any other language.
- The card picker entries are translated as far as the browser language allows;
  the picker is populated before Home Assistant can be asked.

## [0.3.0] - 2026-09-01

### Added

- The chart's vertical axis is configurable. `y_axis.min` and `y_axis.max` pin
  either end, `y_axis.mode: tight` fits the automatic ends to the smallest and
  largest value instead of rounding outwards, `y_axis.include_goal: false` keeps
  the axis on the readings rather than on the plan line, and `y_axis.ticks` sets
  how many grid lines to draw. All of it is in the visual editor too.

### Fixed

- The axis took its range from the goal's start and target weight even when only
  part of the goal was on screen, so a 30 day view was stretched across the whole
  goal range and flattened the readings into a straight line. It now uses the
  part of the plan that is actually visible.
- Series are clipped to the plot area, so a fixed or tight axis no longer lets
  lines run over the labels and out of the card.
- Axis labels get as many decimals as the step needs, and the axis gutter is
  sized from the widest label it will actually print rather than a guess.
- `y_axis` was dropped on its way from the card configuration to the chart, so
  the setting had no effect on either card. Both cards now pass every chart
  option through, and a test checks that they do.

## [0.2.0] - 2026-09-01

### Added

- Two Lovelace cards, `custom:weight-goal-card` and
  `custom:weight-goal-chart-card`, bundled with the integration. The integration
  serves the bundle and adds it to the Lovelace resources itself, so there is
  nothing to download and nothing to register by hand. An entry left over from
  an older version or a manual install is reused rather than duplicated. In YAML
  mode the resource list is left alone and the line to add is logged.
- The cards find every entity of a goal from a single one, so `entity:` is
  usually the whole configuration. Individual entities can still be overridden.
- Chart with the plan line from the start weight to the target weight, the
  tolerance band around it, the readings, an optional moving average and the
  projection to `projected_date`. Line shape, colours, stroke widths and the
  average window are configurable per series.
- The chart reads either the integration's own readings through
  `get_measurements` or the recorder history of the weight sensor, selectable
  per card.
- Visual editors for both cards.
- `sensor.<name>_status` now also carries `goal_mode`, `min_weight`,
  `max_weight` and `trend_window_days`, so a card can tell which of target
  weight and rate per week is editable instead of finding out by being
  rejected.

### Changed

- The integration now depends on `frontend`, `http` and `lovelace`, which it
  uses to serve and register the cards.

## [0.1.0] - 2026-09-01

First release.

### Added

- Config flow with one entry per person, one device per entry.
- Weight source from any numeric entity, or manual entry through a number
  entity and the `record_weight` action.
- Goal defined either by target weight or by change per week; the other value
  is calculated and read only.
- Sensors for weight, planned weight, deviation, trend, weight progress, time
  progress, remaining, projected date, status and last measurement.
- Status with direction awareness for losing, maintaining and gaining goals,
  and a hysteresis band so the status does not flap.
- Events on the event bus and matching optional actions in the options flow.
- Runtime state in storage; timers are caught up after downtime with a
  documented grace period.
- `import_history` action to fill the internal history from weights the
  recorder already holds, so the trend and the projection work straight away.
  With `write_statistics` it also backfills the long term statistics of the
  weight sensor, so past weights appear in history graphs.
- Manual weight entry is a two step action: the number entity holds a draft and
  a confirm button records it, so a mistyped value never becomes a measurement.
- Moving the goal start to today takes two presses as well, with a preview of
  the change and a two minute expiry.
- `delete_measurement` action to remove a single reading by timestamp.
- Manual weight entry is off by default when a weight source is configured, and
  can be switched back on in the options.
- English and German translations.

[0.11.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.11.0
[0.10.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.10.0
[0.9.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.9.0
[0.8.1]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.8.1
[0.8.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.8.0
[0.7.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.7.0
[0.6.1]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.6.1
[0.6.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.6.0
[0.5.2]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.5.2
[0.5.1]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.5.1
[0.5.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.5.0
[0.4.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.4.0
[0.3.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.3.0
[0.2.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.2.0
[0.1.0]: https://github.com/julezdean/ha-weight-goal/releases/tag/v0.1.0
