# Charts

Charts in Shimo are quiet: the data carries the color, everything else is ink and gray.

## Pick the form first

- **One number that matters now** (power right now, today's total): no chart, a big `value` number with a label. Add a ring only when a share of a whole is the point (battery level, share of solar).
- **Amount per period** (energy per hour, per day): bars. Stack when the parts add up to a total (solar + grid + battery), side by side only for two series.
- **Value over time** (temperature, power through the day): a line.
- **Level against a range** (battery, signal): LevelBar, not a chart.
- **Comparison of many items** (rooms, devices): a sorted horizontal bar list.

Never pie charts with more than three slices, never 3D, never two y-axes. Two measures with different units are two charts, stacked, sharing the x-axis.

## Color

- One series: `tint`.
- Two to five series: `chart-1` … `chart-5` in this fixed order: solar orange, grid indigo, battery cyan, export purple, charge blue. The order was checked for color-blind separation between neighbors; keep it, and never cycle or generate a sixth hue. More series fold into "Other" (`idle`).
- A series keeps its color when filters change: color follows the thing, not its position.
- Energy screens use the `energy-*` names; `chart-*` point at the same values.
- Status colors (`live`, `warning`, `alert`) are for states, never a series.
- Text never takes the series color: values, labels and legends stay `ink` / `muted`; a colored swatch next to them carries identity.

Contrast note: in light mode the orange and cyan are under 3:1 against white, so every chart with them keeps a legend or direct labels, and values are always readable in the tooltip or as text. In dark mode all five pass.

## Anatomy

- **Title** (`heading` weight 600, 13px) on the left, the headline number (`value` style) on the right.
- **Legend** above the plot for two or more series, swatch + name in `ink`; with up to four series also label the last point or the biggest bar directly. One series needs no legend; the title names it.
- **Gridlines**: horizontal only, `fill-strong` at 0.6px (the zero line 1.2px), 3 to 5 of them at round numbers. No vertical grid.
- **Axes**: labels in `muted` 11px tabular numbers, units on the labels (`2 kW`, `20°`); x-axis labels every 2 to 4 steps, not every bar. The zero baseline is a 1px `muted` line (1.2px `fill-strong` when values go below zero); bars always start at zero.
- **Marks**: a stacked bar reads as one shape: round only its outer top and bottom (4px, `radius-sm`), keep the joins between sources square with a 2px gap; 2px between neighboring bars too; on the web clip the stack with one rounded rect instead of rounding each segment; lines 2px with round joins; points only on hover (8px with a 2px `panel` ring).
- **Empty and loading**: the Skeleton `--block` shape while loading; an EmptyState inside the card when there is no data for the range.

## Interaction

- Every chart has a hover layer: bars show a tooltip for the whole column (all series, top to bottom in stack order); lines show a dashed `muted` crosshair, the point and its value.
- The tooltip is an opaque `panel` box with `shadow-float`, the time or category in `muted`, then one row per series: swatch, name, value in bold tabular numbers.
- On touch: tap shows the tooltip, tap elsewhere hides it. Hit areas are the full column, not the thin mark.
- Range controls (Today / Week / Month) sit above the chart as a SegmentedControl; changing the range never repaints series.
- Rings, bars and lines animate to new values over `animation-duration` with `animation-easing`; numbers update without animation.

## Accessibility

- The SVG has `role="img"` and an `aria-label` that says what it shows; a table of the same data is available (a "Show as table" toggle or the tooltip values exposed as text).
- Color is never the only signal: legend names, direct labels or the tooltip always name the series.
