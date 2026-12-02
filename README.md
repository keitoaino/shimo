# Shimo

Shimo (霜) is Japanese for frost: the thin, even layer that softens what is under it without hiding it. A design system for web apps, Home Assistant dashboards and native iOS / macOS apps: flat color, frosted cards, Apple-native controls, data first.

One source of truth (`src/tokens.json`) generates a theme file for every platform, so all apps share the same colors, type, spacing, corners, motion and icons, in light and dark.

## Use it

### Web (Angular, or any framework)

```sh
npm install github:keitoaino/shimo#v1.0.0
```

```json
// angular.json → projects.<app>.architect.build.options
"styles": ["node_modules/shimo-design/dist/shimo.css", "src/styles.scss"]
```

```html
<section class="sh-card">
  <h2 class="sh-text-title">Living room</h2>
  <button class="sh-button sh-button--primary">Save</button>
</section>
```

Every value is a CSS custom property (`var(--sh-ink)`, `var(--sh-space-14)`, `var(--sh-radius-xl)`); light and dark follow the OS or `data-theme="light|dark"` on `<html>`. Icons: `shimo-design/icons.json` or `shimo-design/icons/<name>.svg`.

### iOS / macOS / watchOS (Swift Package Manager)

Xcode › File › Add Package Dependencies › `https://github.com/keitoaino/shimo`, from `1.0.0`.

```swift
import Shimo

Text("24.3 °C")
    .font(Shimo.Typography.value)
    .foregroundStyle(Shimo.Palette.ink)
    .padding(Shimo.Spacing.space14)
    .shimoFrost()
```

`Shimo.Palette`, `Spacing`, `Radius`, `Typography`, `Layout`, `Motion`, `.shimoFrost()`, `.shimoPanel()`, `ShimoTextFieldStyle()`, `ShimoFrostTexture()`. Requires iOS 17 / macOS 14 / watchOS 10; uses the system glass on iOS / macOS 26.

### Home Assistant

Copy `homeassistant/shimo.yaml` to `/config/themes/`, make sure `configuration.yaml` has `frontend: themes: !include_dir_merge_named themes`, call `frontend.reload_themes` and pick **Shimo** in your profile. The floating tab bar needs [card-mod](https://github.com/thomasloven/lovelace-card-mod).

### Zed

Copy `zed/shimo.json` to `~/.config/zed/themes/`, then pick **Shimo Light** or **Shimo Dark** with `theme selector: toggle`.

### macOS Terminal

Double-click `terminal/Shimo Light.terminal` or `terminal/Shimo Dark.terminal` to import it, then make it the default in Terminal › Settings › Profiles.

## What's inside

| Path | What |
| --- | --- |
| `src/tokens.json` | The tokens: colors (light/dark), type, spacing, radius, shadow, blur, layout, animation. Edit this. |
| `src/components.css` | Web component classes (`.sh-*`), written against unprefixed tokens. Edit this. |
| `icons/icons.json` | The icon set (39 line icons). Edit this. |
| `scripts/generate.mjs` | Builds everything below. No dependencies. |
| `dist/shimo.css` | Generated: tokens as `--sh-*` + every component class. |
| `Sources/Shimo/Shimo.swift` | Generated: the Swift package. |
| `homeassistant/shimo.yaml` | Generated: the Home Assistant theme. |
| `zed/shimo.json` | Generated: the Zed editor theme (light and dark). |
| `terminal/*.terminal` | Generated: macOS Terminal profiles (light and dark). |
| `dist/tokens.dtcg.json` | Generated: W3C design-token format. |
| `icons/svg/` | Generated: one SVG per icon, `currentColor`. |
| `docs/` | Brand book, integration guide, chart rules, one guide per component. |

## Change it

```sh
# edit src/tokens.json, src/components.css or icons/icons.json
npm run build
```

Then bump the version (see [docs/integration.md](docs/integration.md#versioning)), update `CHANGELOG.md`, commit and tag.

## Docs

- [Brand book](docs/brand-book.md): principles, color, type, space, motion, iconography
- [Integration](docs/integration.md): setup per platform and versioning
- [Charts](docs/charts.md)
- [Components](docs/components/): Button, TextField, Select, Menu, Checkbox, Slider, Switch, SegmentedControl, ActionTile, FrostPanel, MediaCard, Dialog, BottomSheet, Banner, Toast, Skeleton, StatusBadge, LevelBar, IconMotion, EmptyState, TabBar, InsetList, Chart, MapLayers

## License

[MIT](LICENSE)
