import { useState } from 'react'
import { ArrowUpRight, ArrowDownLeft, Search, Clock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '../context/WalletContext'
import { useI18n } from '../context/LanguageContext'
import { formatAmount, formatDate, groupKey } from '../utils/format'
import type { TransactionType } from '../types'
import EmptyState from '../components/EmptyState'

type Filter = 'all' | TransactionType

export default function Historico() {
  const navigate = useNavigate()
  const { transactions } = useWallet()
  const { t } = useI18n()
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: t('hist_all') },
    { key: 'sent', label: t('hist_sent') },
    { key: 'received', label: t('hist_received') },
  ]

  const list = transactions.filter((tx) => {
    if (filter !== 'all' && tx.type !== filter) return false
    if (query) {
      const q = query.toLowerCase()
      return tx.party.toLowerCase().includes(q) || (tx.note ?? '').toLowerCase().includes(q)
    }
    return true
  })

  const groups: { key: string; ids: string[] }[] = []
  for (const tx of list) {
    const k = groupKey(tx.date)
    const existing = groups.find((g) => g.key === k)
    if (existing) existing.ids.push(tx.id)
    else groups.push({ key: k, ids: [tx.id] })
  }

  return (
    <div className="screen">
      <h1 style={{ fontSize: 20, fontWeight: 600 }}>{t('hist_title')}</h1>

      <div className="filter-tabs">
        {filters.map((f) => (
          <button
            key={f.key}
            aria-pressed={filter === f.key}
            className={filter === f.key ? 'active' : ''}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div style={{ position: 'relative' }}>
        <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
        <input
          className="input"
          style={{ paddingLeft: 38 }}
          placeholder={t('hist_search')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={Clock}
          title={t('hist_empty_title')}
          subtitle={query ? t('hist_empty_sub_query') : t('hist_empty_sub')}
          action={!query ? { label: t('hist_empty_action'), to: '/enviar' } : undefined}
        />
      ) : (
        groups.map((group) => (
          <div key={group.key}>
            <div className="section-title" style={{ marginBottom: 4 }}>{group.key}</div>
            <div className="tx-list">
              {group.ids.map((id) => {
                const tx = transactions.find((tx2) => tx2.id === id)!
                return (
                  <button
                    key={tx.id}
                    className="tx-row"
                    style={{ width: '100%', textAlign: 'left', background: 'none', cursor: 'pointer' }}
                    onClick={() => navigate(`/transacao/${tx.id}`)}
                  >
                    <div className={`tx-avatar ${tx.type}`}>
                      {tx.type === 'sent' ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
                    </div>
                    <div className="tx-main">
                      <div className="name">{tx.party}</div>
                      <div className="meta">
                        {formatDate(tx.date)}
                        {tx.note ? ` · ${tx.note}` : ''}
                      </div>
                    </div>
                    <div className={`tx-amount ${tx.type}`}>
                      {tx.type === 'sent' ? '-' : '+'}{formatAmount(tx.amount, tx.currency)}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        ))
      )}
    </div>
  )
}
