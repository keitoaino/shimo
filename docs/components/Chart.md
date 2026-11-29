# Chart

How every chart in Shimo is drawn. Full rules in the Charts section of the brand book; this card shows the two forms most screens need: stacked bars for amounts per period, a line for a value over time.

**Anatomy:** a frost card with a `heading`-weight title, the headline number on the right (`value` style), a legend for two or more series, the plot, and a tooltip on hover. Axes and gridlines are quiet (`line` gridlines, `muted` 11px labels, a `muted` baseline); data marks carry the color.

**Marks:** a stacked bar is one shape: its very top and bottom are rounded (4px, `radius-sm`), the joins between sources inside it stay square with a 2px gap; never 3D or outlined; lines 2px, round joins, no dots except the hovered point (8px, `panel` ring).

**Color:** one series = `tint`. More series = `chart-1` … `chart-5` in that fixed order (they are the energy colors, so energy charts are automatically consistent). Never more than five: group the rest into "Other".

**Hover:** bars show a tooltip for the whole column; lines show a dashed crosshair, the point, and the value. On touch the same appears on tap.
