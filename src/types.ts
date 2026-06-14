export type Currency = 'MZN' | 'USD' | 'ZAR'

export type LinkedAccount = 'M-Pesa' | 'mKesh'

export interface User {
  id: string
  name: string
  phone: string
  linkedAccounts: Record<LinkedAccount, boolean>
}

export interface Contact {
  id: string
  name: string
  phone: string
}

export type TransactionType = 'sent' | 'received'

export interface Transaction {
  id: string
  type: TransactionType
  // Counterparty name (recipient for sent, payer for received)
  party: string
  amount: number
  currency: Currency
  date: string // ISO string
  note?: string
}

export interface XitiqueMember {
  id: string
  name: string
  paid: boolean
}

export interface XitiqueGroup {
  id: string
  name: string
  contribution: number
  currency: Currency
  members: XitiqueMember[]
  // index into members for whoever receives the pot this round
  nextRecipientIndex: number
  frequency: 'Semanal' | 'Mensal'
}

export type Balances = Record<Currency, number>
