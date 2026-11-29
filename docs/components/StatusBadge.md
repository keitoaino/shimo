# StatusBadge

Compact state label: a dot plus a short phrase. Tags are its neutral, smaller sibling for metadata.

**Variants:** `--live` (`live-wash`), `--alert` (`alert-wash` + 1px `alert` inset), `--warning` (`warning-wash` + 1px `warning` inset), default (`fill`). Text is always `ink`, `meta` style at 500; the hue lives in the dot, the wash and the ring, so the state reads by more than text color.

**Tag:** `tag` style, `muted` on `fill`, `radius-sm`. Use for PV string chips, file sizes, map labels.

**Rules:** never orange or green text on a light background (fails contrast); never more than one alert badge in a view header.
