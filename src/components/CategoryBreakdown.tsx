import { formatCurrency } from '../lib/expenses'

interface Props {
  items: { category: string; total: number }[]
  currency: string
}

export function CategoryBreakdown({ items, currency }: Props) {
  if (items.length === 0) return null
  const max = Math.max(...items.map((i) => i.total))

  return (
    <div className="space-y-3 rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
      <h2 className="text-sm font-medium text-neutral-400">Por categoría</h2>
      {items.map((item) => (
        <div key={item.category} className="space-y-1">
          <div className="flex justify-between text-sm">
            <span>{item.category}</span>
            <span className="tabular-nums text-neutral-400">{formatCurrency(item.total, currency)}</span>
          </div>
          <div className="h-2 rounded-full bg-neutral-800">
            <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${(item.total / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}
