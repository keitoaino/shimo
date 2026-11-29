# Menu

A dropdown list that opens from a button: either one choice among several (sort, filter, view) or a set of actions on an item (rename, duplicate, delete).

**Anatomy:** `.sh-dropdown` holds the trigger (a Button, usually `.sh-dropdown__trigger` with the current value and a chevron that flips when open, or an icon button) and an `.sh-menu`. Items are `.sh-menu__item` with an optional 16px icon, an optional `.sh-menu__shortcut`, and for choices a `tint` check on the selected one (`aria-checked="true"`). Group with `.sh-menu__label` and `.sh-menu__separator`.

**Surface:** opaque `panel` (never frost), `radius-lg`, `shadow-float` plus `shadow-ring`, `space-4` inner padding; items `radius-md`, `control-height` tall (touch: `control-height-touch`). Hover and keyboard focus: `fill-strong`. Disabled: `disabled` text. Destructive: `alert` text and icon, always last, after a separator.

**Behavior:** opens below the trigger, aligned to its left edge (flip up near the bottom of the screen). Arrow keys move, Enter picks, Escape closes and returns focus to the trigger. Picking a choice closes the menu and updates the trigger label.

**Use** a Menu for choices outside forms and for actions; inside a form use a Select.

**Platforms:** iOS/macOS: native `Menu { }` or `Picker` with `.pickerStyle(.menu)`; the system draws the surface. HA: more-info and card menus follow the theme's surface colors.
