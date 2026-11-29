# Shimo

Shimo (霜) is Japanese for frost: the thin, even layer that softens what is under it without hiding it. That is the whole idea of the system: content stays visible, the interface sits on top of it as a quiet frosted layer.

One look for web apps, Home Assistant dashboards (web and the hybrid Companion app) and native iOS and macOS apps. Flat color, frosted glass cards, Apple-native controls, data first.

## Principles

1. **Content first, chrome floats.** Maps, cameras, charts and lists fill the screen. Navigation floats above them as a glass pill at the bottom; side panels float top-left (`space-24` from the edges on desktop, `space-8` on phones).
2. **Flat, never glossy.** No gradients (one exception: the dark fade that keeps text readable on photos, `media-scrim`), no colored shadows. One elevation, `shadow-float`, used by every glass surface and dialog.
3. **Frost for cards, opaque for reading.** Cards, tiles, the tab bar and side panels are `frost` (blur 16px, saturate 1.5, `frost-line` border). Dialogs, more-info popups, menus and sheets are opaque `panel`, never glass.
4. **Color means something.** The interface is neutral ink on gray. `tint` (system blue) marks what is interactive or selected; `accent` (orange) marks things that are on; `live`, `alert`, `warning` and the `level-*` scale report health; the energy colors name a power source. Nothing is colored for decoration.
5. **Native where native exists.** On iOS and macOS use system controls and system glass; the tokens color and space them. On the web and in Home Assistant, the `.sh-*` classes and the theme recreate the same look.
6. **Compact and calm.** Small, dense type, tabular numbers, no focus rings. Bars and rings animate; numbers never do.

## Content fundamentals

- **Voice:** plain, factual, short. Say what is happening: "Warning in 2 zones", "Battery 9%", "Syncing · 1.4 GB".
- **Case:** sentence case. Section headings above groups of cards are uppercase, `muted` (FAVORITES, OUTDOOR, FIRST FLOOR).
- **Numbers:** tabular numerals; a space before units (`24.7 °C`, `3.2 kW`, `60 km/h`); power switches from W to kW at 1000 W with up to two decimals, trailing zeros dropped; 24-hour times.
- **Status words beat colors:** every colored state also has a word or a number.
- **Language:** English UI labels (tab names, card titles); names of places and people keep their source language.

## Visual foundations

### Color

Two themes, light and dark, following the OS. The neutrals lean slightly cool, toward blue-gray, like frost on a window; never warm or beige.

| Role | Token | Notes |
| --- | --- | --- |
| Ground | `background` | Page, view, header and sidebar background. |
| Frost | `frost` + `frost-line` | Cards and floating chrome: 74% white / 72% panel, with blur. |
| Opaque surface | `panel` | Dialogs, popups, menus, inset list groups. |
| Text | `ink`, `muted`, `disabled` | `ink` and `muted` pass 4.5:1 on background, panel and frost in both themes; `disabled` is faint on purpose. |
| Dividers | `line` | Light theme; dark dividers use `frost-line`. |
| Neutral fills | `fill`, `fill-strong`, `idle` | Cool blue-gray at 12 / 22 / 55%: works on both themes. |
| Texture | `frost-dot` | The frost texture, for empty states only. |
| On photos | `media-scrim`, `on-media`, `on-media-muted`, `on-media-faint` | Text and icons over images, same in both themes. |
| Live highlights | `motion-glow`, `ember-low`, `ember-high` | Motion detected; heating flame. |
| Map | `map-sea`, `map-outline`, `map-outside`, `map-region-alert`, `map-region-warning`, `track` | See MapLayers. |
| Interactive | `tint` | Selected tab, sliders, links, primary buttons. |
| On | `accent`, `switch-on` | Active state icons are orange; switch tracks are green. |

Info: `tint-wash` under ink text (info banners, selected rows). Status: `live` (green dot), `alert` (red), `warning` (orange), `track` (magenta paths on maps and charts), each with a `*-wash` background under ink text. Level scale for batteries and signal: `level-low` red → `level-mid` yellow → `level-high` green, blended by value.

Charts use `chart-1` … `chart-5` in a fixed order (see Charts). Energy, shared by every app that shows power: `energy-solar` orange, `energy-grid` indigo, `energy-grid-return` purple, `energy-battery-in` deep blue, `energy-battery-out` cyan. Graphics only (rings, bars, chips); the numbers stay `ink`.

Contrast flags kept from the sources: `accent`, `warning`, `switch-on`, `energy-solar` and `energy-battery-out` are under 3:1 on light `panel`, so they never carry text in light mode. White on `tint` is 4.0:1 (light) and 3.6:1 (dark), as on iOS: keep button labels 13px semibold or larger.

### Type

The platform system font: SF Pro on Apple devices, Segoe UI or Roboto elsewhere (`--font-sans`, also HA's body and heading font); `--font-mono` for hashes, IPs and logs. No web fonts are loaded.

Scale: `value` 20/500 · `value-small` 18/500 · `title` 16/600 · `stat` 15/600 · `body` 14 · `control` 13 (`control-strong` 600) · `label` 13/500 · `meta` 12.5 · `heading` 12/600 · `note` 12 · `map-label` 11.5 · `tag` 11 · `tab-label` 10/500. Line height 1.45 for text, 1.2 for values, 1 for tab labels. Cards favor weight 500 for names and values.

### Space, shape, depth

- **Spacing:** `space-2` … `space-24`. Card padding `space-10`; gaps between cards and tiles `space-8`; rows inset `space-14`.
- **Radius:** `radius-xl` (12px) cards and widgets · `radius-lg` (10px) buttons, tiles in a card, segmented controls, side panels · `radius-2xl` (16px) dialogs · `radius-pill` tab bar and its tabs · `radius-md`, `radius-sm`, `radius-xs` for small parts · `radius-round` dots and rings. On Apple platforms use `.continuous` corners.
- **Depth:** `shadow-float` for frost and dialogs; `shadow-raised` for the selected segment in a segmented control; `shadow-ring` for a 1px outline that takes no space.
- **Focus:** no focus outlines on web surfaces (the HA theme enforces it too). Keyboard focus still shows: buttons and menu items take their hover look, fields get the 1.5px inset `tint` edge.
- **Motion:** rings, bars and levels move over `animation-duration` (800ms) with `animation-easing`; state color flips take `transition-color` (300 to 400ms). Numbers never animate. Icons show live states with five small animations (spin, ember, glow, pending, pop; see IconMotion), and cards light up with `motion-glow` while motion is detected. Respect reduced motion and reduced transparency (glass becomes panel).

### Layout

- **Phone:** single column of cards under uppercase section headings; floating tab bar `tabbar-height` 66px, max(8px, safe-area − 12px) above the bottom edge; views end with `view-bottom-padding` (112px).
- **Desktop web:** content full-bleed; glass side panel `panel-width` (360px) floating top-left. Below `breakpoint-compact` (820px) it switches to the phone layout.
- **macOS:** standard window with a glass sidebar and toolbar; content lists as inset lists on `background`.

### Texture

One texture, the frost: `frost-dot` dots, 2px, on a `space-24` grid, fading out from the center. It appears only behind empty states (EmptyState), so an empty screen still feels like Shimo. Never behind content, never animated.

## Iconography

- **Apple platforms:** SF Symbols, regular weight, matching the text beside them.
- **Home Assistant:** Material Design Icons (`mdi:`), outlined variants where they exist.
- **Web:** the Shimo icon set (`icons/`): 39 line icons, 1.8px stroke, round caps and joins, `currentColor` via `icons.json`, 16 to 24px. Keep them in the repo; no icon fonts or CDNs. The Icons README maps each one to its SF Symbol and `mdi:` icon, so the same concept looks the same everywhere.
- Color: `muted` at rest, `accent` when the thing is on, `tint` when it marks the current tab.

## Components

Previews in Components, by group: **Controls** Button, SegmentedControl, Switch, ActionTile · **Inputs** TextField, Select, Menu, Checkbox (with radio), Slider · **Feedback** Banner, Toast, Skeleton · **Status** StatusBadge, LevelBar, IconMotion, EmptyState · **Surfaces** FrostPanel, MediaCard, Dialog, BottomSheet · **Navigation** TabBar · **Lists** InsetList · **Data** Chart (rules in the Charts section), MapLayers.

## Using this system

See [integration.md](integration.md) for setup per platform. Generated files: `dist/shimo.css`, `Sources/Shimo/Shimo.swift`, `homeassistant/shimo.yaml`, `dist/tokens.dtcg.json`; `npm run build` rebuilds them all from `src/tokens.json`.

## What was assumed

Chosen to complete the system rather than taken from existing UI: the light `scrim`, `control-height`, and the shapes of SegmentedControl and InsetList on the web.
