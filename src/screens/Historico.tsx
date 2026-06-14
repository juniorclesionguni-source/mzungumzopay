import { useState } from 'react'
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import { useWallet } from '../context/WalletContext'
import { formatAmount, formatDate } from '../utils/format'
import type { TransactionType } from '../types'

type Filter = 'all' | TransactionType

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'sent', label: 'Enviadas' },
  { key: 'received', label: 'Recebidas' },
]

export default function Historico() {
  const { transactions } = useWallet()
  const [filter, setFilter] = useState<Filter>('all')

  const list = transactions.filter((t) => filter === 'all' || t.type === filter)

  return (
    <div className="screen">
      <h1 style={{ fontSize: 20, fontWeight: 600 }}>Histórico</h1>

      <div className="filter-tabs">
        {filters.map((f) => (
          <button
            key={f.key}
            className={filter === f.key ? 'active' : ''}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="tx-list">
        {list.length === 0 && <div className="empty">Nenhuma transação.</div>}
        {list.map((tx) => (
          <div className="tx-row" key={tx.id}>
            <div className={`tx-avatar ${tx.type}`}>
              {tx.type === 'sent' ? (
                <ArrowUpRight size={20} />
              ) : (
                <ArrowDownLeft size={20} />
              )}
            </div>
            <div className="tx-main">
              <div className="name">{tx.party}</div>
              <div className="meta">
                {formatDate(tx.date)}
                {tx.note ? ` · ${tx.note}` : ''}
              </div>
            </div>
            <div className={`tx-amount ${tx.type}`}>
              {tx.type === 'sent' ? '-' : '+'}
              {formatAmount(tx.amount, tx.currency)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
