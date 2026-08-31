/**
 * Left bar: a vertical stack of swappable system widgets — info
 * (clock/specs), CPU telemetry, and top processes. The composition lives in
 * the LEFT_WIDGETS registry below: add, remove, or reorder a widget by
 * editing one line (its implementation lives in its own folder under
 * widgets/), and every section shares the same chrome via WidgetSection.
 */
import type { LeftWidgetHooks, LeftWidgetSlot } from '../widgets/types.ts'
import { WidgetSection } from '../widgets/WidgetSection.tsx'
import { GoalsWidget } from './widgets/GoalsWidget.tsx'
import { InfoWidget } from './widgets/InfoWidget.tsx'
import { SalesWidget } from './widgets/SalesWidget.tsx'
import css from './LeftBar.module.css'

/** The left panel's widget composition (top to bottom). */
const LEFT_WIDGETS: LeftWidgetSlot[] = [
  { id: 'info', Component: InfoWidget },
  { id: 'cpu', title: 'SALES', Component: SalesWidget },
  { id: 'processes', title: 'GOALS', fill: true, Component: GoalsWidget },
]

/** The left column content (rendered inside the eDEX shell's left bar). */
export function LeftBar({ usePanel }: LeftWidgetHooks) {
  return (
    <div className={css.panel} data-testid="edex-left-bar">
      {LEFT_WIDGETS.map(widget => (
        <WidgetSection key={widget.id} slot={widget}>
          <widget.Component usePanel={usePanel} />
        </WidgetSection>
      ))}
    </div>
  )
}