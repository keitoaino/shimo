# LevelBar

Thin bar for a 0 to 100 level: sensor batteries, Wi-Fi and LTE signal, storage, download progress.

**Color:** blends along `level-low` (red) to `level-mid` (yellow) to `level-high` (green) by value; default stops 0 / 35% / 70%, overridable per card as [low, high] thresholds. The value is always printed next to it in `muted`, so color is never the only signal.

**Shape:** 6px tall, `radius-xs`, `fill-strong` track; width animates over `animation-duration` with `animation-easing`, the number does not animate.

**Exception:** task or download progress is not a health level: use `tint` on `fill-strong`.
