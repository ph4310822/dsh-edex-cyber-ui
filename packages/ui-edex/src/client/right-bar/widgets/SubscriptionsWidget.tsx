/**
 * SUBSCRIPTIONS widget (replaces the traffic slot): the reference's
 * subscriptions metric card — growth value + line chart, fed by live network
 * throughput history.
 */
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './SubscriptionsWidget.module.css'

/** Line chart for the subscriptions trend. */
function LineChart({ data }: { data: readonly number[] }) {
  const W = 200
  const H = 40
  const PAD = 2
  const toPoints = (series: readonly number[]): string => {
    const max = Math.max(1, ...series)
    return series
      .map((value, index) => {
        const x = series.length <= 1 ? 0 : (index / (series.length - 1)) * W
        const y = PAD + (1 - value / max) * (H - 2 * PAD)
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={css.chart} preserveAspectRatio="none" aria-hidden="true">
      <polyline points={toPoints(data)} fill="none" stroke="var(--edex-green)" strokeWidth="1.5" opacity="0.9" />
    </svg>
  )
}

/** SUBSCRIPTIONS widget: growth value + line chart. */
export function SubscriptionsWidget({ useNetwork }: RightWidgetHooks) {
  const network = useNetwork(s => s)
  const growth = network.downMbs > 1 ? `+${network.downMbs.toFixed(1)}%` : `${network.downMbs.toFixed(1)}%`
  return (
    <div className={css.panel}>
      <div className={css.value}>{growth}</div>
      <div className={css.label}>DOWNLINK</div>
      <LineChart data={network.downHistory} />
      <div className={css.foot}>
        <span className={css.k}>UP</span>
        <span className={css.v}>{network.upMbs.toFixed(2)} MB/s</span>
      </div>
    </div>
  )
}