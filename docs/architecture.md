# Architecture

`dsh-edex-cyber-ui` overlays a themed eDEX-UI shell on the DeepSeek Harness
web GUI. The shell is a fixed full-viewport layer registered into the
`shell.overlay` list slot: an empty top panel, a left bar, a right bar, and a
bottom widget panel tile around the ORIGINAL UI, which is reshaped into the
center region (≈55% × 70%). The shell is purely additive.

## Data flow

- `packages/host/system-metrics` — a Host Remote serving `node:os` snapshots.
- `packages/ui-edex` — the browser half: `EdexShell` mounts the three bars.
- `packages/ui-theme-terminal` — registers the Appearance → Terminal theme row.

## Theming

One accent color (`ui-edex.themeColor`, default `#27c2ff`) derives the full
`--edex-*` palette via `paletteFor()`. The same palette feeds the token
override layer (`tokenOverridesFor()`) that recolors the workspace so it reads
as one surface with the shell panels.

## Widget replacement

This variant replaces: SALES → `cpu`, SUBSCRIPTIONS → `traffic`, GOALS → `processes`,
and the featured CALENDAR → `globe`.
