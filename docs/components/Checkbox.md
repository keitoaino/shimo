# Checkbox

Checkbox for independent on/off choices in a form or list; radio for picking exactly one of a few visible options. Both sit in a `.sh-check` label with the text to their right and an optional `.sh-check__note`.

**States:** off = `panel` with a 1.5px `muted` edge (4.9:1, so the box is visible on its own); hover and keyboard focus = `ink` edge; on = `tint` fill with a white check (radio: a thick `tint` ring around a white dot); mixed (checkbox `indeterminate`) = `tint` with a white dash; invalid = `alert` edge; disabled = 40% and `disabled` label text.

**Size:** 18px control, `radius-sm` corners (radio round), `space-8` to the label; the whole label is the hit target. Group with `.sh-choice-group` (a fieldset with a legend), `space-10` between rows.

**Use** a checkbox when the choice is saved with a form (Save button). For a setting that applies at once, use a Switch. Two to five exclusive options: radio; more: Select.

**Platforms:** macOS: `Toggle(...).toggleStyle(.checkbox)` and `Picker(...).pickerStyle(.radioGroup)`. iOS has no checkbox: use a Switch, or a list row with a `tint` checkmark for picking. HA: built-in checkboxes follow `primary-color` (= `tint`).
