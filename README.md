# Road to Weight Goal

A Home Assistant integration that tracks your weight against a planned
trajectory: from a start weight to a target weight over a date range, for
losing, maintaining or gaining.

It reads whatever numeric entity you point it at, from any scale integration
you already use, or it takes the weights you type in yourself. Out of that it
builds the plan: where you should be today, how far off you are, which way the
last few days are trending, and when you arrive at that rate. A status sums it
up — `ahead`, `on_track`, `behind` — with a tolerance band wide enough that it
does not flip on every fluctuation.

Every change lands on the event bus, so your own automations decide what gets
notified, spoken or displayed. For the dashboard a card ships with the
integration, from the whole goal down to the chart on its own. Nothing is
polled, and nothing leaves your instance.

![Four configurations of the same card in a row, on a dark theme. First the whole card: name, end date and status, the current weight and how far it is from plan, the four goal numbers as badges, the chart with the plan line and the tolerance band, and the weight and time progress bars. Then a wide chart in custom colours, showing the moving average over the raw line. Then the card without its chart, showing the day and weight fields and the save button. Last a tight axis over the last thirty days, where the individual readings are visible as dots.](https://raw.githubusercontent.com/julezdean/ha-weight-goal/main/docs/card.png)

## Features

- One entry per person. Add as many as you need.
- A list of goals per person, past, running and planned, with exactly one
  active at a time. Finished goals keep their outcome, and the chart draws
  them next to the active one.
- Works with a smart scale entity or with weights entered by hand, or both.
- Losing, maintaining and gaining goals. The status knows which way is good.
- A goal is defined by two of target weight, change per week and end date. The
  third is calculated and read only, so they can never drift apart.
- The change per week in kilograms or in percent of the weight, as one value
  or as a range such as 0.5 to 1 % a week. Everything between the two ends is
  on plan.
- Status with a tolerance band: `ahead`, `on_track`, `behind`,
  `reached`, `ended`, `upcoming`, `no_goal`.
- Events on the event bus, plus optional actions you can configure in the UI.
- Nothing is polled. The integration reacts to your weight source and to a
  small number of scheduled points in time.
- One Lovelace card ships with the integration, from the whole goal down to the
  chart on its own. No resource to add, no separate HACS entry.
- Timers survive a restart. What fell into a short outage is caught up.

## Installation

### HACS

[![Open your Home Assistant instance and open this repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=julezdean&repository=ha-weight-goal&category=integration)

The button opens the repository in your own HACS, adding it as a custom
repository if it is not known there yet. Download it and restart Home
Assistant. By hand it is the same thing:

1. In HACS, open the three dot menu and choose **Custom repositories**.
2. Add `https://github.com/julezdean/ha-weight-goal` with the category
   **Integration**.
3. Install **Road to Weight Goal** and restart Home Assistant.

### Manually

Copy `custom_components/weight_goal` into your `config/custom_components`
directory and restart Home Assistant.

## Setup

**Settings → Devices & Services → Add Integration → Road to Weight Goal.**

| Field | Meaning |
| --- | --- |
| Name | Used for the device and in the entity IDs, for example `sensor.alex_status`. |
| Weight source | Any entity whose state is a weight in kilograms. Leave empty to enter weights by hand. |

Goals are added afterwards, see [Goals](#goals). Everything else lives under **Configure** on the entry:

| Option | Default | Meaning |
| --- | --- | --- |
| Lowest / highest plausible weight | 20 / 300 kg | Values outside this range are ignored and logged. |
| Trend window | 7 days | **0 switches the trend sensor off.** The projection keeps working. |
| Allow manual entry | off with a source | Lets the manual weight entity record measurements. Always on when there is no weight source. |
| Largest accepted change | 0 kg | Reject measurements that jump further than this from the previous one. **0 accepts everything**, which is the default on purpose: most large jumps are real. |
| Extra recalculation | 0 min | Recalculate every N minutes on top of midnight and every measurement. See [How often the sensors update](#how-often-the-sensors-update). |
| Actions | empty | Optional scripts, see [Events and actions](#events-and-actions). |

## Goals

A person has a list of goals. There are three ways to add one, all asking for
the same fields and refusing the same mistakes:

- **Add goal** on the entry, under **Settings → Devices & Services → Road to
  Weight Goal**. Only administrators get there.
- **New goal** in the goal list of the card, for everyone who sees the
  dashboard.
- The action `weight_goal.create_goal`, for automations and scripts.

The three dot menu next to a goal on the integration page changes or deletes
it.

| Field | Meaning |
| --- | --- |
| Name | Shown in the goal list and in `select.<name>_active_goal`, so it has to differ from the other goals of the person. `none` is taken. |
| Define the goal by | Target weight and end date, change per week and end date, or target weight and change per week (an open end). The two you pick are the values you set; the third is calculated. Each goal has its own. |
| Make it the active goal | On by default. Switch it off to record a goal from the past, or one you plan for later. |
| Start | A day from the list of readings, latest first, which sets start date and start weight together: the first reading of that day, at its full precision. **Other start…** asks for both instead, for a goal planned ahead, one without readings yet or a start that is no reading; it suggests today and the latest weight. Without any readings only the two fields are asked. The goal editor in the card offers the same list for the active goal; the action takes `start_date` and `start_weight`. |
| Target weight, end date | Whichever the goal is defined by. The end day counts towards the goal in full. |
| Unit of the change | Kilograms or percent of the weight per week. Not asked when the goal is defined by target weight and end date; that change is always in kilograms. |
| Change per week, range up to | The change per week, and optionally the other end of a range. Negative loses, positive gains. Leave **Range up to** empty for a single value. For an open end only the size counts: the target weight says which way it goes, so 0.5 to 1 is fine for losing. |
| On track tolerance | How far you may deviate from the plan before the status changes, 0.5 kg unless the active goal has another. A goal that ends at most this far from its target counts as reached. |
| Remind after | Days without a measurement before the reminder fires, 3 unless the active goal has another. **0 switches it off**, together with its event and action. Without an active goal there is no reminder. |

Goals may overlap and leave gaps between them. **Exactly one goal is active, or
none.** Every sensor, the status, the events and the goal entities follow the
active goal; the others are history or plans. Pick it with
`select.<name>_active_goal`, from a dashboard, an automation or the card.

Changing the values of a goal corrects it; it does not start a new one. A new
goal is always one you add. That keeps a correction from leaving a goal behind
that was never meant, and it keeps the plan of a finished goal the way it was.

Once its last day is over, a goal gets an outcome: the last weight recorded
inside its period, and whether that reached the target. Within the goal's own
on track tolerance of the target counts as reached, and so does beyond it,
except for a maintain goal. Changing the tolerance of one goal never changes
the outcome of another. The outcome is remembered, so it survives the readings
it came from leaving the two year history.

While a goal runs, the status turns `reached` only once the target itself is
reached. Inside the tolerance before that it is `on_track`. A goal defined by
its change per week is the exception: it is about the change, not a weight, so
it never turns `reached` while it runs and is judged on its last day only.
Arriving early is `ahead`. If it came out reached, `weight_goal_goal_reached`
fires right before `weight_goal_goal_ended`.

### Change per week: percent and ranges

**Percent** is a share of the weight the plan has reached that week, so the
plan line curves slightly: 1 % a week from 90 kg is 0.9 kg in the first week
and 0.83 kg in the ninth. It is computed from the start weight, not from your
readings, so the line stays where it is when a reading jumps. Switching the
unit of a running goal converts the change at the start weight.

**A range** draws two plan lines from the start weight, a slow one and a fast
one, and everything between them is on plan. The tolerance widens that funnel
on both sides. The status is `behind` beyond the slow line, `ahead` beyond the
fast one, and `on_track` in between. A slow end of 0 means holding or changing
up to the fast end.

A range moves the calculated value with it:

- Defined by change and end date, the target becomes a range.
  `number.<name>_target_weight` is where the slow end arrives, and its
  `target_weight_fast` attribute where the fast end does.
- Defined by target and change (open end), the end date becomes a range.
  `date.<name>_end_date` is when the slow end arrives, the latest, and its
  `end_date_fast` attribute when the fast one does. Each line stops at the
  target.

With a range, `target_weight_today` is the slow line, with the fast one as its
`target_weight_today_fast` attribute. `deviation` is the distance to the
nearer line and 0 inside the funnel. Progress, remaining and the projection
aim at the target, which with a range is the slow end; with a slow end of 0
that is the start weight, so `weight_progress` stays unknown.

Updating from 0.10 or earlier turns the one goal there was into the first goal
of the list, named after its period, and makes it active. The on track
tolerance and the remind after days move from **Configure** into that goal,
with the values they had. Nothing else changes: the entity IDs, the values and
the status stay the same. Rename it with **Change goal**, and add your earlier
goals as inactive ones if you want them in the chart.

## Entities

Entity IDs are always built from the English key, whatever language your
instance runs in. Display names are translated.

| Entity | Type | Notes |
| --- | --- | --- |
| `select.<name>_active_goal` | Select | The active goal, by name, or `none`. Carries the whole goal list as the `goals` attribute, with values and outcome, for cards and templates. The attribute is not written to the recorder. |
| `number.<name>_start_weight` | Number | Weight the active goal starts from. |
| `number.<name>_target_weight` | Number | Read only when the goal is defined by change and end date. With a range, `target_weight_fast` is where the fast end arrives. |
| `select.<name>_rate_unit` | Select | `kg` or `percent`, the unit the active goal plans its change in. Changing it converts the change at the start weight. A goal defined by target weight and end date only knows `kg`. |
| `number.<name>_rate_per_week` | Number | Change per week in kg; the slow end of a range. Read only when the goal is defined by target weight and end date. |
| `number.<name>_rate_per_week_fast` | Number | The fast end of a range in kg. Setting it opens a range; the same value as the slow end closes it. Unavailable when the goal is defined by target weight and end date. |
| `number.<name>_rate_percent_per_week` | Number | Change per week in percent of the weight; the slow end of a range. |
| `number.<name>_rate_percent_per_week_fast` | Number | The fast end of a range in percent. |
| `number.<name>_tolerance` | Number | On track tolerance of the active goal. |
| `number.<name>_overdue_days` | Number | Remind after, in days, of the active goal. 0 switches the reminder off. |
| `number.<name>_manual_weight` | Number | Holds a weight until you confirm it. Nothing is recorded by typing alone. Unavailable while a weight source is configured, unless you switch manual entry back on. |
| `date.<name>_manual_date` | Date | The day that weight is recorded for. Shows today until you pick another one, and goes back to today after each reading. Days in the future are refused. |
| `date.<name>_start_date` | Date | First day of the goal. |
| `date.<name>_end_date` | Date | Last day of the goal. It counts towards the goal in full. Read only for an open end, where `end_date_fast` is when the fast end of a range arrives. |
| `button.<name>_record_weight` | Button | Records the weight held above. Unavailable while there is nothing to confirm. |
| `sensor.<name>_weight` | Sensor | The current weight. This is the entity with the history. |
| `sensor.<name>_target_weight_today` | Sensor | Where the plan says you should be; the slow line of a range, with the fast one as `target_weight_today_fast`. |
| `sensor.<name>_deviation` | Sensor | Weight minus plan, measured to the nearer line of a range and 0 between them. Read the sign together with `direction`. |
| `sensor.<name>_trend` | Sensor | Change across the trend window. Unavailable when the window is 0. |
| `sensor.<name>_trend_percent` | Sensor | The same window as a change per week in percent of the weight, to compare with a goal in percent. Unavailable when the window is 0. |
| `sensor.<name>_weight_progress` | Sensor | Percent of the planned weight change achieved. Clamped to 0-100, so overshooting reads as 100. Unknown for a maintain goal and before the goal begins. |
| `sensor.<name>_time_progress` | Sensor | Percent of the goal period elapsed. |
| `sensor.<name>_remaining` | Sensor | Kilograms still to go, never negative. |
| `sensor.<name>_projected_date` | Sensor | When you reach the target at the current pace. |
| `sensor.<name>_status` | Sensor | Enum, see below. Carries `active_goal`, `direction`, `tolerance`, `goal_mode`, `rate_unit`, `rate`, `rate_fast`, `has_range`, `min_weight`, `max_weight` and `trend_window_days` as attributes, so a card needs this one entity and nothing else to render correctly. |
| `sensor.<name>_last_measurement` | Sensor | Timestamp of the latest measurement. |

The goal numbers and the goal dates are unavailable while no goal is active,
and the change entities of the unit the goal does not use are unavailable too.

### Status

| Value | Meaning |
| --- | --- |
| `no_goal` | No goal is active. |
| `upcoming` | The active goal begins on a later day. Until then there is no plan, so no deviation either. |
| `on_track` | Inside the tolerance band, or inside the funnel of a range widened by it. |
| `ahead` | Beyond the plan in the direction of the goal. With a range: faster than its fast end, which the card shows as a hint rather than as good news. |
| `behind` | Beyond the plan against the direction of the goal. |
| `reached` | The target has been hit. Can be lost again. |
| `ended` | The end date has passed. |

A maintain goal has no `ahead`: any drift beyond the tolerance in either
direction reports `behind`.

The status follows the latest reading: inside the tolerance band is
`on_track`, outside it is `ahead` or `behind`. A weight sitting on the edge of
the band can therefore change the status with every measurement; widen the
tolerance of the goal if that is too restless.

## Services

In the action editor every service asks for one thing first, the person, and
offers the devices of the integration. Every entity of a person leads to the
same goal, so there is nothing to choose between them. In YAML the person can
also be named the way the examples below do, by any of its entities, or by the
area, floor or label it carries; automations written that way keep working.

| Service | Purpose |
| --- | --- |
| `weight_goal.record_weight` | Record a weight, optionally with a timestamp. |
| `weight_goal.set_goal` | Change several values of the active goal in one atomic write. |
| `weight_goal.create_goal` | Add a goal to the list, see below. |
| `weight_goal.reset_goal` | Leave no goal active. The goal stays in the list, and recorded weights are kept. |
| `weight_goal.ignore_last_measurement` | Drop the latest measurement from trend, projection and status. |
| `weight_goal.delete_measurement` | Remove one measurement by timestamp. |
| `weight_goal.get_measurements` | Return the recorded measurements as a response. |
| `weight_goal.import_history` | Fill the internal history from weights Home Assistant already recorded. |

### Entering a weight by hand

Entering a weight takes two steps on purpose. Type the value into
`number.<name>_manual_weight`, then press `button.<name>_record_weight`. Until
you press it nothing reaches the history, so a value typed into the wrong field
costs you nothing. The button stays unavailable while there is nothing waiting.

Automations do not need the two steps; `record_weight` writes directly.

#### Catching up on an older reading

`date.<name>_manual_date` says which day the weight belongs to. It shows today,
so the normal case needs nothing, and picking an earlier day before confirming
files the reading under that day instead. A day of its own does not arm the
confirm button, and after a reading is recorded the field returns to today, so
the next one is not backdated by a field nobody cleared.

A day has no time of its own, so a backdated reading is stored at 12:00 local
time. That is late enough to sit after a morning reading from a scale — a value
you type in afterwards is the one that day ends on — and far enough from
midnight to survive every daylight saving shift on the day it belongs to. A
reading for today keeps the current time instead.

The plausibility and jump checks look at the reading before the new one in
time, not at the newest one overall, so catching up on a weight from months ago
is not rejected for being far from where you are now.

Only the internal history is written retroactively. The recorder cannot be
written in the past, so a backdated reading shows up in the card (which reads
the measurements) but not in the history of `sensor.<name>_weight`. Use
`weight_goal.import_history` with `write_statistics` if the long term
statistics matter to you.

### Reading the two progress sensors

`weight_progress` says how much of the planned weight change is done.
`time_progress` says how much of the period is gone. Neither says whether you
are on schedule; read them together:

| | Meaning |
| --- | --- |
| weight above time | Ahead of the plan |
| roughly equal | On the plan |
| weight below time | Behind the plan |

That is the same statement `deviation` makes in kilograms and `status` makes as
a word. Use whichever suits the card you are building.

### Adding a goal from an automation

```yaml
action: weight_goal.create_goal
target:
  entity_id: sensor.alex_status
data:
  name: Summer
  target_weight: 75
  end_date: "2027-06-30"
```

A range in percent, with an open end:

```yaml
action: weight_goal.create_goal
target:
  entity_id: sensor.alex_status
data:
  name: Cut
  goal_mode: open_end
  target_weight: 72
  rate_percent_per_week: -0.5
  rate_percent_per_week_fast: -1
```

Start date and start weight default to today and the latest weight, the goal
is defined by its target weight and end date unless `goal_mode` says
otherwise (`rate` or `open_end`), and the new goal becomes active unless
`activate: false`. Of `target_weight`, the change and `end_date` only the two
the goal mode names are used. The change is `rate_per_week` in kg or
`rate_percent_per_week` in percent, each with an optional `_fast` field for the
other end of a range; kilograms and percent in one call are refused. The
response holds the id of the new goal.

The action refuses what the dialog refuses: a name another goal of the person
already has, the name `none`, an end date that is not after the start date, a
missing goal value, a range whose ends lie on both sides of zero, an open end
whose change is 0, whose target is its start weight or that takes longer than
ten years, and a missing start weight before the first reading. An open end
takes the change without its sign, like the dialog.

### Removing a wrong measurement

If it was the last one, `ignore_last_measurement` is enough. Otherwise look the
timestamp up with `get_measurements` and pass it:

```yaml
action: weight_goal.delete_measurement
target:
  entity_id: sensor.alex_status
data:
  timestamp: "2026-09-01T07:42:00+02:00"
  tolerance_minutes: 5
```

The closest measurement within the tolerance is removed, so the timestamp does
not have to be exact to the second. If nothing matches, the action fails rather
than deleting the wrong point.

### Importing past weights

Right after setup the trend and the projection have nothing to work with, so
they stay unavailable for the first days. `import_history` fills the internal
history from what Home Assistant already recorded for your weight source:

```yaml
action: weight_goal.import_history
target:
  entity_id: sensor.alex_status
data:
  days: 365
```

Two sources are read and merged. Recorded states carry every individual
weigh-in but only go back as far as your recorder keeps them, ten days by
default. Long term statistics reach back much further but contribute one
averaged value per day, stored with the source `statistics` so the card can
tell it apart from a weigh-in.

A daily average is only added for a day without a reading from the scale, an
import or an automation; a weight entered by hand leaves room for one. A daily
average equal to the value before it is skipped too, because that is a day the
scale stood still. Recorded states are full of the scale repeating itself after
a reconnect, and those repeats are skipped as well. Today never gets a daily
average, its statistics are not complete yet. The response reports what was
skipped in `dropped`.

The internal history keeps two years, so `days` goes up to 730; anything older
would be dropped again as soon as it arrived.

Running it twice changes nothing: existing measurements win. Weights you
entered by hand are never overwritten, not even with `replace: true`. Values
outside the plausible range are skipped. The largest accepted change is
deliberately not applied here, because a gap in recorded history legitimately
produces a large step.

Pass `source_entity` to read from a different entity than the configured one,
for example an old sensor you have since replaced.

#### Making the past visible in graphs

By default the import only fills the internal history, which is what the trend,
the projection and the status use. `sensor.<name>_weight` still starts its own
graph on the day you set the integration up.

Add `write_statistics: true` to also backfill the long term statistics of that
sensor:

```yaml
action: weight_goal.import_history
target:
  entity_id: sensor.alex_status
data:
  days: 365
  write_statistics: true
```

Long term statistics are what every history graph reads for anything older than
the recorder's short term retention, so after this your whole past shows up
under the integration's own sensor. Individual weigh-ins are grouped into
hourly buckets with a mean, a minimum and a maximum; at one weigh-in a day that
is the same value, just stored differently.

This writes into the recorder database, which is why it is off by default. If
something goes wrong, remove the series under **Developer tools → Statistics**
and run the import again.

## Cards

A Lovelace card ships with the integration. There is nothing to download and
nothing to add by hand: the integration serves the bundle and registers it as a
Lovelace resource itself, the same way HACS registers a card. After a restart it
appears in the card picker under **Weight goal**, and the resource is visible
under **Settings → Dashboards → Resources**.

If Lovelace runs in YAML mode the integration does not touch your resource list.
It logs the line to add instead:

```yaml
lovelace:
  resources:
    - url: /weight_goal/frontend/weight-goal-card.js
      type: module
```

### The card

```yaml
type: custom:weight-goal-card
entity: sensor.alex_status
```

One entity is all it needs. From it the card finds the device and every other
entity of the same goal, so the numbers, the dates, the buttons and the chart
all work without listing anything. The visual editor asks for the person and
writes its status sensor here.

It shows the current weight and how far it is from the plan, the chart, the two
progress bars next to each other, the actions that are currently available, and
a collapsible section for the goal itself.

### The chart on its own

For a dashboard that shows the numbers elsewhere, switch the other sections off.
`header: compact` replaces the icon, dates and status with a single line of name
and current weight, small enough to sit over a card that is mostly chart:

```yaml
type: custom:weight-goal-card
entity: sensor.alex_status
header: compact
show_hero: false
show_badges: false
show_progress: false
show_record: false
show_goal_editor: false
show_goals: false
range: 90
average: 7
```

Two cards for the same goal on one dashboard share their data, so this costs one
request rather than two.

### What the chart draws

| Layer | Where it comes from |
| --- | --- |
| Other goals | The plan of every goal that is not active, as a thin line over its own period with its name at the end. No band: goals may overlap, and stacked bands would be unreadable. Off with `show.goals: false`. |
| Plan line | Computed from the values of the active goal, over its period and nothing else. With a range two lines, the slow and the fast end, each with a dot where it arrives. A change in percent curves slightly and is sampled finely enough to look smooth; kilograms are straight and drawn exactly. |
| Tolerance band | The plan ± the on track tolerance, or the funnel between the two lines of a range widened by it. While a reading is inside the band the status is `on_track`, so the band is the status made visible. |
| Readings | The measurement history, see **Where the readings come from** below. |
| Moving average | A trailing average over the raw readings. Off with `average: 0`. |
| Projection | Dashed, from the last reading to `sensor.<name>_projected_date`. Absent when that sensor is unknown. |

Readings outside the band are drawn hollow rather than filled, so the
distinction does not depend on colour alone. Readings before or after the
active goal have no plan to be outside of, and the tooltip compares them with
nothing.

### Where the readings come from

| `source` | What you get |
| --- | --- |
| `measurements` (default) | `weight_goal.get_measurements`, so exactly the readings the status, the trend and the projection are based on. Readings you deleted or ignored are gone. Reaches back two years. |
| `history` | The recorder history of `sensor.<name>_weight`. Reaches back as far as your recorder keeps data and is not capped, but still contains readings you deleted, because the recorder keeps its own copy. Older ranges are aggregated, see [Known limitations](#known-limitations). |

### Time range

`range` sets what the x axis covers. Besides `goal`, a number of days and
`all`, it takes the two ends of the window, which the visual editor offers as
**Custom** with a field each for **From** and **Until**:

```yaml
range:
  from: -30d
  to: +10d
```

Each end is an anchor with an optional offset:

| Anchor | Meaning |
| --- | --- |
| `now` | The moment the card draws. Also what an end without anchor counts from, so `-30d` is thirty days ago. |
| `start` | The first day of the active goal. |
| `end` | The end of the active goal, after its last day. |
| `2026-01-01` | Midnight at the start of that day. |

The offset is a sign, a whole number and a unit: `d` days, `w` weeks, `M`
months, `y` years. `m` is a month as well; a weight chart has no minutes.
Months count on the calendar, so a month after 31 January is 28 February.
`start-7d` to `end+1w` shows the goal with a week either side; `-8w` to `end`
shows the last two months and what is left of the goal. Leaving out `to` means
`now`.

Right of today there are no readings, only the plan, the band and the
projection, which is what an end in the future is for. The readings are
loaded from `from` on, plus the days the moving average needs before it.

Without an active goal, `start` and `end` are read as `now`, and a line below
the chart says so. A range the card cannot read, or one whose `from` is not
before its `to`, shows the default view with a line naming the problem; the
visual editor already marks an end it cannot read, and the order where it does
not depend on the goal.

### Options

Both cards take all of these. The card also accepts them nested under `chart:`,
which wins over the flat form.

| Option | Default | Meaning |
| --- | --- | --- |
| `entity` | – | Any entity of the goal. Required unless you set `device_id` or `entities`. A tap without `tap_action` opens it. |
| `device_id` | – | Alternative anchor, for generated dashboards. Without `entity` a tap opens the status sensor. The visual editor replaces it with the status sensor of the device. |
| `entities` | – | Override individual entities by key, for example `entities: {weight: sensor.something_else}`. Only needed if discovery gets something wrong. |
| `name` | device name | Header text. |
| `icon` | `mdi:scale-bathroom` | Header icon. |
| `source` | `measurements` | See above. |
| `range` | `goal` | `goal` for the period of the active goal, a number of days, `all` for every reading there is, or your own ends as `{from, to}`, see **Time range** above. |
| `average` | `7` | Days for the moving average. `0` turns it off. |
| `line` | `smooth` | `smooth`, `linear` or `step`. |
| `height` | `190` / `220` | Chart height in pixels. |
| `y_axis.min` / `y_axis.max` | – | Pin one or both ends of the vertical axis. Leave out for automatic. Readings outside are clipped, not squeezed in. |
| `y_axis.mode` | `nice` | `nice` rounds the automatic ends outwards to readable numbers. `tight` uses the smallest and largest value exactly, which is worth it when the movement is small compared to the goal range. The two ends are labelled with their exact value, so they may carry more decimals than the lines between them. |
| `y_axis.include_goal` | `true` | Whether the plan line and the band may widen the axis. `false` fits the axis to the readings and clips the plan. |
| `y_axis.ticks` | `4` | Roughly how many grid lines to draw. |
| `show.band`, `show.plan`, `show.goals`, `show.average`, `show.projection`, `show.points`, `show.today`, `show.grid`, `show.axis` | all `true` | Individual layers. |
| `styles.<series>.color` | see below | Any CSS colour or `var(--…)`. On `weight`, `auto` follows the status. |
| `styles.<series>.width` | varies | Stroke width in pixels. |
| `styles.<series>.dash` | varies | SVG dash pattern, for example `"6 4"`. |
| `styles.<series>.opacity` | `1` | For `band` this is the fill opacity. |
| `styles.weight.point_size` | `3` | Radius of the reading dots. `0` hides them. |

Series names are `weight`, `average`, `plan`, `band`, `projection` and `goals`.

Only for the card:

| Option | Default | Meaning |
| --- | --- | --- |
| `show_header`, `show_hero`, `show_badges`, `show_chart`, `show_progress`, `show_goal_editor`, `show_goals` | `true` | Individual sections. `show_goals` is the goal list, with the outcome of each finished goal, a button to activate it and **New goal**; changing and deleting goals stays on the integration page, which the list links to. |
| `show_record` | `true` | The weight field and its save button. Off is no action row at all. Without manual entry there is no row to switch, and the visual editor leaves the option out. |
| `show_record_date` | `true` | The day field next to the weight. With `false` every reading the card saves is today's, whatever `date.<name>_manual_date` holds — a day nobody can see would move readings without saying so. Moot when `show_record` is off, and the visual editor then leaves it out. |
| `header` | `full` | `full` is the icon, the end date and the status. `compact` is one line of name and current weight. |
| `badges` | `[last_measurement, trend, remaining, projected_date]` | The chips below the weight, in the order given. `[]` hides them all, as does `show_badges: false`. |
| `tap_action`, `hold_action`, `double_tap_action` | – | Home Assistant's [card actions](https://www.home-assistant.io/dashboards/actions/), `confirmation` included. See [Card actions](#card-actions). |

### Card actions

Without any of the three, the card behaves as it always has: the weight opens
the more-info dialog of the weight sensor, the status that of the status
sensor, and each badge that of its entity.

Set any one of them and it covers the whole card instead. The weight, the
status and the badges stop opening their own dialogs, so one tap is one action.
The card shows a pointer, can be reached with Tab and tapped with Enter or
Space. What stays interactive in its own right keeps its clicks and never
triggers the card: the weight field and its save button, the goal settings,
the goal list with **New goal**, and the chart, which answers a touch with its
tooltip.

The card hands the action to Home Assistant rather than carrying it out
itself, the same way the built-in cards do, so every action type works:
`more-info`, `navigate`, `url`, `perform-action`, `assist`, `none`, and
`fire-dom-event` for browser_mod. A tap with no `tap_action` next to a set
`hold_action` opens more-info of `entity`. A press of half a second is a hold
only when `hold_action` is set, and a tap waits a quarter second for a second
one only when `double_tap_action` is set; otherwise both are plain taps. A
swipe that starts on the card still scrolls the page.

The visual editor has the three under **Interactions**.

### Badges

Built-in badge names, each showing the entity of the same name:
`last_measurement`, `projected_date`, `trend`, `trend_percent`, `deviation`,
`remaining`, `target_weight_today`, `weight_progress`, `time_progress`,
`start_weight`, `target_weight`, `rate_per_week`, `start_date`, `end_date`.
Plus `source`, which shows where the current reading came from.
`rate_per_week` shows the change in the unit the goal uses, and both ends of a
range.

A badge whose entity is missing or has no value is left out rather than shown
empty, so a list may name badges that only some goals have.

Any other entity works too:

```yaml
type: custom:weight-goal-card
entity: sensor.alex_status
badges:
  - last_measurement
  - trend
  - entity: sensor.alex_body_fat
    icon: mdi:percent
    name: Body fat
```

The visual editor offers the built-in names. Entity badges are YAML only, and
editing anything else in the visual editor keeps them.

### Language

The cards follow the language in your Home Assistant profile. Entity names,
units and the status value come from the integration's own translations, so
they match what the more-info dialog shows and cannot drift apart from it.
Sentences that belong to the cards themselves are translated in
`card/src/localize/`; English and German are complete. To add a language, copy
`de.ts`, translate the values and register it in `index.ts` — TypeScript will
tell you if you miss a key.

One exception: the card picker entry is registered when the bundle loads,
before Home Assistant tells it anything, so it follows the browser's language.

### Examples

Everything, with a two week average and a longer chart:

```yaml
type: custom:weight-goal-card
entity: sensor.alex_status
average: 14
chart:
  height: 260
  line: linear
```

Just the numbers, no chart:

```yaml
type: custom:weight-goal-card
entity: sensor.alex_status
show_chart: false
show_goal_editor: false
show_goals: false
```

A wide chart in your own colours, without the raw readings:

```yaml
type: custom:weight-goal-card
entity: sensor.alex_status
range: 180
average: 7
height: 300
show:
  points: false
styles:
  average:
    color: "#ff7043"
    width: 3
  plan:
    color: var(--secondary-text-color)
    dash: "2 5"
  band:
    color: "#ff7043"
    opacity: 0.08
```

A tight axis, for when the readings move a kilogram inside a ten kilogram goal:

```yaml
type: custom:weight-goal-card
entity: sensor.alex_status
range: 30
y_axis:
  mode: tight
  include_goal: false
```

A fixed axis, so the chart does not rescale under you every time a reading
lands:

```yaml
type: custom:weight-goal-card
entity: sensor.alex_status
y_axis:
  min: 72
  max: 86
  ticks: 7
```

Only the chips you care about, and one from another integration:

```yaml
type: custom:weight-goal-card
entity: sensor.alex_status
badges:
  - trend
  - source
  - entity: sensor.alex_muscle_mass
    icon: mdi:arm-flex
```

Compact on the dashboard, the whole card in a [browser_mod](https://github.com/thomasloven/hass-browser_mod)
popup on tap. No button-card around it, so the popup's card is a plain copy
with the chart switched back on:

```yaml
type: custom:weight-goal-card
entity: sensor.alex_status
header: compact
show_chart: false
show_record: false
show_goal_editor: false
show_goals: false
tap_action:
  action: fire-dom-event
  browser_mod:
    service: browser_mod.popup
    data:
      title: Weight
      size: wide
      content:
        type: custom:weight-goal-card
        entity: sensor.alex_status
        show_chart: true
hold_action:
  action: more-info
```

Two people side by side:

```yaml
type: grid
columns: 2
cards:
  - type: custom:weight-goal-card
    entity: sensor.alex_status
  - type: custom:weight-goal-card
    entity: sensor.robin_status
```

### Card troubleshooting

**"No Road to Weight Goal entities found."** The entity in `entity` does not
belong to a goal, or the goal's entities are all hidden. Point it at
`sensor.<name>_status`.

**"Custom element doesn't exist: weight-goal-card."** The bundle never reached
the browser. Open `/weight_goal/frontend/weight-goal-card.js` on your instance:

- *JavaScript comes back* — the file is served, so the resource entry is the
  problem. Look under **Settings → Dashboards → Resources**: there should be
  exactly one entry for it, ending in `?v=<version>`. If it is missing, search
  the log for `weight_goal` — the registration logs either the URL it wrote or
  the reason it could not. If there are two entries, delete one; loading the
  bundle twice makes the second registration of the elements fail. Then reload
  the page with the cache cleared.
- *404* — the file is not being served. Check that
  `config/custom_components/weight_goal/www/weight-goal-card.js` exists and that
  Home Assistant was restarted rather than just reloaded. If the bundle is
  missing there is a warning in the log naming the path it looked at.

**The chart is empty but there is a weight.** With `source: measurements` this
means the internal history is empty, which happens on a fresh install. Run
`weight_goal.import_history` to fill it.

**The plan line is missing.** The goal is incomplete. Open the goal section and
pick the start, then set the target weight and the end date.

**The target weight cannot be edited in the card.** The goal is defined by
change per week, so the target is derived. Edit the rate instead, or switch the
mode with **Change goal** on the integration page.

## Events and actions

Every event is fired on the event bus and can additionally run a script you
configure under **Configure → Actions**. Both, not one or the other.

| Event | Data |
| --- | --- |
| `weight_goal_measurement_recorded` | `weight`, `timestamp`, `source` |
| `weight_goal_status_changed` | `from_status`, `to_status` |
| `weight_goal_goal_reached` | `weight`, `target_weight` |
| `weight_goal_goal_ended` | `weight`, `target_weight`, `reached` |
| `weight_goal_measurement_overdue` | `last_measurement`, `days` |

Every event also carries `entry_id`, `name` and `goal`, the name of the active
goal.

### Example: speak the result when the goal ends

```yaml
automation:
  - alias: Weight goal finished
    triggers:
      - trigger: event
        event_type: weight_goal_goal_ended
    actions:
      - action: tts.speak
        target:
          entity_id: tts.piper
        data:
          media_player_entity_id: media_player.kitchen
          message: >-
            {{ trigger.event.data.name }} finished at
            {{ trigger.event.data.weight }} kilograms.
```

### Example: record a weight from another integration

```yaml
automation:
  - alias: Forward the scale to the goal
    triggers:
      - trigger: state
        entity_id: sensor.my_scale_weight
    conditions:
      - condition: template
        value_template: "{{ trigger.to_state.state not in ['unknown', 'unavailable'] }}"
    actions:
      - action: weight_goal.record_weight
        target:
          entity_id: sensor.alex_status
        data:
          weight: "{{ trigger.to_state.state | float }}"
```

You normally do not need this: point the **Weight source** option at the sensor
instead.

## Known limitations

- **History depth follows your recorder.** Individual weigh-ins live in
  recorded states, which the recorder keeps for ten days by default. Beyond
  that only long term statistics remain, which are aggregated: a ninety day
  chart shows a smoothed curve rather than single measurements. Raise
  `purge_keep_days` if you want individual points further back.
- **Individual past weigh-ins cannot be restored.** The recorder's states table
  cannot be written retroactively. `import_history` with `write_statistics`
  backfills long term statistics, which is what graphs read for older ranges,
  but the short term view still starts on the day you set the integration up.
- **The internal history keeps two years.** Older readings are dropped from
  it, and with them from the trend, the projection and the default chart
  source. The recorder and the long term statistics are not affected.
- **A sensor reading the same weight twice counts once.** A weight sensor that
  keeps its value does not report again, so the same number twice in a row can
  only be the sensor coming back from unavailable or Home Assistant restarting.
  The integration ignores that echo. The exception is a scale that really goes
  unavailable between two weigh-ins and shows exactly the same weight both
  times: the second weigh-in is not recorded either. Record it by hand if the
  overdue reminder matters to you.
- **Deleting a measurement does not clear the graph.** `delete_measurement` and
  `ignore_last_measurement` remove a reading from the trend, the projection and
  the status. The recorder keeps its own copy, so the point stays in the short
  term history graph.
- **`projected_date` is a straight line through the last two weeks.** It is not
  a forecast, and it is unavailable when the recent trend runs against the goal.
- **Weights are kilograms.** The integration computes in kilograms, the source
  entity and the actions expect them, and the card shows them. Home Assistant
  does not switch them to pounds on an imperial instance. Only
  `sensor.<name>_weight` and `sensor.<name>_target_weight_today` can be set to
  another unit in their entity settings, the only weights with a device class;
  the card turns those back into kilograms, so it never shows two units at once.
  The number entities, the deviation, the trend and the change per week stay in
  kilograms.
- **Time dependent behaviour across real days** has been verified with a frozen
  clock in the test suite, not by running for weeks.

## How often the sensors update

The planned weight is a continuous function of time, so a sensor can only ever
be a sampled version of it. By default the integration recalculates at local
midnight and after every measurement. Nothing is polled.

That resolution is right for the numbers themselves. A body weight plan does
not move meaningfully within a day, and an hourly sample would write several
hundred rows a day into your database for nothing.

It is not right for charting. If you plot `sensor.<name>_target_weight_today`
or `sensor.<name>_deviation` in a chart card, the curve is drawn from recorded
states and will look like a staircase with one step per day. Set **Extra
recalculation** to the interval you need in that case, and be aware that the
cost is one recorded state per sensor per interval.

If you build your own card, prefer computing the plan from the start weight,
the target weight and the two dates. It is a straight line, so it can be drawn
exactly at any resolution without sampling anything.

## Troubleshooting

**A weight was ignored.** Look for a warning in the log naming the value. It is
either outside the plausible range or beyond the largest accepted change.

**The target weight cannot be edited.** The goal is defined by change per week.
Switch the mode with **Change goal** on the integration page.

**Everything is `unknown`.** No measurement has been recorded yet. Enter one
through `number.<name>_manual_weight` or wait for the source entity.

**A reading landed on the wrong day.** The day comes from
`date.<name>_manual_date`, which is today unless you picked another one.
`weight_goal.delete_measurement` removes the wrong one.

## For developers

Users do not need anything in this section.

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r requirements-test.txt
pip install "home-assistant-frontend==$(python -c 'import json,pathlib;print(json.loads((pathlib.Path(__import__("homeassistant").__file__).parent/"components/frontend/manifest.json").read_text())["requirements"][0].split("==")[1])')"
pytest tests -q
ruff check --select F,E9 custom_components tests
```

Two implementation notes that cost time to find:

- Entity IDs are pinned in `add_to_platform_start`. `_attr_suggested_object_id`
  looks like the right tool but is never read: `Entity.suggested_object_id` is
  derived from the name alone.
- Home Assistant 2026 has a separate entity ID language in the core config,
  which a user can set to English. That is a user setting with the interface
  language as its default, so it does not replace pinning the IDs here.

### The cards

The card sources live in `card/`. TypeScript, Lit, Rollup; Lit is bundled and
there are no other runtime dependencies.

```bash
cd card
npm ci
npm run typecheck
npm test
npm run build     # or: npm run watch
```

The build writes `custom_components/weight_goal/www/weight-goal-card.js` and a
copy in `card/dist/`. The first one is committed on purpose: installing the
integration has to be enough to get the cards, so nobody needs node to use
them. CI rebuilds and fails if the committed bundle differs from the sources.

When bumping the version, change all three of `custom_components/weight_goal/manifest.json`,
`card/package.json` and `CARD_VERSION` in `card/src/const.ts`, then rebuild. CI
checks that the bundle header carries the manifest version, because a stale
bundle in a release is otherwise invisible.

`card/src/lib/plan.ts` is a port of `planned_weight()` and `goal_weeks()` from
`helpers.py`. If you change the plan maths in one, change it in the other:
`card/test/plan.test.ts` covers the same cases as `tests/test_time.py`, and the
two have to agree or the drawn line will not pass through
`sensor.<name>_target_weight_today`.

### Looking at the cards without Home Assistant

`card/preview.html` renders the cards against a fake Home Assistant, so a change
can be looked at, clicked and photographed without an instance. It loads the
built bundle from `custom_components/weight_goal/www/`, the same file that
ships, so what it shows is what is delivered. It is not part of the bundle and
adds no dependency.

```bash
cd card && npm run preview
```

That serves the repository over HTTP on port 8765 — ES modules do not load over
`file://` — and prints the URL: <http://localhost:8765/card/preview.html>.

Fifty-four cards, covering every status, all three goal modes, a range of the
change in kilograms and in percent, a goal list, both measurement
sources, all three ways the card discovers entities, a weight sensor set to
pounds, the empty states (no goal, never weighed, entities missing) and the
broken ones (writes rejected, readings unavailable, dangling anchor, config
that throws). Each one is repeated in a 280px column, below the card's own 300
and 320px breakpoints.

**What is faked**, and nothing else:

| Faked | Why, and how far |
| --- | --- |
| `ha-card`, `ha-icon` | Host components. Same box, same theme variables, same icon size. The icons are the real ones: the 34 paths the card can ask for, lifted once from `hass_frontend/static/mdi` in the development virtualenv and embedded as data. That matters because below 300px the card hides the status text and below 320px the button labels, so the icon becomes the only thing telling two controls apart, and stand-ins cannot answer whether that works. A name with no path falls back to a generated shape; `wg.iconCollisions()` asserts no two icons in one card drew the same thing. |
| The `hass` object | States, entity registry, device registry, locale. One fake instance holding every fixture goal, so entity discovery runs for real. |
| The service layer | `callService` and `connection.sendMessagePromise`. **These write.** A press, a typed weight or an edited date changes the fake state, recomputes the goal the way `manager.py` does and pushes a new `hass` to every card, including other cards showing the same goal. A stub that only logged would leave the whole input → state → redraw path untested. |
| `formatEntityState` | The one Home Assistant formatting helper the card calls. |

**What is not faked**: the card bundle, the theme variables (Home Assistant's own
defaults), and the card editor — which needs `ha-form` and its selectors, a
bigger fake than the thing under test, so the editor is out of scope here.

Query parameters, so a picture is a command rather than a sequence of clicks:

| Parameter | Effect |
| --- | --- |
| `?theme=light\|dark` | Which set of theme variables to define. Default light. |
| `?lang=en\|de` | `hass.language` and the locale. Default English. |
| `?gallery=<px>` | Drop the prose and the narrow column, and lay every card out at exactly `<px>` wide. |
| `?only=<id>,<id>` | Only these cases, by the id printed above each card. |
| `?labels=0` | Drop the fixture captions, for a picture that goes somewhere else. |

#### Screenshots

Headless Chrome, no dependency. Measure the height first rather than guessing
it, and note that a full gallery is taller than Chrome will put in one bitmap
(~16k device pixels) — that is what `?only=` is for.

```bash
node card/tools/preview-probe.mjs 'wg.height()' --width=420 --url='http://localhost:8765/card/preview.html?gallery=360'
```

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=2 --window-size=420,<height> --screenshot=card.png "http://localhost:8765/card/preview.html?gallery=360&only=behind"
```

```bash
magick card.png -strip -colors 256 card.png
```

The last step drops around two thirds of the file on a flat UI with no visible
loss.

The picture at the top of this README is four of those cases, and it is made
from this page rather than from an instance, so it can be redone after a UI
change. The `showcase-` cases are the YAML examples under
[Examples](#examples), verbatim. With `npm run preview` running:

```bash
cd card && shot() { u="http://localhost:8765/card/preview.html?gallery=360&theme=dark&labels=0&only=$1"; h=$(node tools/preview-probe.mjs 'wg.height()' --width=360 --url="$u"); "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=2 --window-size=360,$h --virtual-time-budget=15000 --screenshot=/tmp/$1.png "$u"; }; shot showcase-line; shot showcase-styled; shot showcase-numbers; shot showcase-tight
```

```bash
magick /tmp/showcase-line.png /tmp/showcase-styled.png /tmp/showcase-numbers.png /tmp/showcase-tight.png -background '#111111' -gravity north -extent 720x930 +smush 40 -bordercolor '#111111' -border 40 -strip -colors 256 ../docs/card.png
```

`--virtual-time-budget` is not optional: without it Chrome shoots on `load`,
before the fake service round trips have landed and before the chart's
`ResizeObserver` has reported a width, and the plot areas come out empty.

The `-extent` size is the tallest card, doubled for the device scale factor;
`wg.height()` prints each one. The cards go in from tallest to shortest, so the
unequal heights read as a step rather than a zigzag. A row rather than a grid
because a page renders the picture at its container width: the wider and
flatter it is, the smaller each card comes out, and two columns were being
blown up on a wide page.

#### Measuring

A screenshot says something looks wrong; a DOM query says by how many pixels and
why. `window.wg` on the page exposes the fake store, the mounted cards,
`wg.card(id)`, `wg.settle()` and `wg.height()`.

`card/tools/preview-probe.mjs` evaluates an expression against the page in the
same headless Chrome the screenshots come from, and prints the result as JSON.
Node built-ins only.

```bash
node card/tools/preview-probe.mjs '[...wg.card("behind").shadowRoot.querySelector("wg-progress").shadowRoot.querySelectorAll(".label")].map(l => l.getBoundingClientRect().left)'
```

Headless Chrome rather than any browser at hand is deliberate: the chart draws
nothing until its `ResizeObserver` reports a width, and a tab that never becomes
visible never reports one.

One thing does not follow the page: `<input type="date">` is rendered by the
browser in the operating system's region format, not in `?lang`. Neither
`?lang` nor Chrome's `--lang` changes it — on a machine set to a German region
the date fields read `31.07.2026` even though `navigator.language` is `en-GB`. A screenshot showing
the goal editor is therefore reproducible on one machine, not across machines.

## License

MIT. See [LICENSE](LICENSE).
