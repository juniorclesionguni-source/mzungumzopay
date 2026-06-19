import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type {
  Balances,
  Contact,
  Currency,
  LinkedAccount,
  Transaction,
  User,
  XitiqueGroup,
} from '../types'
import {
  ratesToMZN,
  seedBalances,
  seedContacts,
  seedTransactions,
  seedUser,
  seedXitique,
} from '../data/mockData'

const STORAGE_KEY = 'mzungumzopay.state.v1'

interface PersistedState {
  user: User
  balances: Balances
  contacts: Contact[]
  transactions: Transaction[]
  xitique: XitiqueGroup[]
}

function defaultState(): PersistedState {
  return {
    user: structuredClone(seedUser),
    balances: structuredClone(seedBalances),
    contacts: structuredClone(seedContacts),
    transactions: structuredClone(seedTransactions),
    xitique: structuredClone(seedXitique),
  }
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as PersistedState
  } catch {
    // ignore corrupt storage
  }
  return defaultState()
}

interface WalletContextValue extends PersistedState {
  sendMoney: (input: {
    party: string
    amount: number
    currency: Currency
    note?: string
    contactId?: string
  }) => void
  receiveMoney: (input: {
    party: string
    amount: number
    currency: Currency
    note?: string
  }) => void
  joinXitique: (group: Omit<XitiqueGroup, 'id'>) => void
  payXitiqueContribution: (groupId: string, memberId: string) => void
  convertCurrency: (amount: number, from: Currency, to: Currency) => number
  toggleLinkedAccount: (account: LinkedAccount) => void
  resetDemoData: () => void
}

const WalletContext = createContext<WalletContextValue | null>(null)

function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

export function convert(amount: number, from: Currency, to: Currency): number {
  if (!Number.isFinite(amount)) return 0
  const inMzn = amount * ratesToMZN[from]
  return inMzn / ratesToMZN[to]
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const value = useMemo<WalletContextValue>(() => {
    return {
      ...state,
      sendMoney: ({ party, amount, currency, note, contactId }) =>
        setState((s) => {
          // Defensive guard — reject invalid / insufficient amounts
          if (!Number.isFinite(amount) || amount <= 0) return s
          if (amount > s.balances[currency]) return s
          return {
            ...s,
            balances: {
              ...s.balances,
              [currency]: s.balances[currency] - amount,
            },
            transactions: [
              {
                id: newId('t'),
                type: 'sent',
                party,
                amount,
                currency,
                date: new Date().toISOString(),
                note,
                contactId,
              },
              ...s.transactions,
            ],
          }
        }),
      receiveMoney: ({ party, amount, currency, note }) =>
        setState((s) => {
          if (!Number.isFinite(amount) || amount <= 0) return s
          return {
            ...s,
            balances: {
              ...s.balances,
              [currency]: s.balances[currency] + amount,
            },
            transactions: [
              {
                id: newId('t'),
                type: 'received',
                party,
                amount,
                currency,
                date: new Date().toISOString(),
                note,
              },
              ...s.transactions,
            ],
          }
        }),
      joinXitique: (group) =>
        setState((s) => ({
          ...s,
          xitique: [...s.xitique, { ...group, id: newId('x') }],
        })),
      payXitiqueContribution: (groupId, memberId) =>
        setState((s) => {
          const group = s.xitique.find((g) => g.id === groupId)
          if (!group) return s
          const member = group.members.find((m) => m.id === memberId)
          if (!member || member.paid) return s
          // Defensive: reject if insufficient balance
          if (group.contribution > s.balances[group.currency]) return s

          const updatedMembers = group.members.map((m) =>
            m.id === memberId ? { ...m, paid: true } : m,
          )
          const allPaid = updatedMembers.every((m) => m.paid)

          // When every member has paid, advance to next recipient and reset
          const nextMembers = allPaid
            ? updatedMembers.map((m) => ({ ...m, paid: false }))
            : updatedMembers
          const nextRecipientIndex = allPaid
            ? (group.nextRecipientIndex + 1) % group.members.length
            : group.nextRecipientIndex

          return {
            ...s,
            balances: {
              ...s.balances,
              [group.currency]: s.balances[group.currency] - group.contribution,
            },
            xitique: s.xitique.map((g) =>
              g.id !== groupId
                ? g
                : { ...g, members: nextMembers, nextRecipientIndex },
            ),
            transactions: [
              {
                id: newId('t'),
                type: 'sent',
                party: group.name,
                amount: group.contribution,
                currency: group.currency,
                date: new Date().toISOString(),
                note: 'Contribuição xitique',
              },
              ...s.transactions,
            ],
          }
        }),
      convertCurrency: (amount, from, to) => convert(amount, from, to),
      toggleLinkedAccount: (account) =>
        setState((s) => ({
          ...s,
          user: {
            ...s.user,
            linkedAccounts: {
              ...s.user.linkedAccounts,
              [account]: !s.user.linkedAccounts[account],
            },
          },
        })),
      resetDemoData: () => setState(defaultState()),
    }
  }, [state])

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
}

export function useWallet(): WalletContextValue {
  const ctx = useContext(WalletContext)
  if (!ctx) throw new Error('useWallet must be used within WalletProvider')
  return ctx
}
