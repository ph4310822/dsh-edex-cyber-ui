# @danielng23/dsh-edex-cyber-ui

**DeepSeek Harness eDEX-UI shell plugin — CYBER theme** — a terminal-inspired
overlay for the DSH web GUI themed after a cyberpunk dashboard: neon
electric-blue `#27c2ff` accent on deep navy surfaces, chamfered corner-bracket
card frames, and a pulsing calendar.

![dsh-edex-cyber-ui screenshot](screenshot.png)

## Features

- **Left bar** — system overview + **SALES** (big number + bar chart) and
  **GOALS** (adjustable value with +/- controls + bar chart)
- **Right bar** — network status, the featured **CALENDAR** month-grid widget
  (copper pulsing selected date), and a **SUBSCRIPTIONS** growth line chart
- **Bottom-left** — filesystem browser: directory listing, file preview,
  storage bar, with folder/file SVG icons in the theme neon-blue
- **Bottom-right** — file preview pane (text, code, images) and a real host
  terminal
- **Terminal-styled composer** — flattened input capsule, neon-blue block
  caret, and a `~/<workspace>` path prompt at the left edge of the input area
- **Workspace-follow** — the dir panel and prompt track the active
  conversation's workspace
- **CYBER skin** — token overrides recolour the entire original UI to the
  neon-blue CYBER palette, without touching the user's theme preference

## Installation

From the harness checkout:

```sh
pnpm dsh plugin --profile web add @danielng23/dsh-edex-cyber-ui
```

## Packages

| Package | Host/Client | Description |
|---|---|---|
| `@danielng23/dsh-edex-cyber-ui` | — | Installable bundle (`cordis.patch.yml`) |
| `@danielng23/dsh-cyber-client-ui-edex` | client | The eDEX shell frame and all panels |
| `@danielng23/dsh-cyber-client-ui-theme-terminal` | client | Appearance → Terminal theme row |
| `@danielng23/dsh-cyber-host-system-metrics` | host | System telemetry RPC endpoints |

## License

MIT
