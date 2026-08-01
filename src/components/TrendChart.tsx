import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { Bucket } from '../lib/expenses'
import { formatCurrency } from '../lib/expenses'

interface Props {
  buckets: Bucket[]
  currency: string
}

export function TrendChart({ buckets, currency }: Props) {
  return (
    <div className="h-64 w-full rounded-2xl border border-neutral-200 bg-white p-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={buckets} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} stroke="#737373" />
          <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#737373" width={60} />
          <Tooltip
            cursor={{ fill: '#fafafa' }}
            formatter={(value) => [formatCurrency(Number(value ?? 0), currency), 'Total']}
          />
          <Bar dataKey="total" fill="#171717" radius={[6, 6, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
