# dsh-edex-cyber-ui

**DeepSeek Harness eDEX-UI shell plugin — CYBER theme** — a terminal-inspired
eDEX-UI overlay for the DSH web GUI, themed after a cyberpunk dashboard: deep
navy surfaces with a neon electric-blue `#27c2ff` accent and copper `#a94a3c`
secondary, chamfered corner-bracket card frames with a subtle glow, and a
pulsing calendar.

![theme preview](preview.gif)

![dsh-edex-cyber-ui screenshot](screenshot.png)

## Features

- **Left bar** — system overview: clock/specs, **SALES** (big number + bar
  chart from live CPU), and **GOALS** (adjustable goal value with +/- controls
  + bar chart)
- **Right bar** — network status, the featured **CALENDAR** widget (a month
  grid with prev/next arrows, weekday header, and a copper pulsing selected
  date), and a **SUBSCRIPTIONS** growth line chart
- **Bottom panel** — filesystem browser, file preview/editor, and a real host
  terminal, sharing the same corner-bracket card chrome
- **Terminal-styled composer** — flattened input capsule, neon-blue block
  caret, and a `~/<workspace>` path prompt at the left edge of the input area
- **Workspace-follow** — the dir panel and prompt track the active
  conversation's workspace
- **CYBER skin** — token overrides recolour the entire original UI:
  neon-blue accent, `#0b4c71` panel surface, chamfered corner-bracket borders
  with subtle `#27c2ff` glow

## Theme

| Token | Value |
|---|---|
| Accent | `#27c2ff` |
| Secondary | `#a94a3c` |
| Background | `#040a18` |
| Panel surface | `#0b4c71` |
| Border | `#2c5c77` |
| Text | `#ddf6ff` |
| Success | `#35c96a` |
| Error | `#e05a5a` |

Border language: thin neon-blue corner brackets at each card's corners
(partial segments, not closed rectangles), 0px radius, subtle glow.

## Installation

The plugin is published to npm as `@danielng23/dsh-edex-cyber-ui`. From the
harness checkout:

```sh
pnpm dsh plugin --profile web add @danielng23/dsh-edex-cyber-ui
pnpm dsh web   # serves the CYBER-themed shell over the default GUI
```

To run the local checkout instead of the npm release (for development), add
the bundle with a `file:` path:

```sh
pnpm dsh plugin --profile web add file:/path/to/dsh-edex-cyber-ui/packages/bundle
```

See [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md) for the full build, install,
and iteration workflow, and [WIDGETS.md](WIDGETS.md) for the shell-bar widget
architecture. The palette and border-language mapping is documented in
[THEME.md](THEME.md) and the verification workflow in [docs/verification.md](docs/verification.md), the reference analysis in `analysis.json` / `analysis.md`,
and the project history in [CHANGELOG.md](CHANGELOG.md).

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for the project layout, widget contract,
and the checks to run before a PR. `scripts/verify-theme.mjs` sanity-checks the
CSS palette against `analysis.json`:

```sh
node scripts/verify-theme.mjs
```

## Packages

| Package | Host/Client | Description |
|---|---|---|
| `packages/bundle` | — | Installable bundle (`cordis.patch.yml`) |
| `packages/ui-edex` | client | The eDEX shell frame and all panels (CYBER theme) |
| `packages/ui-theme-terminal` | client | Appearance → Terminal theme row |
| `packages/host/system-metrics` | host | System telemetry RPC + file read/write + `runCommand` shell execution |

## License

MIT

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for the project layout, widget contract,
and the checks to run before a PR. `scripts/verify-theme.mjs` sanity-checks the
CSS palette against `analysis.json`.
