import { useMemo, useRef } from 'react'
import { CategoryBreakdown } from './components/CategoryBreakdown'
import { ExpenseForm } from './components/ExpenseForm'
import { ExpenseList } from './components/ExpenseList'
import { TrendChart } from './components/TrendChart'
import { useLocalStorage } from './hooks/useLocalStorage'
import {
  buildBuckets,
  currentRange,
  CURRENCIES,
  filterByRange,
  formatCurrency,
  isExpense,
  rangeLabel,
  sum,
  totalsByCategory,
} from './lib/expenses'
import type { Expense, Period } from './types'

const PERIODS: { value: Period; label: string; buckets: number }[] = [
  { value: 'daily', label: 'Diario', buckets: 14 },
  { value: 'weekly', label: 'Semanal', buckets: 8 },
  { value: 'monthly', label: 'Mensual', buckets: 6 },
]

export default function App() {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('gastos.expenses', [])
  const [period, setPeriod] = useLocalStorage<Period>('gastos.period', 'daily')
  const [currency, setCurrency] = useLocalStorage<string>('gastos.currency', 'PEN')
  const fileInput = useRef<HTMLInputElement>(null)

  const config = PERIODS.find((p) => p.value === period) ?? PERIODS[0]
  const { start, end } = useMemo(() => currentRange(period), [period])
  const inRange = useMemo(() => filterByRange(expenses, start, end), [expenses, start, end])
  const buckets = useMemo(() => buildBuckets(expenses, period, config.buckets), [expenses, period, config.buckets])
  const total = sum(inRange)
  const categories = useMemo(() => totalsByCategory(inRange), [inRange])
  const historicAverage = buckets.length > 0 ? buckets.reduce((acc, b) => acc + b.total, 0) / buckets.length : 0

  function addExpense(expense: Expense) {
    setExpenses((prev) => [expense, ...prev])
  }

  function deleteExpense(id: string) {
    setExpenses((prev) => prev.filter((e) => e.id !== id))
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(expenses, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `gastos-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function importJson(file: File) {
    try {
      const parsed: unknown = JSON.parse(await file.text())
      if (!Array.isArray(parsed) || !parsed.every(isExpense)) {
        window.alert('El archivo no tiene el formato esperado.')
        return
      }
      const existing = new Set(expenses.map((e) => e.id))
      setExpenses((prev) => [...parsed.filter((e) => !existing.has(e.id)), ...prev])
    } catch {
      window.alert('No se pudo leer el archivo.')
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Mis gastos</h1>
          <p className="text-sm text-neutral-400">Todo se guarda en tu navegador, sin cuentas ni servidores.</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            aria-label="Moneda"
            className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={exportJson}
            className="rounded-lg border border-neutral-700 px-3 py-2 transition hover:bg-neutral-800"
          >
            Exportar
          </button>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className="rounded-lg border border-neutral-700 px-3 py-2 transition hover:bg-neutral-800"
          >
            Importar
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) void importJson(file)
              e.target.value = ''
            }}
          />
        </div>
      </header>

      <ExpenseForm onAdd={addExpense} />

      <nav className="mt-8 inline-flex rounded-xl border border-neutral-800 bg-neutral-900 p-1">
        {PERIODS.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => setPeriod(p.value)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${
              period === p.value ? 'bg-indigo-500 text-white' : 'text-neutral-400 hover:bg-neutral-800'
            }`}
          >
            {p.label}
          </button>
        ))}
      </nav>

      <section className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
          <p className="text-sm text-neutral-400">Total del periodo</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{formatCurrency(total, currency)}</p>
          <p className="mt-1 text-sm text-neutral-400 first-letter:uppercase">{rangeLabel(period)}</p>
        </div>
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
          <p className="text-sm text-neutral-400">Promedio ({config.buckets} periodos)</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{formatCurrency(historicAverage, currency)}</p>
        </div>
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
          <p className="text-sm text-neutral-400">Registros</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{inRange.length}</p>
        </div>
      </section>

      <section className={`mt-4 grid gap-4 ${categories.length > 0 ? 'lg:grid-cols-[3fr_2fr]' : ''}`}>
        <TrendChart buckets={buckets} currency={currency} />
        <CategoryBreakdown items={categories} currency={currency} />
      </section>

      <section className="mt-4">
        <ExpenseList expenses={inRange} currency={currency} onDelete={deleteExpense} />
      </section>

      <footer className="mt-10 text-center text-xs text-neutral-500">
        {expenses.length} gasto(s) guardados · Total histórico {formatCurrency(sum(expenses), currency)}
      </footer>
    </div>
  )
}
