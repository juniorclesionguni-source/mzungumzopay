import { describe, it, expect, beforeEach } from 'vitest'
import { render, act } from '@testing-library/react'
import { WalletProvider, useWallet, convert } from './WalletContext'
import { seedBalances } from '../data/mockData'
import type { ReactNode } from 'react'

// ── Helpers ────────────────────────────────────────────────────────────────

function renderWallet() {
  let wallet!: ReturnType<typeof useWallet>

  function Harness() {
    wallet = useWallet()
    return null
  }

  render(
    <WalletProvider>
      <Harness />
    </WalletProvider>
  )

  return { get: () => wallet }
}

function Wrapper({ children }: { children: ReactNode }) {
  return <WalletProvider>{children}</WalletProvider>
}
Wrapper

beforeEach(() => {
  localStorage.clear()
})

// ── convert() ──────────────────────────────────────────────────────────────

describe('convert()', () => {
  it('MZN→MZN is identity', () => {
    expect(convert(100, 'MZN', 'MZN')).toBeCloseTo(100)
  })

  it('MZN→USD uses rate 63.9', () => {
    // 63.9 MZN = 1 USD
    expect(convert(63.9, 'MZN', 'USD')).toBeCloseTo(1, 5)
  })

  it('USD→MZN uses rate 63.9', () => {
    expect(convert(1, 'USD', 'MZN')).toBeCloseTo(63.9, 5)
  })

  it('ZAR→MZN uses rate 3.45', () => {
    expect(convert(1, 'ZAR', 'MZN')).toBeCloseTo(3.45, 5)
  })

  it('USD→ZAR cross-rate', () => {
    // 1 USD = 63.9 MZN = 63.9/3.45 ZAR ≈ 18.522
    expect(convert(1, 'USD', 'ZAR')).toBeCloseTo(63.9 / 3.45, 4)
  })

  it('returns 0 for NaN input', () => {
    expect(convert(NaN, 'MZN', 'USD')).toBe(0)
  })
})

// ── sendMoney ──────────────────────────────────────────────────────────────

describe('sendMoney', () => {
  it('deducts amount from balance', () => {
    const { get } = renderWallet()
    act(() => get().sendMoney({ party: 'Test', amount: 500, currency: 'MZN' }))
    expect(get().balances.MZN).toBeCloseTo(seedBalances.MZN - 500)
  })

  it('adds a sent transaction', () => {
    const { get } = renderWallet()
    act(() => get().sendMoney({ party: 'Ana', amount: 200, currency: 'MZN', note: 'jantar' }))
    const tx = get().transactions[0]
    expect(tx.type).toBe('sent')
    expect(tx.party).toBe('Ana')
    expect(tx.amount).toBe(200)
    expect(tx.note).toBe('jantar')
  })

  it('stores contactId on transaction when provided', () => {
    const { get } = renderWallet()
    act(() => get().sendMoney({ party: 'Rui', amount: 100, currency: 'MZN', contactId: 'c-005' }))
    expect(get().transactions[0].contactId).toBe('c-005')
  })

  it('rejects amount of 0', () => {
    const { get } = renderWallet()
    const before = get().balances.MZN
    act(() => get().sendMoney({ party: 'Test', amount: 0, currency: 'MZN' }))
    expect(get().balances.MZN).toBe(before)
    expect(get().transactions[0].type).not.toBe('sent')
  })

  it('rejects negative amount', () => {
    const { get } = renderWallet()
    const before = get().balances.MZN
    act(() => get().sendMoney({ party: 'Test', amount: -100, currency: 'MZN' }))
    expect(get().balances.MZN).toBe(before)
  })

  it('rejects amount exceeding balance', () => {
    const { get } = renderWallet()
    const before = get().balances.MZN
    act(() => get().sendMoney({ party: 'Test', amount: before + 1, currency: 'MZN' }))
    expect(get().balances.MZN).toBe(before)
  })

  it('rejects NaN amount', () => {
    const { get } = renderWallet()
    const before = get().balances.MZN
    act(() => get().sendMoney({ party: 'Test', amount: NaN, currency: 'MZN' }))
    expect(get().balances.MZN).toBe(before)
  })
})

// ── payXitiqueContribution ─────────────────────────────────────────────────

describe('payXitiqueContribution', () => {
  // x-001: 4 members, m-1 and m-2 already paid, nextRecipientIndex=2
  it('marks member as paid', () => {
    const { get } = renderWallet()
    act(() => get().payXitiqueContribution('x-001', 'm-3'))
    const group = get().xitique.find((g) => g.id === 'x-001')!
    expect(group.members.find((m) => m.id === 'm-3')?.paid).toBe(true)
  })

  it('deducts contribution from balance', () => {
    const { get } = renderWallet()
    const before = get().balances.MZN
    act(() => get().payXitiqueContribution('x-001', 'm-3'))
    expect(get().balances.MZN).toBe(before - 1000)
  })

  it('does not re-pay an already-paid member', () => {
    const { get } = renderWallet()
    const before = get().balances.MZN
    act(() => get().payXitiqueContribution('x-001', 'm-1')) // m-1 already paid
    expect(get().balances.MZN).toBe(before) // no deduction
  })

  it('auto-advances round and resets paid when all members pay', () => {
    const { get } = renderWallet()
    // Pay the two remaining unpaid members (m-3, m-4)
    act(() => get().payXitiqueContribution('x-001', 'm-3'))
    act(() => get().payXitiqueContribution('x-001', 'm-4'))

    const group = get().xitique.find((g) => g.id === 'x-001')!
    // nextRecipientIndex advances: (2 + 1) % 4 = 3
    expect(group.nextRecipientIndex).toBe(3)
    // All members reset to unpaid
    expect(group.members.every((m) => !m.paid)).toBe(true)
  })

  it('adds a sent transaction for the contribution', () => {
    const { get } = renderWallet()
    const txsBefore = get().transactions.length
    act(() => get().payXitiqueContribution('x-001', 'm-3'))
    expect(get().transactions.length).toBe(txsBefore + 1)
    expect(get().transactions[0].type).toBe('sent')
    expect(get().transactions[0].amount).toBe(1000)
  })
})
