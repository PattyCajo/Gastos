import {
  eachDayOfInterval,
  eachMonthOfInterval,
  eachWeekOfInterval,
  endOfDay,
  endOfMonth,
  endOfWeek,
  format,
  isWithinInterval,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
  subWeeks,
} from 'date-fns'
import { es } from 'date-fns/locale'
import type { Expense, Period } from '../types'

const WEEK_OPTIONS = { locale: es, weekStartsOn: 1 } as const

export interface Bucket {
  key: string
  label: string
  start: Date
  end: Date
  total: number
}

export function currentRange(period: Period, reference = new Date()) {
  switch (period) {
    case 'daily':
      return { start: startOfDay(reference), end: endOfDay(reference) }
    case 'weekly':
      return { start: startOfWeek(reference, WEEK_OPTIONS), end: endOfWeek(reference, WEEK_OPTIONS) }
    case 'monthly':
      return { start: startOfMonth(reference), end: endOfMonth(reference) }
  }
}

export function rangeLabel(period: Period, reference = new Date()) {
  const { start, end } = currentRange(period, reference)
  switch (period) {
    case 'daily':
      return format(start, "EEEE d 'de' MMMM", { locale: es })
    case 'weekly':
      return `${format(start, 'd MMM', { locale: es })} – ${format(end, 'd MMM', { locale: es })}`
    case 'monthly':
      return format(start, 'MMMM yyyy', { locale: es })
  }
}

export function filterByRange(expenses: Expense[], start: Date, end: Date) {
  return expenses.filter((e) => isWithinInterval(parseISO(e.date), { start, end }))
}

export function sum(expenses: Expense[]) {
  return expenses.reduce((total, e) => total + e.amount, 0)
}

/** Últimos N periodos (incluyendo el actual) agregados para el gráfico. */
export function buildBuckets(expenses: Expense[], period: Period, count: number, reference = new Date()): Bucket[] {
  let intervals: Date[]
  if (period === 'daily') {
    intervals = eachDayOfInterval({ start: subDays(reference, count - 1), end: reference })
  } else if (period === 'weekly') {
    intervals = eachWeekOfInterval({ start: subWeeks(reference, count - 1), end: reference }, WEEK_OPTIONS)
  } else {
    intervals = eachMonthOfInterval({ start: subMonths(reference, count - 1), end: reference })
  }

  return intervals.map((date) => {
    const { start, end } = currentRange(period, date)
    const label =
      period === 'daily'
        ? format(start, 'd MMM', { locale: es })
        : period === 'weekly'
          ? format(start, "'sem' d MMM", { locale: es })
          : format(start, 'MMM yy', { locale: es })
    return {
      key: format(start, 'yyyy-MM-dd'),
      label,
      start,
      end,
      total: sum(filterByRange(expenses, start, end)),
    }
  })
}

export function totalsByCategory(expenses: Expense[]) {
  const map = new Map<string, number>()
  for (const e of expenses) map.set(e.category, (map.get(e.category) ?? 0) + e.amount)
  return [...map.entries()]
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total)
}

export const CURRENCIES = ['PEN', 'USD', 'EUR', 'MXN', 'COP', 'ARS', 'CLP'] as const

export function formatCurrency(value: number, currency = 'PEN') {
  return new Intl.NumberFormat('es', { style: 'currency', currency }).format(value)
}

export function isExpense(value: unknown): value is Expense {
  if (typeof value !== 'object' || value === null) return false
  const e = value as Record<string, unknown>
  return (
    typeof e.id === 'string' &&
    typeof e.date === 'string' &&
    typeof e.amount === 'number' &&
    typeof e.category === 'string' &&
    typeof e.note === 'string'
  )
}
