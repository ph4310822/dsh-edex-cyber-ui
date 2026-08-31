# CYBER Theme

This variant's visual language is derived from the **cyberpunk dashboard**
reference (`maxresdefault.jpg`) — a dark sci-fi HUD with a hero section and
metric cards. The full structured analysis lives in `analysis.json`.

## Palette

| Token | Hex | Role |
|---|---|---|
| `--edex-bg` | `#040a18` | deep navy-black canvas |
| `--edex-panel` | `#0b4c71` | shell panel surface (workspace matches) |
| `--edex-panel-2` | `#072a44` | card fill |
| `--edex-green` | `#27c2ff` | primary accent (titles, borders, charts) |
| `--edex-dim` | `#5a8da0` | secondary text/icons |
| `--edex-border` | `#2c5c77` | frame/dark border |
| `--edex-amber` | `#a94a3c` | copper secondary (active/selected) |
| `--edex-red` | `#e05a5a` | error |

## Border language

- **Cards**: chamfered **corner-bracket** frames — thin 1px neon-blue
  L-brackets at each corner (`--edex-green` with a subtle drop-shadow glow),
  deep blue card fill, 0px radius. Partial segments, not closed rectangles.
- **Dividers**: thin blue-gray 1px separators between grouped rows.
- **Active indicators**: copper-orange `#a94a3c` lines + moderate glow.
- **Frame**: the outer HUD boundary reads as the same corner-bracket language.

## Widget reconciliation

| Reference widget | Slot | Notes |
|---|---|---|
| SALES (big number + bar chart) | `cpu` | replaced `CpuWidget` |
| SUBSCRIPTIONS (line chart) | `traffic` | replaced `TrafficWidget` |
| GOALS (value + controls + bars) | `processes` | replaced `ProcessWidget` |
| CALENDAR (month grid) | `globe` | **featured** — replaced the WORLD VIEW globe |

## Workspace integration

The center region keeps the original DSH UI: its background tokens are set to
the `#0b4c71` panel surface (one surface with the bars), the `WidgetSection`
for the `center` slot is transparent/borderless, and the center container
carries the same card chrome — a 1px border + the neon-blue **CYBER
WORKSPACE** title bar strip (the workspace frame is inset by the 18px strip).
