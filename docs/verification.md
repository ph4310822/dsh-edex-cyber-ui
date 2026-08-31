# Verification

Every CYBER variant change must pass these checks before a PR:

## Build

```sh
DSH_HARNESS=/path/to/deepseek-harness ./scripts/link-harness.sh
DSH_HARNESS=/path/to/deepseek-harness pnpm build
```

## Theme consistency

`scripts/verify-theme.mjs` checks the `--edex-*` palette tokens in
`EdexShell.module.css` against `analysis.json` (the single source of truth):

```sh
node scripts/verify-theme.mjs
```

## Runtime review (booted UI on 3084)

- `scripts/probe-review.mjs 3084 <variant-dir>` — console errors, computed
  theme tokens, per-panel border styles, workspace presence (sidebar /
  conversation / composer must be visible in the center, never occluded).
- `scripts/probe-animation.mjs 3084 <variant-dir>` — every shell animation
  must be running at the declared rate about its own pivot, within its
  container, with zero console errors.
- `scripts/record-gif.mjs 3084 <variant-dir>` — animated preview GIF.

The review verdict is written to `review.md` (PASS/FAIL); a FAIL is retried
up to 2 times and never shipped.
