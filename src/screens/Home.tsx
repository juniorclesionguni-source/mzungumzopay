import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Send,
  Download,
  Receipt,
  ArrowLeftRight,
  ArrowUpRight,
  ArrowDownLeft,
  Bell,
  Sun,
  Moon,
} from 'lucide-react'
import { useWallet } from '../context/WalletContext'
import { useTheme } from '../context/ThemeContext'
import type { Currency } from '../types'
import { formatAmount, formatDate } from '../utils/format'

const currencies: Currency[] = ['MZN', 'USD', 'ZAR']

const quickActions = [
  { label: 'Enviar', icon: Send, to: '/enviar' },
  { label: 'Receber', icon: Download, to: '/receber' },
  { label: 'Pagar', icon: Receipt, to: '/enviar' },
  { label: 'Câmbio', icon: ArrowLeftRight, to: '/cambio' },
]

export default function Home() {
  const navigate = useNavigate()
  const { user, balances, transactions } = useWallet()
  const { theme, toggleTheme } = useTheme()
  const [currency, setCurrency] = useState<Currency>('MZN')

  const recent = transactions.slice(0, 4)

  return (
    <div className="screen">
      <div className="row-between">
        <div>
          <div className="muted">Bem-vindo,</div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{user.name}</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className="icon-btn"
            aria-label="Alternar tema"
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="icon-btn" aria-label="Notificações">
            <Bell size={20} />
          </button>
        </div>
      </div>

      <div className="balance-card">
        <div className="label">Saldo disponível</div>
        <div className="amount">{formatAmount(balances[currency], currency)}</div>
        <div className="currency-tabs">
          {currencies.map((c) => (
            <button
              key={c}
              className={c === currency ? 'active' : ''}
              onClick={() => setCurrency(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="badges">
        {(Object.keys(user.linkedAccounts) as Array<keyof typeof user.linkedAccounts>).map(
          (acc) => (
            <span
              key={acc}
              className={`badge${user.linkedAccounts[acc] ? '' : ' off'}`}
            >
              <span className="dot" />
              {acc}
            </span>
          ),
        )}
      </div>

      <div className="quick-actions">
        {quickActions.map(({ label, icon: Icon, to }) => (
          <button key={label} className="quick-action" onClick={() => navigate(to)}>
            <span className="ic">
              <Icon size={20} />
            </span>
            {label}
          </button>
        ))}
      </div>

      <div className="section-title">
        Transações recentes
        <a onClick={() => navigate('/historico')}>Ver todas</a>
      </div>

      <div className="tx-list">
        {recent.length === 0 && <div className="empty">Sem transações ainda.</div>}
        {recent.map((tx) => (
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
