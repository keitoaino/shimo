# Changelog

## 1.2.0 — 2026-12-02

- macOS Terminal profiles `terminal/Shimo Light.terminal` and `terminal/Shimo Dark.terminal`, with the same palette as Zed's terminal.

## 1.1.0 — 2026-12-02

- Zed editor theme `zed/shimo.json`: Shimo Light and Shimo Dark, laid out like VS Code.
- Syntax highlighting tokens: `code-keyword`, `code-function`, `code-type`, `code-string`, `code-number`, `code-property`, `code-tag`, `code-comment`, each 4.8:1 or better on `panel` and `background`.

## 1.0.0 — 2026-11-29

First release.

- Tokens: light and dark colors (cool neutrals, frost, tint, accent, status, energy, chart, map, media), type scale on the system font, spacing, radius, shadows, frost blur, layout and animation.
- Web: `dist/shimo.css` with `--sh-*` custom properties and component classes: button (all states), text field, select, menu, checkbox, radio, slider, switch, segmented control, action tile, frost card and panel, media card, dialog, bottom sheet, banner, toast, skeleton, status badge, level bar, icon animations, empty state, tab bar, inset list, charts, map layers.
- Swift package `Shimo`: palette, spacing, radius, typography, layout, motion, `.shimoFrost()`, `.shimoPanel()`, `ShimoTextFieldStyle`, `ShimoFrostTexture`.
- Home Assistant theme `Shimo` with a card-mod floating tab bar.
- 39 line icons with SF Symbol and `mdi:` equivalents.
