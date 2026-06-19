import { describe, it, expect } from 'vitest'
import { formatAmount, initials, groupKey } from './format'

describe('formatAmount', () => {
  it('appends MZN symbol MT', () => {
    expect(formatAmount(1000, 'MZN')).toContain('MT')
    expect(formatAmount(1000, 'MZN')).toContain('1')
  })

  it('appends USD symbol $', () => {
    expect(formatAmount(50.5, 'USD')).toContain('$')
  })

  it('appends ZAR symbol R', () => {
    expect(formatAmount(100, 'ZAR')).toContain('R')
  })

  it('formats USD with 2 decimal places', () => {
    const result = formatAmount(10, 'USD')
    expect(result).toMatch(/10[,.]00/)
  })
})

describe('initials', () => {
  it('returns first letters of first two words', () => {
    expect(initials('Maria Tembe')).toBe('MT')
  })

  it('uppercases letters', () => {
    expect(initials('ana paula')).toBe('AP')
  })

  it('handles single name', () => {
    expect(initials('Jorge')).toBe('J')
  })

  it('uses only first two words when more are provided', () => {
    expect(initials('Ana Paula Mondlane')).toBe('AP')
  })

  it('handles extra spaces', () => {
    expect(initials('  Rui  Tembe  ')).toBe('RT')
  })
})

describe('groupKey', () => {
  it('returns Hoje for a date less than 24h ago', () => {
    const now = new Date().toISOString()
    expect(groupKey(now)).toBe('Hoje')
  })

  it('returns Ontem for ~30h ago', () => {
    const d = new Date(Date.now() - 30 * 3600 * 1000).toISOString()
    expect(groupKey(d)).toBe('Ontem')
  })

  it('returns Esta semana for 3 days ago', () => {
    const d = new Date(Date.now() - 3 * 86400 * 1000).toISOString()
    expect(groupKey(d)).toBe('Esta semana')
  })

  it('returns month/year string for dates older than 7 days', () => {
    const d = new Date(Date.now() - 30 * 86400 * 1000).toISOString()
    const result = groupKey(d)
    expect(result).not.toBe('Hoje')
    expect(result).not.toBe('Ontem')
    expect(result).not.toBe('Esta semana')
    expect(result.length).toBeGreaterThan(4)
  })
})
