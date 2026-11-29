# MediaCard

A card whose background is a photo or a live camera image, with the name, a big value and a few state icons laid over its bottom edge: rooms with a picture, camera tiles.

**Readability:** text never sits on the raw image. The overlay fades from transparent to `media-scrim` (black 65%) along the bottom, and everything on it uses the on-media colors in both themes: `on-media` (white) for names, values and active icons, `on-media-muted` for secondary text and resting icons, `on-media-faint` for icons of things that are off. This fade is the only gradient in Shimo.

**Layout:** radius `radius-xl`, image `object-fit: cover`, overlay padding 18px top (room for the fade), 9px sides, 7px bottom. Name 12/500 on one line with ellipsis; value in the `value` style with a small `on-media-muted` second reading (humidity).

**Motion:** while motion is detected the card gets a 2px inset `motion-glow` edge and a soft inner glow, fading over 600ms (`.has-motion`). Works on regular cards too.

**Without an image** (no photo, image failed): fall back to a normal frost card with ink text; never leave white text on a gray box.

**Platforms:** HA: room and camera cards. iOS: an `Image` with `.overlay(alignment: .bottom)` and a `LinearGradient(colors: [.clear, Shimo.Palette.mediaScrim])`.
