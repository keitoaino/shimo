# BottomSheet

A panel that slides up from the bottom on phones for details, quick settings or a short task, without leaving the current screen. On wider screens (above `breakpoint-compact`) it becomes a centered panel, 480px max.

**Anatomy:** opaque `panel` (never frost: it holds text), top corners `radius-2xl`, `shadow-float`, a 36×5 `fill-strong` grabber, a header with `title` text and a close icon button, and a scrolling body. Lists inside use the inset list on `background`.

**Heights (detents):** medium (half the screen) and large (85%); the person drags between them, and down past medium to close. Content behind gets the `scrim`. Opens over `animation-duration` with `animation-easing`.

**Use** for details of one thing (a room, a device, a map point) and short edits. Long forms and multi-step flows get their own screen; a single yes/no question is a Dialog.

**Accessibility:** `role="dialog"` with a label, focus moves into the sheet and back to the trigger on close, Escape closes.

**Platforms:** iOS: `.sheet` with `.presentationDetents([.medium, .large])` and `.presentationDragIndicator(.visible)`; the system draws it. HA: more-info dialogs already open as bottom sheets on phones and take the theme's surface.
