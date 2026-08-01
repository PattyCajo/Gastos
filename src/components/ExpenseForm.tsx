import { useState } from 'react'
import { format } from 'date-fns'
import { CATEGORIES, type Expense } from '../types'

interface Props {
  onAdd: (expense: Expense) => void
}

const today = () => format(new Date(), 'yyyy-MM-dd')

export function ExpenseForm({ onAdd }: Props) {
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(today)
  const [category, setCategory] = useState<string>(CATEGORIES[0])
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const value = Number(amount.replace(',', '.'))
    if (!Number.isFinite(value) || value <= 0) {
      setError('Ingresa un monto mayor a 0')
      return
    }
    onAdd({ id: crypto.randomUUID(), date, amount: Math.round(value * 100) / 100, category, note: note.trim() })
    setAmount('')
    setNote('')
    setError('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-2xl border border-neutral-800 bg-neutral-900 p-4 sm:grid-cols-[1fr_1fr_1fr_2fr_auto] sm:items-end"
    >
      <label className="text-sm">
        <span className="mb-1 block text-neutral-400">Monto</span>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          inputMode="decimal"
          placeholder="0.00"
          className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 outline-none placeholder:text-neutral-600 focus:border-indigo-500"
        />
      </label>

      <label className="text-sm">
        <span className="mb-1 block text-neutral-400">Fecha</span>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 outline-none focus:border-indigo-500"
        />
      </label>

      <label className="text-sm">
        <span className="mb-1 block text-neutral-400">Categoría</span>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 outline-none focus:border-indigo-500"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <label className="text-sm">
        <span className="mb-1 block text-neutral-400">Nota</span>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Opcional"
          className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 outline-none placeholder:text-neutral-600 focus:border-indigo-500"
        />
      </label>

      <button
        type="submit"
        className="rounded-lg bg-indigo-500 px-5 py-2 font-medium text-white transition hover:bg-indigo-400"
      >
        Agregar
      </button>

      {error && <p className="text-sm text-red-400 sm:col-span-5">{error}</p>}
    </form>
  )
}
