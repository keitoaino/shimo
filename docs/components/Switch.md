# Switch

iOS-style toggle for settings that apply immediately.

**States:** on = `switch-on` track (Apple system green), white knob; off = `fill` track with a `frost-line` inner hairline. Knob shadow is the only non-token shadow (it is part of the control's physical look).

**Use:** inside an InsetList row, aligned right. For actions that trigger something (open a door, start a scene) use an ActionTile, not a switch.

**Platforms:** iOS/macOS: native `Toggle` with `.tint(Shimo.Palette.switchOn)`. HA: the theme sets every `ha-switch-checked-*` variable to `switch-on` and the thumb to white.
