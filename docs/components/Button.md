# Button

Text button for commands. Flat: no gradients, no borders, no shadows.

| Variant | Look | Use |
| --- | --- | --- |
| primary | `tint` fill, white text | The one main action per view or dialog. |
| secondary (default) | `fill` background, `ink` text | Everything else. |
| destructive | `alert-wash` background, `alert` text | Delete, remove, stop. Always behind a confirmation. |
| plain | `tint` text, no background | Low-emphasis actions inside cards and lists (Details, Edit). |
| pill | `radius-pill` | Floating actions over maps or frost. |
| icon | square, `control-height` wide | Icon-only actions; always with an `aria-label`. |

**States** (every variant):

| State | Look |
| --- | --- |
| default | as in the table above |
| hover and keyboard focus | secondary: `fill-strong`; plain: `fill`; primary: tint 10% brighter; destructive: 1px `alert` edge. No focus rings anywhere: focus shows as the hover look. |
| pressed | 72% opacity (primary: tint 12% darker) |
| toggled (`aria-pressed="true"`) | `tint` text on `fill-strong` |
| disabled | 40% opacity, no hover or press |
| loading (`aria-busy="true"`) | a spinner in the label's color before the text; clicks ignored |

**Sizing:** `control-height` (32px) with a pointer, `control-height-touch` (44px) on touch screens. Padding `space-14`, `radius-lg`, `control-strong` text style.

**Rules:** one primary per view; verbs for labels ("Start", "Add item"). `tint` is the only interactive hue; white on tint is 4.0:1, so keep labels 13px semibold. Radius `radius-lg` (HA ha-button-border-radius).
