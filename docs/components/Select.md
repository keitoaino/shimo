# Select

A form field that picks one value from a list, built on the native `<select>` so the OS shows its own picker (a wheel on iPhone, a menu on Mac).

**Anatomy:** `.sh-field` + `.sh-select` wrapping a plain `<select>`. It looks like a TextField with a `muted` chevron on the right; same states (hover, focused, invalid, disabled), same sizes.

**Use when** the choice is part of a form and has 3 to about 15 options. Two options: a Switch or SegmentedControl. Many options or search needed: a TextField with suggestions. A choice that triggers an action rather than sets a value: a Menu.

**Platforms:** iOS/macOS: `Picker(...)` with `.pickerStyle(.menu)`, tinted by the app's `tint`. HA: built-in selects follow the theme's `input-*` variables.
