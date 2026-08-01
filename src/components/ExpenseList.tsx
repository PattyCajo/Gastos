import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import type { Expense } from '../types'
import { formatCurrency } from '../lib/expenses'

interface Props {
  expenses: Expense[]
  currency: string
  onDelete: (id: string) => void
}

export function ExpenseList({ expenses, currency, onDelete }: Props) {
  if (expenses.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-neutral-300 p-8 text-center text-sm text-neutral-500">
        Sin gastos en este periodo.
      </p>
    )
  }

  const ordered = [...expenses].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <ul className="divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
      {ordered.map((expense) => (
        <li key={expense.id} className="flex items-center gap-4 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{expense.note || expense.category}</p>
            <p className="text-sm text-neutral-500">
              {format(parseISO(expense.date), "d 'de' MMMM", { locale: es })} · {expense.category}
            </p>
          </div>
          <span className="font-semibold tabular-nums">{formatCurrency(expense.amount, currency)}</span>
          <button
            type="button"
            onClick={() => onDelete(expense.id)}
            aria-label={`Eliminar gasto ${expense.note || expense.category}`}
            className="rounded-lg px-2 py-1 text-neutral-400 transition hover:bg-red-50 hover:text-red-600"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}
