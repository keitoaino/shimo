# SegmentedControl

Two to five mutually exclusive views of the same content: Map / Radar / Statistics, Today / Week, list filters (All / Active / Done).

**States:** selected segment is an opaque `panel` chip lifted by `shadow-raised`, `ink` text at 600; others are `muted` text at 400 on a transparent segment. Track is `fill`, `radius-lg` outside, `radius-md` segments, 2px inset.

**Rules:** labels are one or two words, `control` text style. More than five options: use a list or a menu instead. Never mix icons and text in one control.

**Platforms:** iOS/macOS: native `Picker` with `.pickerStyle(.segmented)`, which already matches. Web: `role="tablist"` + `aria-selected`.
