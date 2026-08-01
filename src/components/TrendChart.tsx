import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { Bucket } from '../lib/expenses'
import { formatCurrency } from '../lib/expenses'

interface Props {
  buckets: Bucket[]
  currency: string
}

export function TrendChart({ buckets, currency }: Props) {
  return (
    <div className="h-64 w-full rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={buckets} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
          <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} stroke="#a3a3a3" />
          <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#a3a3a3" width={60} />
          <Tooltip
            cursor={{ fill: '#ffffff10' }}
            contentStyle={{ background: '#171717', border: '1px solid #404040', borderRadius: 8, color: '#f5f5f5' }}
            labelStyle={{ color: '#a3a3a3' }}
            formatter={(value) => [formatCurrency(Number(value ?? 0), currency), 'Total']}
          />
          <Bar dataKey="total" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
