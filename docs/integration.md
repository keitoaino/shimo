# Integration

One source, six outputs. `src/tokens.json` is the only place a value changes; `npm run build` (plain Node, no dependencies) regenerates everything:

```
src/tokens.json + src/components.css + icons/icons.json
        │  npm run build
        ├── dist/shimo.css              → web apps, Home Assistant custom cards
        ├── Sources/Shimo/Shimo.swift   → iOS, macOS and watchOS (Swift package)
        ├── homeassistant/shimo.yaml    → Home Assistant theme
        ├── zed/shimo.json              → Zed editor theme
        ├── terminal/*.terminal         → macOS Terminal profiles
        ├── dist/tokens.dtcg.json       → Style Dictionary / Tokens Studio / Figma
        └── icons/svg/*.svg             → the icon set
```

Apps depend on a tagged version (`v1.0.0`), so a change here never reaches an app until it bumps the version.

## Web (Angular or any framework)

1. `npm install github:keitoaino/shimo#v1.0.0`, then load `node_modules/shimo-design/dist/shimo.css` before the app's own styles (Angular: first entry of `styles` in `angular.json`, or `@import "shimo-design/shimo.css";` first in `styles.scss`).
2. Use the custom properties for every color, space and radius: `var(--sh-ink)`, `var(--sh-space-14)`, `var(--sh-radius-xl)`. No hex values in app code.
3. Icons: `import icons from 'shimo-design/icons.json'` and render the paths in an icon component, or inline `shimo-design/icons/<name>.svg`; both use `currentColor`.
4. Use the classes for UI: `<section class="sh-frost sh-panel">`, `<div class="sh-segmented">`, `<input class="sh-input">`, `<span class="sh-select"><select>…</select></span>`, `<ul class="sh-menu">`, `<span class="sh-badge sh-badge--alert">`, `<button class="sh-tile">`. States come from the DOM: `:disabled`, `aria-invalid`, `aria-pressed`, `aria-busy`, `aria-checked`, `aria-expanded`.
5. Theme: follows the OS. To force one, set `data-theme="light"` or `"dark"` on `<html>`.
6. Canvas and map libraries: read colors at runtime with `getComputedStyle(document.documentElement).getPropertyValue('--sh-track')` so drawn layers switch with the theme.
7. Tailwind: map tokens in the config, e.g. `colors: { ink: 'var(--sh-ink)', panel: 'var(--sh-panel)' }`.

## Home Assistant (web and Companion app)

The Companion app on iPhone, iPad and Mac is a web view, so one theme covers both. Needs card-mod (HACS) for the floating tab bar and the focus rules; everything else is plain theme variables.

1. Copy `homeassistant/shimo.yaml` to `/config/themes/` (or clone the repo on the HA host and symlink it, then `git pull` to update).
2. `configuration.yaml` needs `frontend: themes: !include_dir_merge_named themes`.
3. Call `frontend.reload_themes`, then pick **Shimo** in your profile, or make it the default with `frontend.set_theme` (`name: Shimo`).
4. The theme maps tokens onto HA's own variables (primary = `tint`, cards = `frost` with backdrop blur, dialogs = opaque `panel`, switches = `switch-on`, energy colors) and also defines every token as `--sh-*`.
5. Tab bar labels: list the dashboard's view paths and labels in `HOME_ASSISTANT_TABS` at the top of `scripts/generate.mjs`, then `npm run build`. Each view path gets its label under the icon.
6. Custom cards: use `var(--sh-*)` instead of literals, for example `var(--sh-fill)` for neutral tracks, `var(--sh-level-low|mid|high)` for level bars, `var(--sh-switch-on)` for on states, `var(--sh-animation-duration)` and `var(--sh-animation-easing)` for rings and bars.
7. Web classes inside a custom card's shadow root: copy `dist/shimo.css` to `/config/www/` and `@import "/local/shimo.css";`.

## Zed

`zed/shimo.json` holds **Shimo Light** and **Shimo Dark**, laid out like VS Code: the editor and terminal on `panel`, tabs, sidebars, title bar and status bar on `background`, selection and focus in `tint`.

1. Copy `zed/shimo.json` to `~/.config/zed/themes/` (or symlink it, then `git pull` to update). Zed reloads the folder on its own.
2. Pick the theme with `theme selector: toggle`, or follow the system in `settings.json`: `"theme": { "mode": "system", "light": "Shimo Light", "dark": "Shimo Dark" }`.
3. Syntax colors come from the `code-*` tokens; comments are `muted` in italic. Every one is 4.8:1 or better on both surfaces.

## macOS Terminal

`terminal/Shimo Light.terminal` and `terminal/Shimo Dark.terminal` are Terminal profiles with the same colors as Zed's built-in terminal: `panel` behind `ink` text, a `tint` cursor, `tint-wash` selection, and ANSI colors from the status and `code-*` tokens.

1. Double-click a profile to import it. Terminal opens a window with it.
2. Terminal › Settings › Profiles: select it and click **Default**.
3. Terminal can't switch profiles with the system appearance, so pick the one that matches the appearance you use most. Re-import after `npm run build` to pick up changes.

## iOS and macOS (SwiftUI)

1. Xcode › File › Add Package Dependencies › `https://github.com/keitoaino/shimo`, rule "Up to Next Major" from 1.0.0, then `import Shimo`. Works on iOS 17+, macOS 14+ and watchOS 10+; the system glass needs the iOS/macOS 26 SDK (older Xcode builds fall back to material).
2. Colors: `Shimo.Palette.ink`, `.muted`, `.panel`, `.tint` … they adapt to light and dark automatically.
3. Glass: `.shimoFrost()` uses the system glass (`.glassEffect()`) on iOS / macOS 26 and `.regularMaterial` before that. Do not paint `Palette.frost` over the system material.
4. Motion: `withAnimation(Shimo.Motion.level)` for rings and bars, `Shimo.Motion.state` for on/off color changes.
5. Controls: native first, tinted with tokens.
   - `.tint(Shimo.Palette.tint)` at the app root (buttons, links, selection, current tab).
   - `Toggle(...).tint(Shimo.Palette.switchOn)`.
   - `Picker(...).pickerStyle(.segmented)` for SegmentedControl.
   - `TextField(...).textFieldStyle(ShimoTextFieldStyle())` for TextField.
   - `Picker(...).pickerStyle(.menu)` for Select, `Menu { }` for Menu.
   - `List { }.listStyle(.insetGrouped)` (iOS) / `Form { }.formStyle(.grouped)` (macOS) for InsetList.
   - `TabView` for the floating tab bar on iOS 26.
   - `Slider(...).tint(Shimo.Palette.tint)`; macOS checkboxes `Toggle(...).toggleStyle(.checkbox)`.
   - `.sheet` with `.presentationDetents([.medium, .large])` for BottomSheet; `.redacted(reason: .placeholder)` for Skeleton.
   - Icons: the SF Symbols listed in the Icons README.
6. Type: `Shimo.Typography.body` etc. for fixed sizes, or Dynamic Type styles where scaling matters.
7. Spacing and corners: `Shimo.Spacing.space14`, `Shimo.Radius.radiusXl` with `RoundedRectangle(cornerRadius:style: .continuous)`.
8. Empty states: `ContentUnavailableView(...)` with `.background(ShimoFrostTexture())`.
9. Long-running items (downloads, syncs, jobs): in progress = default badge, done = `live`, paused = muted dot, failed = `alert`, stalled = `warning`. Progress bars use `tint` on `fill-strong`; health values (free space, battery, signal) use the level scale.

## Future apps

- **Web, any framework:** link `shimo.css`.
- **Android / Flutter / anything else:** start from `tokens.dtcg.json` with Style Dictionary, or add a small builder function to `generate.mjs` next to the existing six.
- **New token:** add it to `tokens.json` here (with a usage note), regenerate, copy the outputs. Never add a value straight into an app.

## Versioning

Semantic versions, tagged in git (`v1.0.0`):

- **patch** (1.0.1): a value tweak that keeps every name (a color nudged, a radius fixed).
- **minor** (1.1.0): something added (a token, a component class, an icon).
- **major** (2.0.0): something renamed or removed; apps need code changes.

Release: change `src/`, `npm run build`, update `CHANGELOG.md` and `version` in `package.json`, commit, tag, push the tag.
