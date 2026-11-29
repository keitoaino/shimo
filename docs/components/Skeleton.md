# Skeleton

Gray placeholder shapes in the layout of the content that is about to load, so the page does not jump when data arrives.

**Shapes:** `.sh-skeleton` with a modifier: `--text` (12px line), `--title` (16px, 40% wide), `--value` (a big number), `--circle` (rings, avatars), `--block` (an image or chart area). Color `fill-strong`, corners `radius-sm`. Match the real layout: same rows, same widths roughly, a shorter last line.

**Motion:** a slow opacity pulse (1.6s). No shimmer sweep, no gradient. Off with reduced motion.

**Timing:** show only if loading takes longer than about 300ms, then keep it at least 300ms so it does not flash. Replace it in place; do not fade the whole card.

**Use** for the first load of a view or card. For a refresh of data already on screen keep the old values and show a spinner in the trigger (Button loading) or the header instead.

**Accessibility:** `aria-busy="true"` and a label on the container.

**Platforms:** SwiftUI: `.redacted(reason: .placeholder)` on the real view gives the same effect natively. HA: custom cards render the skeleton classes until the first state update.
