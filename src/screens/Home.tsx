import { useEffect, useState } from 'react'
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
  Clock,
} from 'lucide-react'
import { useWallet } from '../context/WalletContext'
import { useTheme } from '../context/ThemeContext'
import { useI18n } from '../context/LanguageContext'
import type { Currency } from '../types'
import { formatAmount, formatDate } from '../utils/format'
import EmptyState from '../components/EmptyState'
import { SkeletonBalanceCard, SkeletonTxRow } from '../components/Skeleton'

const currencies: Currency[] = ['MZN', 'USD', 'ZAR']

export default function Home() {
  const navigate = useNavigate()
  const { user, balances, transactions } = useWallet()
  const { theme, toggleTheme } = useTheme()
  const { t } = useI18n()
  const [currency, setCurrency] = useState<Currency>('MZN')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const recent = transactions.slice(0, 4)

  const quickActions = [
    { label: t('qa_send'), icon: Send, to: '/enviar' },
    { label: t('qa_receive'), icon: Download, to: '/receber' },
    { label: t('qa_pay'), icon: Receipt, to: '/enviar' },
    { label: t('qa_exchange'), icon: ArrowLeftRight, to: '/cambio' },
  ]

  return (
    <div className="screen">
      <div className="row-between">
        <div>
          <div className="muted">{t('home_welcome')}</div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{user.name}</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="icon-btn" aria-label="Alternar tema" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="icon-btn" aria-label="Notificações">
            <Bell size={20} />
          </button>
        </div>
      </div>

      {loading ? (
        <SkeletonBalanceCard />
      ) : (
        <div className="balance-card">
          <div className="label">{t('home_balance')}</div>
          <div className="amount">{formatAmount(balances[currency], currency)}</div>
          <div className="currency-tabs">
            {currencies.map((c) => (
              <button
                key={c}
                aria-pressed={c === currency}
                className={c === currency ? 'active' : ''}
                onClick={() => setCurrency(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="badges">
        {(Object.keys(user.linkedAccounts) as Array<keyof typeof user.linkedAccounts>).map(
          (acc) => (
            <span key={acc} className={`badge${user.linkedAccounts[acc] ? '' : ' off'}`}>
              <span className="dot" />
              {acc}
            </span>
          ),
        )}
      </div>

      <div className="quick-actions">
        {quickActions.map(({ label, icon: Icon, to }) => (
          <button key={label} className="quick-action" onClick={() => navigate(to)}>
            <span className="ic"><Icon size={20} /></span>
            {label}
          </button>
        ))}
      </div>

      <div className="section-title">
        {t('home_recent')}
        <a onClick={() => navigate('/historico')} role="button" tabIndex={0}>{t('home_see_all')}</a>
      </div>

      {loading ? (
        <div className="tx-list">
          {[0, 1, 2].map((i) => <SkeletonTxRow key={i} />)}
        </div>
      ) : recent.length === 0 ? (
        <EmptyState
          icon={Clock}
          title={t('home_empty_title')}
          subtitle={t('home_empty_sub')}
          action={{ label: t('home_empty_action'), to: '/enviar' }}
        />
      ) : (
        <div className="tx-list">
          {recent.map((tx) => (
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
          ))}
        </div>
      )}
    </div>
  )
}
