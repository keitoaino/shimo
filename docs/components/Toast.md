# Toast

A short message that confirms something just happened ("Saved", "Item deleted") and disappears on its own.

**Anatomy:** an opaque `panel` pill (`radius-pill`, `shadow-float` + `shadow-ring`), 44px tall, a 18px icon (`live` for success, `alert` for failure, `muted` otherwise), two to four words of text at 13/500, and at most one action (Undo, Retry).

**Placement:** bottom center, `space-24` above the tab bar (`.sh-toast-region`); on desktop bottom center of the window. New toasts stack upward; at most two visible.

**Timing:** 4 seconds; 8 seconds when it has an action; failures with Retry stay until dismissed. Pause the timer while hovered or focused. Slides in over `transition-color`, no bounce.

**Use** for confirmations and recoverable failures of an action the person just took. Anything that must be read later or that persists is a Banner.

**Accessibility:** `role="status"` (failures `role="alert"`); never the only place an error is shown.

**Platforms:** iOS/macOS: a custom overlay with the same shape; there is no system toast. HA: `persistent_notification` is not a toast; use a custom card or the browser_mod popup if needed.
