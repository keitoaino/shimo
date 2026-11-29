# Banner

A message that sits in the page, above the content it is about, and stays until the situation changes or the person dismisses it.

**Variants:** info (`tint-wash`, `tint` icon), success (`live-wash`), warning (`warning-wash`), alert (`alert-wash`). The icon carries the hue; text stays `ink`, so every variant reads in both themes and without color. Optional bold title, one or two sentences, one action (plain or secondary button) and an optional close.

**Shape:** `radius-lg`, padding `space-10` / `space-12`, 18px icon, `meta`-size text (13px).

**Use** for states that last: offline, outdated data, a pending update, a failed sync. For a quick "done" use a Toast; for a decision use a Dialog. One banner per view; alert outranks warning outranks info.

**Accessibility:** `role="status"` for info, success and warning; `role="alert"` only for alert.

**Platforms:** iOS/macOS: a custom row at the top of the list or view, same colors (`Shimo.Palette.alertWash` etc.). HA: a markdown or custom card using `--sh-*-wash`.
