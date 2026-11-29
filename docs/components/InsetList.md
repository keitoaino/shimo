# InsetList

iOS Settings style grouped list: rounded `panel` group on the `background`, rows divided by `line` hairlines that start after the icon.

**Anatomy:** optional section heading (`heading` style, uppercase, `muted`) above the group; rows with an optional icon chip (30px, `fill`, `radius-md`), primary text (`body`), optional secondary line (`meta`, `muted`), and a trailing value, switch or chevron.

**Sizing:** min row height 44px, padding 9px / `space-14`, group radius `radius-lg`, no shadow.

**Use for:** settings screens, device lists grouped by area, app preferences, any read-mostly settings. Values that need attention (low battery) switch to `alert` text.

**Platforms:** iOS: `List` with `.listStyle(.insetGrouped)`. macOS: `Form` with `.formStyle(.grouped)`. HA: entities card inside the theme; the theme sets the card radius and background.
