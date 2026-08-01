export type Period = 'daily' | 'weekly' | 'monthly'

export interface Expense {
  id: string
  /** ISO date, formato yyyy-MM-dd */
  date: string
  amount: number
  category: string
  note: string
}

export const CATEGORIES = [
  'Comida',
  'Transporte',
  'Hogar',
  'Salud',
  'Ocio',
  'Educación',
  'Otros',
] as const
