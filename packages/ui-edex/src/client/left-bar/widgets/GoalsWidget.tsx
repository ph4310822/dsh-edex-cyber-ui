/**
 * GOALS widget (replaces the processes slot): the reference's goals metric
 * card — a value with +/- controls and a bar chart, fed by live top-processes
 * data (task count / CPU as the goal figure).
 */
import { useState } from 'react'
import type { LeftWidgetHooks } from '../../widgets/types.ts'
import css from './GoalsWidget.module.css'

/** A small vertical bar chart. */
function Bars({ values, max = 100, height = 22 }: { values: readonly number[]; max?: number; height?: number }) {
  const n = Math.max(1, values.length)
  return (
    <div className={css.bars} style={{ height }}>
      {Array.from({ length: n }, (_, i) => {
        const v = values[i] ?? 0
        const h = Math.min(1, Math.max(0, v / max)) * 100
        return (
          <div key={i} className={css.barCol} style={{ width: `${100 / n}%` }}>
            <div className={css.barFill} style={{ height: `${h}%` }} />
          </div>
        )
      })}
    </div>
  )
}

/** GOALS widget: adjustable goal value + bar chart. */
export function GoalsWidget({ usePanel }: LeftWidgetHooks) {
  const panel = usePanel(s => s)
  const [goal, setGoal] = useState(() => Math.round(panel.tasks / 10) * 10)
  const memPct = panel.memoryTotalGiB > 0 ? Math.round((panel.memoryUsedGiB / panel.memoryTotalGiB) * 100) : 0
  return (
    <div className={css.panel}>
      <div className={css.head}>
        <span className={css.label}>GOAL</span>
        <span className={css.value}>{goal}<span className={css.unit}>%</span></span>
        <div className={css.controls}>
          <button type="button" className={css.ctl} onClick={() => setGoal(g => Math.max(0, g - 10))} aria-label="Decrease">−</button>
          <button type="button" className={css.ctl} onClick={() => setGoal(g => Math.min(100, g + 10))} aria-label="Increase">+</button>
        </div>
      </div>
      <Bars values={[memPct, goal].map(v => Math.min(100, v))} />
      <div className={css.foot}>
        <span className={css.k}>TASKS</span>
        <span className={css.v}>{panel.tasks}</span>
      </div>
    </div>
  )
}