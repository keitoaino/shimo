# TabBar

Floating glass pill at the bottom of the screen with the app's top-level views. Tabs only: no menu, search, assistant or edit buttons.

**Anatomy:** glass, `tabbar-height` (66px) with `space-6` padding and `space-4` gap, `radius-pill`. Each tab is a 52px pill, at least 68px wide, `space-12` side padding: 22px icon over a `tab-label` (10px, 500). Current tab: `tint` icon and label on `fill-strong`; others `muted`.

**Placement:** centered, max(8px, safe-area-bottom - 12px) from the bottom edge; scrolling views get `view-bottom-padding` (112px) so content clears it. Two to five tabs.

**Platforms:** HA: the theme's `card-mod-root` moves the toolbar to the bottom and restyles `ha-tab-group-tab` (labels come from `data-path`). iOS 26: native `TabView` with the same tabs and SF Symbols, `.tint(Shimo.Palette.tint)`.
