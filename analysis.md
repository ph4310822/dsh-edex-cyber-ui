# Analysis — CYBER

**Reference**: `maxresdefault.jpg` — cyberpunk dashboard (dark sci-fi HUD with hero section, neon electric-blue + copper accents, chamfered panels, metric cards: sales bar chart, subscriptions line chart, calendar, goals)

## Theme Colors

| Token | Value | Notes |
|-------|-------|-------|
| Background | `#040a18` | deep navy-black |
| Panel tone | `#0b4c71` | deep blue panel surface |
| Primary accent | `#27c2ff` | neon electric blue — titles, buttons, borders, charts |
| Secondary accent | `#a94a3c` | copper-orange — secondary buttons, selected dates, active highlights |
| Text primary | `#ddf6ff` | pale cyan-white |
| Text secondary | `#9aa8b2` | muted blue-gray |
| Success | `#35c96a` | green |
| Warn | `#d6a34e` | amber |
| Error | `#e05a5a` | red |
| Glow | `#27c2ff` | neon blue glow |

## Border Language

- **Frame**: thin neon-blue hairline with **chamfered/beveled cut corners** and corner brackets (not a closed rectangle), 1px, subtle glow.
- **Cards**: each dashboard card has a thin neon-blue bracket frame with chamfered/beveled corners + corner-bracket decorations, 1px, `#27c2ff`, subtle glow, 0px radius, deep blue fill.
- **Dividers**: thin blue-gray 1px separators, no glow.
- **Inputs**: composer inherits the neon-blue hairline language.
- **Active indicators**: copper-orange `#a94a3c` lines with moderate glow.

## Layout & Key Elements

- **Top bar**: nav with brand/links/search.
- **Left bar**: SALES metric card (big number + bar chart), SUBSCRIPTIONS card (growth + line chart).
- **Right bar**: featured **CALENDAR** widget (month grid with selected-date copper highlight), GOALS card (value + +/- controls + bar chart).
- **Bottom bar**: status/footer.

## Widget Reconciliation

| Reference widget | eDEX slot | Match |
|------------------|-----------|-------|
| SALES (bar card) | `cpu` | partial |
| SUBSCRIPTIONS (line card) | `traffic` | partial |
| GOALS (bar card + controls) | `processes` | partial |
| **CALENDAR** | — | **no counterpart** |

**Featured widget**: CALENDAR — the month calendar with date grid and copper selected-date highlight, a distinctive element with no existing eDEX counterpart. It replaces the `WORLD VIEW` globe slot in the right bar.