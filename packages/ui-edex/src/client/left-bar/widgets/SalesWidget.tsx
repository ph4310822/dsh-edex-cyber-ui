/**
 * SALES widget (replaces the cpu slot): the reference's sales metric card —
 * a big number with a bar chart, fed by live CPU/memory data as the metric
 * values.
 */
import type { LeftWidgetHooks } from '../../widgets/types.ts'
import css from './SalesWidget.module.css'

/** A small vertical bar chart. */
function Bars({ values, max = 100, height = 24 }: { values: readonly number[]; max?: number; height?: number }) {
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

/** SALES widget: big number + bar chart from live telemetry. */
export function SalesWidget({ usePanel }: LeftWidgetHooks) {
  const panel = usePanel(s => s)
  const cpuAvg = panel.cpuBusy.length > 0
    ? Math.round(panel.cpuBusy.reduce((a, b) => a + b, 0) / panel.cpuBusy.length)
    : 0
  const memGiB = panel.memoryUsedGiB.toFixed(1)
  return (
    <div className={css.panel}>
      <div className={css.value}>{cpuAvg}<span className={css.unit}>%</span></div>
      <div className={css.label}>CPU AVG</div>
      <Bars values={panel.cpuBusy.slice(0, 8)} />
      <div className={css.foot}>
        <span className={css.k}>MEM</span>
        <span className={css.v}>{memGiB} GiB</span>
      </div>
    </div>
  )
}