# Dialog

Modal confirmation, more-info popup or short form. Always opaque: `panel` background (never glass), `radius-2xl`, `shadow-float`, over a `scrim` backdrop.

**Anatomy:** title (`title` style), one or two sentences of body, actions right-aligned with the primary last.

**Rules:** a question as the title, the verb on the primary button ("Open", not "OK"). Destructive confirmations use the destructive button.

**Platforms:** iOS/macOS: native `.confirmationDialog` / `.alert`. HA: the theme sets `ha-dialog-surface-background`, `mdc-theme-surface` and `wa-color-surface-raised` to `panel` and `ha-dialog-border-radius` to 16px.
