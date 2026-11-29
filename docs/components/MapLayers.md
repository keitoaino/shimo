# MapLayers

How data sits on a map, so maps in every app read the same.

- **Ground:** `map-sea` for water and empty areas; the tile layer stays as quiet as the provider allows.
- **Region borders:** 1px `map-outline`.
- **Regions under a state:** flat fills, no stroke: `map-region-alert` and `map-region-warning` (20% in light, 35% in dark so they survive the dark map). Areas outside the region of interest are dimmed with `map-outside`.
- **Tracks:** `track`, 2.5px, dotted for predicted paths and solid for reported ones; the current position is a 10px `track` dot with a 2px `panel` ring.
- **Labels:** `.sh-map-label`: `panel` box, 1px `line` edge, `radius-sm`, padding 2px 6px, `map-label` text (11.5px), no shadow. Short: id, place, time.
- **Chrome over the map:** FrostPanel and floating buttons, `space-24` from the edges (`space-8` on phones).

**Platforms:** web (Leaflet): use the classes on tooltips and SVG layers, read colors with `getComputedStyle` so they follow the theme. iOS/macOS (MapKit): same colors on overlays via `Shimo.Palette`.
