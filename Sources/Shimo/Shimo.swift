// Shimo — generated from tokens.json. Do not edit by hand.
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
        /// Page and window background behind everything: the map canvas edges, the HA view background, the macOS window body, the iOS grouped-list background.
        public static let background = Shimo.dynamic(light: .init(242, 245, 248, 1), dark: .init(16, 21, 27, 1))
        /// Opaque surface: dialogs, more-info popups, sheets, menus (mdc-theme-surface, ha-dialog-surface-background, wa-color-surface-raised), and card-background-color.
        public static let panel = Shimo.dynamic(light: .init(255, 255, 255, 1), dark: .init(25, 32, 42, 1))
        /// Translucent surfaces over content: cards (HA ha-card-background), the floating tab bar, side panels, toolbars.
        public static let frost = Shimo.dynamic(light: .init(255, 255, 255, 0.74), dark: .init(25, 32, 42, 0.72))
        /// 1px hairline border around frost surfaces, so they separate from busy content (maps, photos) without a heavy shadow.
        public static let frostLine = Shimo.dynamic(light: .init(24, 32, 42, 0.09), dark: .init(228, 233, 239, 0.1))
        /// Opaque dividers between list rows and table rules (HA divider-color in light; HA dark uses frost-line for dividers).
        public static let line = Shimo.dynamic(light: .init(224, 230, 237, 1), dark: .init(39, 48, 59, 1))
        /// Cool blue-gray that works in both themes: segmented-control track, secondary buttons, icon discs, inactive tiles, empty bar tracks.
        public static let fill = Shimo.dynamic(light: .init(120, 135, 155, 0.12), dark: .init(120, 135, 155, 0.12))
        /// Selected or pressed neutral: the active tab pill in the floating tab bar, pressed tiles, bar tracks on frost.
        public static let fillStrong = Shimo.dynamic(light: .init(120, 135, 155, 0.22), dark: .init(120, 135, 155, 0.22))
        /// Idle segments in energy rings and bars (no flow), placeholder icons.
        public static let idle = Shimo.dynamic(light: .init(120, 135, 155, 0.55), dark: .init(120, 135, 155, 0.55))
        /// The frost texture: 2px dots on a space-24 grid, faded out toward the edges, behind empty states only.
        public static let frostDot = Shimo.dynamic(light: .init(120, 135, 155, 0.3), dark: .init(151, 163, 177, 0.22))
        /// Backdrop behind modal dialogs and sheets.
        public static let scrim = Shimo.dynamic(light: .init(16, 21, 27, 0.32), dark: .init(16, 21, 27, 0.6))
        /// Primary text and icons on background, panel and frost (13:1 or better).
        public static let ink = Shimo.dynamic(light: .init(24, 32, 42, 1), dark: .init(228, 233, 239, 1))
        /// Secondary text and resting icons: meta lines, notes, units, inactive tab labels, section headings (HA secondary-text-color, state-icon-color, sidebar-text-color).
        public static let muted = Shimo.dynamic(light: .init(102, 113, 127, 1), dark: .init(151, 163, 177, 1))
        /// Disabled text and controls (muted at 45%, HA disabled-text-color).
        public static let disabled = Shimo.dynamic(light: .init(102, 113, 127, 0.45), dark: .init(151, 163, 177, 0.45))
        /// The interactive color (Apple system blue): selected tab icon and label, sliders, links, primary buttons, selection (HA primary-color, slider-color, mdc-theme-primary).
        public static let tint = Shimo.dynamic(light: .init(0, 122, 255, 1), dark: .init(10, 132, 255, 1))
        /// Background of info banners and selected rows (tint at 12 to 18%).
        public static let tintWash = Shimo.dynamic(light: .init(0, 122, 255, 0.12), dark: .init(10, 132, 255, 0.18))
        /// HA accent-color and state-icon-active-color: active state icons (light on, heating, door open), highlights.
        public static let accent = Shimo.dynamic(light: .init(240, 140, 0, 1), dark: .init(240, 140, 0, 1))
        /// Switch track when on (Apple system green, HA ha-switch-checked-*).
        public static let switchOn = Shimo.dynamic(light: .init(52, 199, 89, 1), dark: .init(48, 209, 88, 1))
        /// Unfilled part of sliders (HA slider-bar-color).
        public static let sliderTrack = Shimo.dynamic(light: .init(24, 32, 42, 0.18), dark: .init(228, 233, 239, 0.18))
        /// Positive / healthy state dots and badges: live feed, connected, complete.
        public static let live = Shimo.dynamic(light: .init(47, 158, 68, 1), dark: .init(81, 207, 102, 1))
        /// Error and threat states: alert badges, failed jobs, grid offline, destructive buttons.
        public static let alert = Shimo.dynamic(light: .init(224, 49, 49, 1), dark: .init(255, 77, 77, 1))
        /// Partial / attention states: partial warning, low battery, stalled job.
        public static let warning = Shimo.dynamic(light: .init(240, 140, 0, 1), dark: .init(255, 169, 77, 1))
        /// Paths and trails over maps or charts: tracks, history lines.
        public static let track = Shimo.dynamic(light: .init(194, 37, 92, 1), dark: .init(247, 131, 172, 1))
        /// Background of alert badges and rows (alert at 14%).
        public static let alertWash = Shimo.dynamic(light: .init(224, 49, 49, 0.14), dark: .init(255, 77, 77, 0.14))
        /// Background of warning badges (warning at 18%).
        public static let warningWash = Shimo.dynamic(light: .init(240, 140, 0, 0.18), dark: .init(255, 169, 77, 0.18))
        /// Background of positive badges and 'on' action tiles (live at 12%).
        public static let liveWash = Shimo.dynamic(light: .init(47, 158, 68, 0.12), dark: .init(81, 207, 102, 0.12))
        /// Level scale, empty end: battery, signal, fill bars at 0.
        public static let levelLow = Shimo.dynamic(light: .init(255, 69, 58, 1), dark: .init(255, 69, 58, 1))
        /// Level scale midpoint (35% by default).
        public static let levelMid = Shimo.dynamic(light: .init(255, 214, 10, 1), dark: .init(255, 214, 10, 1))
        /// Level scale, healthy end (70% and above by default).
        public static let levelHigh = Shimo.dynamic(light: .init(48, 209, 88, 1), dark: .init(48, 209, 88, 1))
        /// Map water and empty map ground.
        public static let mapSea = Shimo.dynamic(light: .init(249, 250, 251, 1), dark: .init(31, 50, 50, 1))
        /// Region borders on maps.
        public static let mapOutline = Shimo.dynamic(light: .init(73, 80, 87, 1), dark: .init(206, 212, 218, 1))
        /// Dimming veil over map areas outside the region of interest.
        public static let mapOutside = Shimo.dynamic(light: .init(33, 37, 41, 0.18), dark: .init(0, 0, 0, 0.4))
        /// Fill of map regions under an alert (alert at 20% light, 35% dark, no stroke).
        public static let mapRegionAlert = Shimo.dynamic(light: .init(224, 49, 49, 0.2), dark: .init(255, 77, 77, 0.35))
        /// Fill of map regions under a partial warning (warning at 20% / 35%, no stroke).
        public static let mapRegionWarning = Shimo.dynamic(light: .init(240, 140, 0, 0.2), dark: .init(255, 169, 77, 0.35))
        /// Solar production: energy ring, PV string bars and chips (HA energy-solar-color, Apple orange).
        public static let energySolar = Shimo.dynamic(light: .init(255, 159, 10, 1), dark: .init(255, 159, 10, 1))
        /// Grid import (HA energy-grid-consumption-color, Apple indigo).
        public static let energyGrid = Shimo.dynamic(light: .init(125, 122, 255, 1), dark: .init(125, 122, 255, 1))
        /// Grid export (HA energy-grid-return-color, Apple purple).
        public static let energyGridReturn = Shimo.dynamic(light: .init(191, 90, 242, 1), dark: .init(191, 90, 242, 1))
        /// Battery charging (HA energy-battery-in-color, deep blue).
        public static let energyBatteryIn = Shimo.dynamic(light: .init(46, 127, 168, 1), dark: .init(46, 127, 168, 1))
        /// Battery discharging (HA energy-battery-out-color, Apple cyan).
        public static let energyBatteryOut = Shimo.dynamic(light: .init(100, 210, 255, 1), dark: .init(100, 210, 255, 1))
        /// Bottom fade behind text on photos and camera images: transparent at the top to this at the bottom edge.
        public static let mediaScrim = Shimo.dynamic(light: .init(0, 0, 0, 0.65), dark: .init(0, 0, 0, 0.65))
        /// Primary text and active icons on photos (over media-scrim), in both themes.
        public static let onMedia = Shimo.dynamic(light: .init(255, 255, 255, 1), dark: .init(255, 255, 255, 1))
        /// Secondary text and resting icons on photos.
        public static let onMediaMuted = Shimo.dynamic(light: .init(255, 255, 255, 0.7), dark: .init(255, 255, 255, 0.7))
        /// Unimportant icons on photos (sensors that are off).
        public static let onMediaFaint = Shimo.dynamic(light: .init(255, 255, 255, 0.45), dark: .init(255, 255, 255, 0.45))
        /// Highlight on a camera or room card while motion is detected: a 2px inset edge plus a soft inner glow, fading in and out over 600ms.
        public static let motionGlow = Shimo.dynamic(light: .init(255, 214, 10, 0.55), dark: .init(255, 214, 10, 0.55))
        /// Heating icon animation, calm end (the flame when heating is on).
        public static let emberLow = Shimo.dynamic(light: .init(255, 152, 0, 1), dark: .init(255, 152, 0, 1))
        /// Heating icon animation, hot end; the flame pulses between ember-low and ember-high with a soft glow.
        public static let emberHigh = Shimo.dynamic(light: .init(255, 90, 31, 1), dark: .init(255, 90, 31, 1))
        /// Chart series 1 (first series).
        public static let chart1 = Shimo.dynamic(light: .init(255, 159, 10, 1), dark: .init(255, 159, 10, 1))
        /// Chart series 2 (second).
        public static let chart2 = Shimo.dynamic(light: .init(125, 122, 255, 1), dark: .init(125, 122, 255, 1))
        /// Chart series 3 (third).
        public static let chart3 = Shimo.dynamic(light: .init(100, 210, 255, 1), dark: .init(100, 210, 255, 1))
        /// Chart series 4 (fourth).
        public static let chart4 = Shimo.dynamic(light: .init(191, 90, 242, 1), dark: .init(191, 90, 242, 1))
        /// Chart series 5 (fifth).
        public static let chart5 = Shimo.dynamic(light: .init(46, 127, 168, 1), dark: .init(46, 127, 168, 1))
        /// Syntax highlighting (editor themes, code blocks): keywords, preprocessor directives, self/this.
        public static let codeKeyword = Shimo.dynamic(light: .init(162, 59, 196, 1), dark: .init(213, 140, 255, 1))
        /// Syntax highlighting: function and method names.
        public static let codeFunction = Shimo.dynamic(light: .init(0, 98, 204, 1), dark: .init(92, 173, 255, 1))
        /// Syntax highlighting: types, classes, constructors, enum variants.
        public static let codeType = Shimo.dynamic(light: .init(11, 114, 133, 1), dark: .init(100, 210, 255, 1))
        /// Syntax highlighting: strings and literal text.
        public static let codeString = Shimo.dynamic(light: .init(35, 122, 54, 1), dark: .init(127, 220, 143, 1))
        /// Syntax highlighting: numbers, booleans, constants, attributes.
        public static let codeNumber = Shimo.dynamic(light: .init(163, 83, 0, 1), dark: .init(255, 169, 77, 1))
        /// Syntax highlighting: object properties, fields, labels.
        public static let codeProperty = Shimo.dynamic(light: .init(82, 80, 207, 1), dark: .init(169, 167, 255, 1))
        /// Syntax highlighting: markup tags, string escapes, regular expressions.
        public static let codeTag = Shimo.dynamic(light: .init(194, 37, 92, 1), dark: .init(247, 131, 172, 1))
        /// Syntax highlighting: comments, drawn italic.
        public static let codeComment = Shimo.dynamic(light: .init(102, 113, 127, 1), dark: .init(151, 163, 177, 1))
    }

    public enum Spacing {
        public static let space2: CGFloat = 2
        public static let space4: CGFloat = 4
        public static let space6: CGFloat = 6
        public static let space8: CGFloat = 8
        public static let space10: CGFloat = 10
        public static let space12: CGFloat = 12
        public static let space14: CGFloat = 14
        public static let space24: CGFloat = 24
    }

    public enum Radius {
        public static let radiusXs: CGFloat = 2
        public static let radiusSm: CGFloat = 4
        public static let radiusMd: CGFloat = 6
        public static let radiusLg: CGFloat = 10
        public static let radiusXl: CGFloat = 12
        public static let radius2xl: CGFloat = 16
        public static let radiusPill: CGFloat = 999
    }

    public enum Typography {
        public static let value = Font.system(size: 20, weight: .medium).monospacedDigit()
        public static let valueSmall = Font.system(size: 18, weight: .medium).monospacedDigit()
        public static let title = Font.system(size: 16, weight: .semibold)
        public static let stat = Font.system(size: 15, weight: .semibold)
        public static let body = Font.system(size: 14, weight: .regular)
        public static let control = Font.system(size: 13, weight: .regular)
        public static let controlStrong = Font.system(size: 13, weight: .semibold)
        public static let label = Font.system(size: 13, weight: .medium)
        public static let meta = Font.system(size: 12.5, weight: .regular)
        public static let heading = Font.system(size: 12, weight: .semibold)
        public static let note = Font.system(size: 12, weight: .regular)
        public static let mapLabel = Font.system(size: 11.5, weight: .regular)
        public static let tag = Font.system(size: 11, weight: .regular)
        public static let tabLabel = Font.system(size: 10, weight: .medium)
    }

    public enum Layout {
        public static let panelWidth: CGFloat = 360
        public static let controlHeight: CGFloat = 32
        public static let controlHeightTouch: CGFloat = 44
        public static let tabbarHeight: CGFloat = 66
        public static let breakpointCompact: CGFloat = 820
        public static let viewBottomPadding: CGFloat = 112
        public static let frostBlur: CGFloat = 16
    }

    public enum Motion {
        /// Rings, bars and levels: cubic-bezier(.4, 0, .2, 1)
        public static let level = Animation.timingCurve(0.4, 0, 0.2, 1, duration: 0.8)
        public static let state = Animation.easeInOut(duration: 0.3)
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
