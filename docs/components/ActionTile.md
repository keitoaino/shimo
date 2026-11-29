# ActionTile

One-tap glass tile for a frequent action that also shows its state: favorites such as ventilation, a door lock or outdoor lights.

**Anatomy:** glass card (`radius-xl`, `frost-line`, `shadow-float`), 24px icon over a `label` name, centered. Optional state line in `note` style.

**States:** off = icon in `muted`; on = icon in `accent` (HA state-icon-active-color), changing over `transition-color`; pressed = `fill-strong` background.

**Rules:** confirm before actions with consequences (unlocking a door). A composite action (a scene that switches several devices) reads as on only when every part is on. Grid of `--columns` (default 3), gap `space-8`.

**Platforms:** HA: a custom tile card using the theme's `--sh-*` tokens. iOS widgets and Apple Watch: same icon-over-label, `accent` icon when on.
