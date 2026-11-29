# EmptyState

What a view shows when it has nothing to show: an icon, a short title, one line of help and at most one action, over the faint frost texture.

**Anatomy:** `.sh-empty` (add `.sh-card` when it stands alone as a card); 32px icon in `muted`, title in the `stat` style (15/600), note in `note` style, optional primary button.

**The texture:** `frost-dot` dots, 2px, on a `space-24` grid, faded out toward the edges with a radial mask, so it reads as a thin layer of frost and never as a pattern. It belongs to empty states only: never behind lists, text or charts.

**Copy:** say what is missing and what to do: "Nothing here yet" + "Items you add will show up in this list.", "No matches" + "Try a different filter." No illustrations, no jokes.

**Platforms:** web: classes above. iOS/macOS: `ShimoFrostTexture()` as the background of a `ContentUnavailableView`. HA: a markdown or custom card with `class="sh-empty"` inside the card's shadow root (import `shimo.css`).
