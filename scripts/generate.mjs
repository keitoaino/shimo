#!/usr/bin/env node
// Shimo theme generator. No dependencies (Node 18+).
// Usage: node scripts/generate.mjs            (from the repo root: rebuilds every output in place)
//        node scripts/generate.mjs <tokens.json> <components.css> <out-dir>   (all outputs into one folder)
import fs from 'node:fs';
import path from 'node:path';

const repoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const argumentsGiven = process.argv.length > 2;
const [tokensPath = path.join(repoRoot, 'src/tokens.json'), bundlePath = path.join(repoRoot, 'src/components.css'), outDir = repoRoot] = process.argv.slice(2);
const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
const bundleCss = fs.existsSync(bundlePath) ? fs.readFileSync(bundlePath, 'utf8') : '';

const PREFIX = 'sh';
// Home Assistant dashboard tabs: view path -> label shown under the icon in the floating tab bar
const HOME_ASSISTANT_TABS = { home: 'Home', energy: 'Energy', settings: 'Settings' };
const themes = tokens.color.themes.map((theme) => theme.id);
const [firstTheme] = themes;
const rawValueFor = (token, theme) =>
  typeof token.value === 'string' ? token.value : token.value[theme] ?? token.value[firstTheme];
const valueFor = (token, theme) => {
  const value = rawValueFor(token, theme);
  const alias = typeof value === 'string' && value.match(/^\{([\w.-]+)\}$/);
  if (!alias) return value;
  const target = [...tokens.color.tokens, ...(tokens.shadow?.tokens ?? [])].find((candidate) => candidate.name === alias[1]);
  if (!target) throw new Error(`Unknown alias ${value} in ${token.name}`);
  return valueFor(target, theme);
};
const otherFamilies = Object.entries(tokens).filter(
  ([key, family]) => !['color', 'type', 'shadow', 'name', 'version', 'meta', 'spacing', 'radius'].includes(key) && family?.tokens,
);
const camel = (name) => name.replace(/[-.](\w)/g, (_, letter) => letter.toUpperCase());

// ---------- CSS ----------
function buildCss() {
  const declare = (theme) =>
    [...tokens.color.tokens, ...(tokens.shadow?.tokens ?? [])]
      .map((token) => `  --${PREFIX}-${token.name}: ${valueFor(token, theme)};`)
      .join('\n');
  const statics = [
    ...(tokens.spacing?.tokens ?? []),
    ...(tokens.radius?.tokens ?? []),
    ...otherFamilies.flatMap(([, family]) => family.tokens),
  ];
  const families = Object.entries(tokens.type.families).map(([key, stack]) => `  --${PREFIX}-font-${key}: ${stack};`);
  const typeClasses = tokens.type.groups.flatMap((group) =>
    group.styles.map(
      (style) =>
        `.${PREFIX}-text-${style.name} { font-family: var(--${PREFIX}-font-${style.family ?? group.family}); font-size: ${style.fontSize}; line-height: ${style.lineHeight}; font-weight: ${style.fontWeight};${style.letterSpacing ? ` letter-spacing: ${style.letterSpacing};` : ''} }`,
    ),
  );
  const components = bundleCss.replace(/var\(--(?!sh-)([\w-]+)\)/g, `var(--${PREFIX}-$1)`);
  return `/* Shimo — generated from tokens.json. Do not edit by hand. */
/* Light by default, dark follows the OS; force with data-theme="light|dark" on <html>. */

:root, [data-theme="${firstTheme}"] {
  color-scheme: light dark;
${declare(firstTheme)}
${statics.map((token) => `  --${PREFIX}-${token.name}: ${token.value};`).join('\n')}
${families.join('\n')}
}

${themes
  .slice(1)
  .map(
    (theme) => `@media (prefers-color-scheme: ${theme}) {
  :root:not([data-theme]) {
${declare(theme).replace(/^/gm, '  ')}
  }
}
[data-theme="${theme}"] {
${declare(theme)}
}`,
  )
  .join('\n\n')}

@media (prefers-reduced-transparency: reduce) {
  :root { --${PREFIX}-frost: var(--${PREFIX}-panel); }
}

${typeClasses.join('\n')}

${components}`;
}

// ---------- SwiftUI (iOS + macOS) ----------
function parseColor(value) {
  const hex = value.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
  if (hex) {
    const number = parseInt(hex[1], 16);
    return [number >> 16, (number >> 8) & 255, number & 255, hex[2] ? parseInt(hex[2], 16) / 255 : 1];
  }
  const rgba = value.match(/rgba?\(([^)]+)\)/);
  if (rgba) {
    const parts = rgba[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return [parts[0], parts[1], parts[2], parts[3] ?? 1];
  }
  throw new Error(`Unsupported color for Swift: ${value}`);
}
function buildSwift() {
  const rgba = ([red, green, blue, alpha]) => `.init(${red}, ${green}, ${blue}, ${+alpha.toFixed(3)})`;
  const colors = tokens.color.tokens
    .map((token) => {
      const light = parseColor(valueFor(token, 'light'));
      const dark = parseColor(valueFor(token, 'dark'));
      return `        /// ${token.usage.split('. ')[0].replace(/\.$/, '')}.\n        public static let ${camel(token.name)} = Shimo.dynamic(light: ${rgba(light)}, dark: ${rgba(dark)})`;
    })
    .join('\n');
  const points = (list) =>
    list.filter((token) => /px$/.test(token.value))
      .map((token) => `        public static let ${camel(token.name)}: CGFloat = ${parseFloat(token.value)}`)
      .join('\n');
  const weights = { 400: '.regular', 500: '.medium', 600: '.semibold', 700: '.bold' };
  const fonts = tokens.type.groups
    .flatMap((group) => group.styles)
    .map(
      (style) =>
        `        public static let ${camel(style.name)} = Font.system(size: ${parseFloat(style.fontSize)}, weight: ${weights[style.fontWeight] ?? '.regular'})${/^value/.test(style.name) ? '.monospacedDigit()' : ''}`,
    )
    .join('\n');
  return `// Shimo — generated from tokens.json. Do not edit by hand.
// Add this file to an iOS 17+ / macOS 14+ target. Colors adapt to light and dark automatically.
// Glass chrome: prefer the system material (.glassEffect() on iOS/macOS 26, .regularMaterial before),
// and use Palette.frost only where you draw your own translucent layer.
import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

public enum Shimo {
    public struct RGBA {
        let red: Double, green: Double, blue: Double, alpha: Double
        init(_ red: Double, _ green: Double, _ blue: Double, _ alpha: Double) {
            self.red = red / 255; self.green = green / 255; self.blue = blue / 255; self.alpha = alpha
        }
    }

    static func dynamic(light: RGBA, dark: RGBA) -> Color {
        #if canImport(UIKit)
        return Color(uiColor: UIColor { traits in
            let value = traits.userInterfaceStyle == .dark ? dark : light
            return UIColor(red: value.red, green: value.green, blue: value.blue, alpha: value.alpha)
        })
        #else
        return Color(nsColor: NSColor(name: nil) { appearance in
            let isDark = appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
            let value = isDark ? dark : light
            return NSColor(srgbRed: value.red, green: value.green, blue: value.blue, alpha: value.alpha)
        })
        #endif
    }

    public enum Palette {
${colors}
    }

    public enum Spacing {
${points(tokens.spacing.tokens)}
    }

    public enum Radius {
${points(tokens.radius.tokens)}
    }

    public enum Typography {
${fonts}
    }

    public enum Layout {
${tokens.layout.tokens.filter((token) => /px$/.test(token.value)).map((token) => `        public static let ${camel(token.name)}: CGFloat = ${parseFloat(token.value)}`).join('\n')}
        public static let frostBlur: CGFloat = ${parseFloat(tokens.blur.tokens.find((token) => token.name === 'frost-blur').value)}
    }

    public enum Motion {
        /// Rings, bars and levels: ${tokens.animation.tokens.find((token) => token.name === 'animation-easing').value}
        public static let level = Animation.timingCurve(0.4, 0, 0.2, 1, duration: ${parseFloat(tokens.animation.tokens.find((token) => token.name === 'animation-duration').value) / 1000})
        public static let state = Animation.easeInOut(duration: ${parseFloat(tokens.animation.tokens.find((token) => token.name === 'transition-color').value) / 1000})
    }
}

public extension View {
    /// Translucent floating chrome: system glass where available, material fallback otherwise.
    @ViewBuilder
    func shimoFrost(cornerRadius: CGFloat = Shimo.Radius.radiusXl) -> some View {
        #if compiler(>=6.2)
        if #available(iOS 26, macOS 26, watchOS 26, *) {
            self.glassEffect(.regular, in: .rect(cornerRadius: cornerRadius))
        } else {
            materialFallback(cornerRadius: cornerRadius)
        }
        #else
        materialFallback(cornerRadius: cornerRadius)
        #endif
    }

    private func materialFallback(cornerRadius: CGFloat) -> some View {
        Group {
            self
                .background(.regularMaterial, in: RoundedRectangle(cornerRadius: cornerRadius, style: .continuous))
                .overlay(RoundedRectangle(cornerRadius: cornerRadius, style: .continuous).stroke(Shimo.Palette.frostLine, lineWidth: 1))
        }
    }

    /// Opaque card / list group surface.
    func shimoPanel(cornerRadius: CGFloat = Shimo.Radius.radiusXl) -> some View {
        background(Shimo.Palette.panel, in: RoundedRectangle(cornerRadius: cornerRadius, style: .continuous))
    }
}

/// Text field: fill background, continuous corners, touch height on iOS and pointer height on macOS.
public struct ShimoTextFieldStyle: TextFieldStyle {
    public init() {}

    public func _body(configuration: TextField<Self._Label>) -> some View {
        configuration
            .textFieldStyle(.plain)
            .font(Shimo.Typography.body)
            .padding(.horizontal, Shimo.Spacing.space12)
            .frame(minHeight: Self.height)
            .background(Shimo.Palette.fill, in: RoundedRectangle(cornerRadius: Shimo.Radius.radiusLg, style: .continuous))
    }

    private static var height: CGFloat {
        #if os(macOS)
        Shimo.Layout.controlHeight
        #else
        Shimo.Layout.controlHeightTouch
        #endif
    }
}

/// The frost texture for empty states: 2px dots on a space-24 grid, faded toward the edges.
public struct ShimoFrostTexture: View {
    public init() {}

    public var body: some View {
        Canvas { context, size in
            let pitch = Shimo.Spacing.space24
            let dotSize: CGFloat = 2
            let columns = Int(size.width / pitch) + 1
            let rows = Int(size.height / pitch) + 1
            let offsetX = (size.width - CGFloat(columns - 1) * pitch) / 2
            let offsetY = (size.height - CGFloat(rows - 1) * pitch) / 2
            for row in 0..<rows {
                for column in 0..<columns {
                    let center = CGPoint(x: offsetX + CGFloat(column) * pitch, y: offsetY + CGFloat(row) * pitch)
                    let dot = CGRect(x: center.x - dotSize / 2, y: center.y - dotSize / 2, width: dotSize, height: dotSize)
                    context.fill(Path(ellipseIn: dot), with: .color(Shimo.Palette.frostDot))
                }
            }
        }
        .mask(RadialGradient(colors: [.black, .black, .clear], center: .center, startRadius: 0, endRadius: 220))
        .allowsHitTesting(false)
        .accessibilityHidden(true)
    }
}
`;
}

// ---------- Home Assistant theme ----------
function buildHomeAssistant() {
  const name = tokens.name;
  const find = (family, tokenName) => tokens[family].tokens.find((token) => token.name === tokenName);
  const blur = `blur(${find('blur', 'frost-blur').value}) saturate(${find('blur', 'frost-saturate').value})`;
  const sans = tokens.type.families.sans.replace(/'/g, '"');
  const indent = (text, spaces) => text.replace(/^/gm, ' '.repeat(spaces));
  const noFocus = '*:focus,\n*:focus-visible {\n  outline: none !important;\n}\n';
  const tabLabels = Object.entries(HOME_ASSISTANT_TABS)
    .map(([viewPath, label]) => `ha-tab-group-tab[data-path="${viewPath}"]::after { content: "${label}"; }`)
    .join('\n');
  const tabBar = `${noFocus}.header {
  top: auto !important;
  bottom: max(8px, calc(env(safe-area-inset-bottom) - 12px)) !important;
  height: auto !important;
  background: transparent !important;
  box-shadow: none !important;
  border: 0 !important;
  pointer-events: none;
  display: flex !important;
  justify-content: center;
  z-index: 6;
}
.toolbar {
  pointer-events: auto;
  width: auto !important;
  height: ${find('layout', 'tabbar-height').value} !important;
  padding: ${find('spacing', 'space-6').value} !important;
  margin: 0 !important;
  gap: ${find('spacing', 'space-4').value};
  box-sizing: border-box;
  border-radius: ${parseFloat(find('layout', 'tabbar-height').value) / 2}px;
  background: var(--ha-card-background);
  -webkit-backdrop-filter: ${blur};
  backdrop-filter: ${blur};
  border: 1px solid var(--ha-card-border-color);
  box-shadow: var(--ha-card-box-shadow);
}
.action-items,
ha-menu-button {
  display: none !important;
}
#view {
  padding-top: env(safe-area-inset-top, 0px) !important;
  padding-bottom: ${find('layout', 'view-bottom-padding').value} !important;
}
ha-tab-group {
  --indicator-color: transparent;
  --track-color: transparent;
  --track-width: 0px;
  margin: 0 !important;
  flex: none !important;
  align-self: center !important;
}
ha-tab-group,
ha-tab-group::part(nav),
ha-tab-group::part(tabs) {
  height: 52px !important;
}
ha-tab-group-tab {
  --ha-tab-text-color: var(--secondary-text-color);
  --ha-tab-active-text-color: var(--primary-color);
  display: flex !important;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  height: 52px !important;
  min-width: 68px;
  padding: 0 ${find('spacing', 'space-12').value};
  box-sizing: border-box;
  border-radius: 26px;
  transition: background 0.2s;
  color: var(--ha-tab-text-color);
  cursor: pointer !important;
}
ha-tab-group-tab.hide-tab {
  display: none !important;
}
ha-tab-group-tab::part(base) {
  height: auto !important;
  padding: 0 !important;
  margin: 0 !important;
  background: transparent !important;
  cursor: pointer !important;
}
ha-tab-group-tab[active] {
  background: var(--${PREFIX}-fill-strong);
  color: var(--ha-tab-active-text-color);
}
ha-tab-group-tab::after {
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.1px;
  pointer-events: none;
}
${tabLabels}
`;
  const mode = (theme) => {
    const color = (tokenName) => valueFor(tokens.color.tokens.find((token) => token.name === tokenName), theme);
    const shadow = (tokenName) => valueFor(tokens.shadow.tokens.find((token) => token.name === tokenName), theme);
    const switchOn = color('switch-on');
    const variables = {
      'primary-color': color('tint'),
      'accent-color': color('accent'),
      'primary-text-color': color('ink'),
      'secondary-text-color': color('muted'),
      'disabled-text-color': color('disabled'),
      'divider-color': theme === 'dark' ? color('frost-line') : color('line'),
      'state-icon-color': color('muted'),
      'state-icon-active-color': color('accent'),
      'lovelace-background': color('background'),
      'primary-background-color': color('background'),
      'secondary-background-color': color('panel'),
      'ha-card-background': color('frost'),
      'card-background-color': color('panel'),
      'mdc-theme-surface': color('panel'),
      'ha-dialog-surface-background': color('panel'),
      'wa-color-surface-raised': color('panel'),
      'ha-card-border-color': color('frost-line'),
      'ha-card-box-shadow': shadow('shadow-float'),
      'app-header-background-color': color('background'),
      'app-header-text-color': color('ink'),
      'sidebar-background-color': color('background'),
      'sidebar-text-color': color('muted'),
      'sidebar-selected-text-color': color('ink'),
      'sidebar-selected-icon-color': color('ink'),
      'success-color': color('live'),
      'warning-color': color('warning'),
      'error-color': color('alert'),
      'switch-checked-color': switchOn,
      'switch-checked-track-color': switchOn,
      'ha-switch-checked-background-color': switchOn,
      'ha-switch-checked-border-color': switchOn,
      'ha-switch-checked-background-color-hover': switchOn,
      'ha-switch-checked-border-color-hover': switchOn,
      'ha-switch-checked-thumb-background-color': '#ffffff',
      'ha-switch-checked-thumb-border-color': '#ffffff',
      'ha-switch-checked-thumb-background-color-hover': '#ffffff',
      'ha-switch-checked-thumb-border-color-hover': '#ffffff',
      'input-fill-color': color('fill'),
      'input-disabled-fill-color': color('fill'),
      'input-ink-color': color('ink'),
      'input-label-ink-color': color('muted'),
      'input-disabled-ink-color': color('disabled'),
      'input-idle-line-color': 'transparent',
      'input-hover-line-color': 'transparent',
      'input-outlined-idle-border-color': color('frost-line'),
      'input-outlined-hover-border-color': color('fill-strong'),
      'input-dropdown-icon-color': color('muted'),
      'slider-color': color('tint'),
      'slider-bar-color': color('slider-track'),
      'mdc-theme-primary': color('tint'),
    };
    const own = Object.fromEntries([
      ...tokens.color.tokens.map((token) => [`${PREFIX}-${token.name}`, valueFor(token, theme)]),
      ...tokens.shadow.tokens.map((token) => [`${PREFIX}-${token.name}`, valueFor(token, theme)]),
    ]);
    const lines = (object) => Object.entries(object).map(([key, value]) => `        ${key}: "${value}"`).join('\n');
    return `        # Home Assistant variables\n${lines(variables)}\n        # Shimo tokens for custom cards: var(--${PREFIX}-frost) etc.\n${lines(own)}`;
  };
  const energy = (tokenName) => valueFor(tokens.color.tokens.find((token) => token.name === tokenName), firstTheme);
  const statics = [...tokens.spacing.tokens, ...tokens.radius.tokens, ...tokens.blur.tokens, ...tokens.layout.tokens, ...tokens.animation.tokens]
    .map((token) => `    ${PREFIX}-${token.name}: "${token.value}"`)
    .concat(Object.entries(tokens.type.families).map(([key, stack]) => `    ${PREFIX}-font-${key}: '${stack.replace(/'/g, '"')}'`))
    .join('\n');
  return `# ${name} — Home Assistant theme. Generated from tokens.json; do not edit by hand.
# Needs card-mod (HACS) for the floating tab bar and focus rules; everything else is plain theme variables.
# Install: copy to /config/themes/, make sure configuration.yaml has
#   frontend:
#     themes: !include_dir_merge_named themes
# then call frontend.reload_themes and pick "${name}" in your profile.
${name}:
    card-mod-theme: "${name}"
    ha-card-border-radius: "${find('radius', 'radius-xl').value}"
    ha-card-border-width: "1px"
    ha-card-backdrop-filter: "${blur}"
    ha-dialog-border-radius: "${find('radius', 'radius-2xl').value}"
    ha-button-border-radius: "${find('radius', 'radius-lg').value}"
    wa-focus-ring: "none"
    ha-color-focus: "transparent"
    shadow-focus: "0 0 0 0 transparent"
    ha-font-family-body: '${sans}'
    ha-font-family-heading: '${sans}'
    paper-font-body1_-_font-family: '${sans}'
    energy-solar-color: "${energy('energy-solar')}"
    energy-grid-consumption-color: "${energy('energy-grid')}"
    energy-grid-return-color: "${energy('energy-grid-return')}"
    energy-battery-in-color: "${energy('energy-battery-in')}"
    energy-battery-out-color: "${energy('energy-battery-out')}"
${statics}
    card-mod-root: |
${indent(tabBar, 6)}
    card-mod-view: |
${indent(noFocus, 6)}
    card-mod-card: |
${indent(noFocus, 6)}
    card-mod-more-info: |
${indent(noFocus, 6)}
    card-mod-sidebar: |
${indent(noFocus, 6)}
    modes:
${themes.map((theme) => `      ${theme}:\n${mode(theme)}`).join('\n')}
`;
}

// ---------- DTCG (W3C design tokens) for Style Dictionary, Tokens Studio, Figma ----------
function buildDtcg() {
  const result = { $description: `${tokens.name}, generated from tokens.json` };
  for (const theme of themes) {
    result[theme] = { color: {}, shadow: {} };
    for (const token of tokens.color.tokens)
      result[theme].color[token.name] = { $type: 'color', $value: valueFor(token, theme), $description: token.usage };
    for (const token of tokens.shadow.tokens)
      result[theme].shadow[token.name] = { $type: 'shadow', $value: valueFor(token, theme), $description: token.usage };
  }
  result.spacing = Object.fromEntries(tokens.spacing.tokens.map((token) => [token.name, { $type: 'dimension', $value: token.value }]));
  result.radius = Object.fromEntries(tokens.radius.tokens.map((token) => [token.name, { $type: 'dimension', $value: token.value }]));
  result.typography = Object.fromEntries(
    tokens.type.groups.flatMap((group) =>
      group.styles.map((style) => [
        style.name,
        { $type: 'typography', $value: { fontFamily: tokens.type.families[group.family], fontSize: style.fontSize, fontWeight: style.fontWeight, lineHeight: style.lineHeight } },
      ]),
    ),
  );
  return JSON.stringify(result, null, 2) + '\n';
}

const outputs = {
  'dist/shimo.css': buildCss(),
  'Sources/Shimo/Shimo.swift': buildSwift(),
  'homeassistant/shimo.yaml': buildHomeAssistant(),
  'dist/tokens.dtcg.json': buildDtcg(),
};
const iconsPath = path.join(repoRoot, 'icons/icons.json');
if (!argumentsGiven && fs.existsSync(iconsPath)) {
  const iconSet = JSON.parse(fs.readFileSync(iconsPath, 'utf8'));
  for (const [name, body] of Object.entries(iconSet.icons)) {
    outputs[`icons/svg/${name}.svg`] =
      `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="${iconSet.viewBox}" fill="none" stroke="currentColor" stroke-width="${iconSet.strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\n`;
  }
}
for (const [file, content] of Object.entries(outputs)) {
  const target = argumentsGiven ? path.join(outDir, path.basename(file)) : path.join(repoRoot, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}
console.log(`wrote ${Object.keys(outputs).length} files`);
