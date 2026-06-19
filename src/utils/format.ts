import type { Currency } from '../types'
import { currencySymbols } from '../data/mockData'

export function formatAmount(amount: number, currency: Currency): string {
  const formatted = amount.toLocaleString('pt-PT', {
    minimumFractionDigits: currency === 'MZN' ? 0 : 2,
    maximumFractionDigits: 2,
  })
  return `${formatted} ${currencySymbols[currency]}`
}

export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function groupKey(iso: string): string {
  const now = new Date()
  const d = new Date(iso)
  const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000)
  if (diffDays === 0) return 'Hoje'
  if (diffDays === 1) return 'Ontem'
  if (diffDays <= 7) return 'Esta semana'
  return d.toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' })
}
