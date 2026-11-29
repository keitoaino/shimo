# Icons

39 line icons on a 24px grid: 1.8px stroke, round caps and joins, no fills (except tiny dots), drawn to sit next to 13 to 15px text at 16 to 24px.

**Ink:** every icon uses `currentColor` (in `svg/` and in `icons.json`), so it takes the color of its text: `muted` at rest, `ink` when emphasized, `accent` when the thing is on, `tint` for the current tab, `alert` for destructive actions.

**Using them:** web/Angular: inline `svg/<name>.svg`, or build an icon component from `icons.json` (one `<svg>` with the paths inline). Apple platforms: use the SF Symbol in the table instead. Home Assistant: use the matching `mdi:` icon.

**Adding one:** draw on the 24px grid with 2px padding, same stroke, check it at 16px next to the others, add it to `icons.json` and run `npm run build` (the SVG files are generated).

| Shimo | SF Symbol | Home Assistant |
| --- | --- | --- |
| `home` | `house` | `mdi:home-outline` |
| `bolt` | `bolt` | `mdi:lightning-bolt-outline` |
| `car` | `car` | `mdi:car-outline` |
| `globe` | `globe` | `mdi:web` |
| `settings` | `gearshape` | `mdi:cog-outline` |
| `fan` | `fan` | `mdi:fan` |
| `door` | `door.left.hand.closed` | `mdi:door` |
| `lightbulb` | `lightbulb` | `mdi:lightbulb-outline` |
| `flame` | `flame` | `mdi:fire` |
| `battery` | `battery.50` | `mdi:battery-50` |
| `map` | `map` | `mdi:map-outline` |
| `search` | `magnifyingglass` | `mdi:magnify` |
| `plus` | `plus` | `mdi:plus` |
| `minus` | `minus` | `mdi:minus` |
| `close` | `xmark` | `mdi:close` |
| `check` | `checkmark` | `mdi:check` |
| `chevron-down` | `chevron.down` | `mdi:chevron-down` |
| `chevron-right` | `chevron.right` | `mdi:chevron-right` |
| `more` | `ellipsis` | `mdi:dots-horizontal` |
| `edit` | `pencil` | `mdi:pencil-outline` |
| `copy` | `doc.on.doc` | `mdi:content-copy` |
| `trash` | `trash` | `mdi:trash-can-outline` |
| `info` | `info.circle` | `mdi:information-outline` |
| `warning` | `exclamationmark.triangle` | `mdi:alert-outline` |
| `error` | `exclamationmark.circle` | `mdi:alert-circle-outline` |
| `success` | `checkmark.circle` | `mdi:check-circle-outline` |
| `sun` | `sun.max` | `mdi:white-balance-sunny` |
| `moon` | `moon` | `mdi:weather-night` |
| `wifi` | `wifi` | `mdi:wifi` |
| `lock` | `lock` | `mdi:lock-outline` |
| `unlock` | `lock.open` | `mdi:lock-open-variant-outline` |
| `thermometer` | `thermometer.medium` | `mdi:thermometer` |
| `droplet` | `drop` | `mdi:water-outline` |
| `bell` | `bell` | `mdi:bell-outline` |
| `download` | `arrow.down.to.line` | `mdi:download` |
| `upload` | `arrow.up.to.line` | `mdi:upload` |
| `play` | `play` | `mdi:play` |
| `pause` | `pause` | `mdi:pause` |
| `refresh` | `arrow.clockwise` | `mdi:refresh` |
