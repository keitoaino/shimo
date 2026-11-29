# TextField

Single-line and multi-line text input with a label above and one line of hint or error below.

**Anatomy:** `.sh-field` wraps `.sh-field__label` (13/500, `ink`), the control and an optional `.sh-field__hint` (`muted`) or `.sh-field__error` (`alert`). The control is `.sh-input` (input or textarea) or `.sh-input-group` when it needs a leading icon or a unit suffix (`.sh-input-group__affix`).

**States:**

| State | Look |
| --- | --- |
| default | `fill` background, no border, `muted` placeholder |
| hover | `fill-strong` |
| focused | `panel` background with a 1.5px inset `tint` ring (an edge, not an outline) |
| invalid (`aria-invalid="true"`) | 1.5px inset `alert` ring, error text replaces the hint |
| disabled | `disabled` text on `fill`, not-allowed cursor |
| read-only | transparent with a 1px `line` edge, so it reads as a value you can copy but not edit |

**Sizing:** `control-height` (32px) with a pointer, `control-height-touch` (44px) on touch screens; padding `space-12`; `radius-lg`; text 14px. Textareas start at 80px and resize vertically.

**Rules:** always a visible label (placeholders are examples, never the label). Put units in the suffix, not in the value. Validate on blur, not while typing. One error line, saying how to fix it.

**Contrast:** the `fill` background is the iOS-style field: the label and placeholder identify it, the background alone is under 3:1 against the panel. Keep the label visible.

**Platforms:** iOS/macOS: native `TextField` with `.textFieldStyle(ShimoTextFieldStyle())`. HA: the theme sets the `input-*` variables, so built-in text fields follow these colors.
