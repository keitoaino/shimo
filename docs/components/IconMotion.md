# IconMotion

Five small animations that show an icon's live state. Icons are the only things in Shimo that move continuously; numbers never animate.

| Class | When | How |
| --- | --- | --- |
| `.sh-anim-spin` | a fan or pump is running | full turn every 1.1s, linear |
| `.sh-anim-ember` | heating is on | color pulses `ember-low` ↔ `ember-high` with a soft glow, 2.4s |
| `.sh-anim-glow` | a light is on | a soft glow in the icon's own color breathes, 2.4s |
| `.sh-anim-pending` | a command was sent, state not confirmed yet | opacity 45% ↔ 100%, 1.2s; stop when the new state arrives |
| `.sh-anim-pop` | the icon was tapped | shrinks to 70% and springs back once, 300ms |

**Rules:** one animation per icon; only for states that are happening now; the icon color still follows the state (`accent` when on, `muted` when off), so the state is readable with motion off. With reduced motion everything stops except pending, which slows down.

**Platforms:** HA: the tile, toggle and room cards. iOS/macOS: SF Symbols effects: `.symbolEffect(.rotate)` for spin, `.symbolEffect(.pulse)` for pending and glow, `.symbolEffect(.bounce)` for pop; ember as a color animation between the two ember tokens.
