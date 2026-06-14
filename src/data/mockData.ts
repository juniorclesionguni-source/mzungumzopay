import type {
  Balances,
  Contact,
  Currency,
  Transaction,
  User,
  XitiqueGroup,
} from '../types'

export const seedUser: User = {
  id: 'u-001',
  name: 'Clesio Antonio',
  phone: '+258 84 123 4567',
  linkedAccounts: { 'M-Pesa': true, mKesh: true },
}

export const seedBalances: Balances = {
  MZN: 47350,
  USD: 312.5,
  ZAR: 1840,
}

// Fixed mock exchange rates expressed as: 1 unit of [from] = rate units of MZN.
// Conversions go through MZN as the pivot currency.
export const ratesToMZN: Record<Currency, number> = {
  MZN: 1,
  USD: 63.9,
  ZAR: 3.45,
}

export const currencySymbols: Record<Currency, string> = {
  MZN: 'MT',
  USD: '$',
  ZAR: 'R',
}

export const seedContacts: Contact[] = [
  { id: 'c-001', name: 'Anselmo Macuacua', phone: '+258 82 234 1100' },
  { id: 'c-002', name: 'Fatima Nhantumbo', phone: '+258 84 991 2031' },
  { id: 'c-003', name: 'Jorge Sitoe', phone: '+258 86 770 4412' },
  { id: 'c-004', name: 'Celia Mondlane', phone: '+258 83 442 8890' },
  { id: 'c-005', name: 'Rui Tembe', phone: '+258 87 119 0654' },
  { id: 'c-006', name: 'Ngozi Bila', phone: '+258 84 556 7723' },
]

export const seedTransactions: Transaction[] = [
  {
    id: 't-001',
    type: 'received',
    party: 'Fatima Nhantumbo',
    amount: 2500,
    currency: 'MZN',
    date: '2026-06-13T09:24:00.000Z',
    note: 'Reembolso almoço',
  },
  {
    id: 't-002',
    type: 'sent',
    party: 'Anselmo Macuacua',
    amount: 1200,
    currency: 'MZN',
    date: '2026-06-12T17:05:00.000Z',
    note: 'Transporte',
  },
  {
    id: 't-003',
    type: 'sent',
    party: 'EDM — Electricidade',
    amount: 850,
    currency: 'MZN',
    date: '2026-06-11T08:40:00.000Z',
    note: 'Conta de luz',
  },
  {
    id: 't-004',
    type: 'received',
    party: 'Jorge Sitoe',
    amount: 4000,
    currency: 'MZN',
    date: '2026-06-09T14:12:00.000Z',
  },
  {
    id: 't-005',
    type: 'sent',
    party: 'Celia Mondlane',
    amount: 600,
    currency: 'MZN',
    date: '2026-06-08T11:30:00.000Z',
    note: 'Xitique família',
  },
]

export const seedXitique: XitiqueGroup[] = [
  {
    id: 'x-001',
    name: 'Xitique Família',
    contribution: 1000,
    currency: 'MZN',
    frequency: 'Mensal',
    nextRecipientIndex: 2,
    members: [
      { id: 'm-1', name: 'Clesio Antonio', paid: true },
      { id: 'm-2', name: 'Fatima Nhantumbo', paid: true },
      { id: 'm-3', name: 'Anselmo Macuacua', paid: false },
      { id: 'm-4', name: 'Celia Mondlane', paid: false },
    ],
  },
  {
    id: 'x-002',
    name: 'Colegas do Trabalho',
    contribution: 2500,
    currency: 'MZN',
    frequency: 'Mensal',
    nextRecipientIndex: 0,
    members: [
      { id: 'm-5', name: 'Clesio Antonio', paid: false },
      { id: 'm-6', name: 'Jorge Sitoe', paid: true },
      { id: 'm-7', name: 'Rui Tembe', paid: false },
    ],
  },
]
