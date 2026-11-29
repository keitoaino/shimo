# Slider

Pick a value on a continuous or stepped range: brightness, volume, a current limit, a fan speed.

**Anatomy:** a 4px track (`slider-track`) filled with `tint` up to the value, a 22px white thumb with the same soft shadow as the Switch knob, an optional leading icon in `muted`, and the current value on the right in `muted` tabular numbers, always visible. Wrap in `.sh-field` for a label.

**States:** pressed = the thumb grows 12%; disabled = 40%. No focus ring (keyboard: arrow keys move it, the value label updates).

**Web note:** set `--sh-slider-fill` on the input to the value as a percentage (`(value - min) / (max - min) * 100`) on every `input` event; Firefox fills by itself.

**Rules:** show the unit in the value label, not in the field label. For exact numbers (a schedule time, a temperature setpoint) prefer a stepper or a TextField; a slider is for "about this much".

**Platforms:** iOS/macOS: native `Slider` with `.tint(Shimo.Palette.tint)`. HA: `slider-color` and `slider-bar-color` are set by the theme.
