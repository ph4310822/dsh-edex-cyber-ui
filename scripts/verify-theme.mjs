#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const analysis = JSON.parse(readFileSync(join(root, 'analysis.json'), 'utf8'))
const shellCss = readFileSync(join(root, 'packages/ui-edex/src/client/frame/EdexShell.module.css'), 'utf8')
const expectations = [
  ['--edex-green', analysis.theme.primaryAccent],
  ['--edex-panel', analysis.theme.panelTone],
  ['--edex-border', analysis.borderFeatures.frame.color],
]
let failures = 0
for (const [token, expected] of expectations) {
  const m = shellCss.match(new RegExp(`${token}:\\s*(#[0-9a-fA-F]{6})`))
  const actual = m ? m[1].toLowerCase() : null
  const ok = actual === expected.toLowerCase()
  if (!ok) failures += 1
  console.log(`${ok ? '✓' : '✗'} ${token}: ${actual} ${ok ? '=' : '≠'} analysis ${expected.toLowerCase()}`)
}
process.exit(failures === 0 ? 0 : 1)
