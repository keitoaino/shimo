# FrostPanel

Translucent surface over content. Cards are glass (`.sh-card`, `radius-xl`), and so are floating side panels over maps or media (`.sh-panel`, `radius-lg`).

**Anatomy:** `.sh-frost` (surface) + `.sh-panel` (layout): header with title and an optional segmented control, then sections divided by a `frost-line` hairline.

**Use for:** cards and tiles, side panels over maps, macOS sidebars, the tab bar and toolbars. **Do not use** for dialogs, more-info popups, menus or sheets: those are opaque `panel` (see Dialog).

**Tokens:** `frost` + `frost-blur` + `frost-saturate` behind, `frost-line` border, `radius-xl` (cards) or `radius-lg` (panel), `shadow-float`, padding `space-10` / `space-14`, width `panel-width`, inset from the window by `space-24` (`space-8` below `breakpoint-compact`).

**Consumer provides:** the content behind it. Glass over a flat `background` looks like a plain card; that is fine, but the effect is meant for maps.

**Platforms:** web: classes above. iOS/macOS 26: use the system `.glassEffect()` / `.regularMaterial`, not a hand-rolled blur. HA: the theme sets `ha-card-background` to `frost` and `ha-card-backdrop-filter` to the blur, so every card is glass with no card-mod.

**Reduced transparency:** falls back to opaque `panel` automatically.
