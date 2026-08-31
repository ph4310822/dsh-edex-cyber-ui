/**
 * CALENDAR widget (featured): the reference's calendar card — month title
 * with prev/next arrows, weekday header, date grid, and a copper highlighted
 * selected date. A distinctive element with no existing eDEX counterpart, it
 * replaces the WORLD VIEW globe slot.
 */
import { useEffect, useState } from 'react'
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './CalendarWidget.module.css'

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

/** Build the date grid for a given month (6 rows, offset by first weekday). */
function gridFor(year: number, month: number): { day: number; today: boolean }[] {
  const first = new Date(year, month, 1).getDay()
  const days = new Date(year, month + 1, 0).getDate()
  const cells: { day: number; today: boolean }[] = []
  const now = new Date()
  for (let i = 0; i < 42; i++) {
    const day = i - first + 1
    cells.push({ day, today: day === now.getDate() && month === now.getMonth() && year === now.getFullYear() })
    if (day >= days) break
  }
  return cells.slice(0, 42)
}

/** CALENDAR widget: month calendar with copper selected-date highlight. */
export function CalendarWidget(_props: RightWidgetHooks) {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())
  const [selected, setSelected] = useState(now.getDate())
  useEffect(() => {
    // The widget mounts in the shell; re-derive the current date only once.
  }, [])
  const cells = gridFor(year, month)
  const shift = (delta: number): void => {
    const d = new Date(year, month + delta, 1)
    setYear(d.getFullYear())
    setMonth(d.getMonth())
  }
  return (
    <div className={css.panel} data-testid="edex-calendar">
      <div className={css.header}>
        <button type="button" className={css.arrow} onClick={() => shift(-1)} aria-label="Previous month">◂</button>
        <span className={css.title}>{MONTHS[month]} {year}</span>
        <button type="button" className={css.arrow} onClick={() => shift(1)} aria-label="Next month">▸</button>
      </div>
      <div className={css.week}>
        {WEEKDAYS.map((w, i) => <span key={i} className={css.wd}>{w}</span>)}
      </div>
      <div className={css.grid}>
        {cells.map((cell, i) => (
          <button
            key={i}
            type="button"
            className={`${css.day}${cell.day < 1 ? ` ${css.blank}` : ''}${cell.day === selected ? ` ${css.sel}` : ''}`}
            disabled={cell.day < 1}
            onClick={() => setSelected(cell.day)}
            data-calendar-day={cell.day > 0 ? cell.day : undefined}
          >
            {cell.day > 0 ? cell.day : ''}
          </button>
        ))}
      </div>
    </div>
  )
}
