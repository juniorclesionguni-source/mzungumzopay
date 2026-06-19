import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowUpRight, ArrowDownLeft, Share2, Copy, Check, RotateCcw } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import { useWallet } from '../context/WalletContext'
import { useI18n } from '../context/LanguageContext'
import { formatAmount, formatDate } from '../utils/format'

export default function TransacaoDetalhe() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { transactions, contacts } = useWallet()
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)

  const tx = transactions.find((tx2) => tx2.id === id)

  if (!tx) {
    return (
      <div className="screen">
        <ScreenHeader title={t('td_title')} />
        <div className="empty">{t('td_not_found')}</div>
      </div>
    )
  }

  const contact = tx.contactId ? contacts.find((c) => c.id === tx.contactId) : undefined

  const text = `MzungumzoPay — ${tx.type === 'sent' ? t('td_sent') : t('td_received')}\n${t('send_value')}: ${formatAmount(tx.amount, tx.currency)}\n${t('td_party')}: ${tx.party}\n${t('td_date')}: ${formatDate(tx.date)}${tx.note ? `\n${t('td_note')}: ${tx.note}` : ''}\nRef: ${tx.id}`

  function share() {
    if (navigator.share) {
      navigator.share({ title: 'Comprovativo MzungumzoPay', text }).catch(() => {})
    } else {
      navigator.clipboard?.writeText(text).catch(() => {})
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }
  }

  function repeat() {
    navigate('/enviar', { state: contact ? { contactId: contact.id } : undefined })
  }

  return (
    <div className="screen">
      <ScreenHeader title={t('td_title')} />

      <div style={{ textAlign: 'center', padding: '8px 0 16px' }}>
        <div
          className={`tx-avatar ${tx.type}`}
          style={{ width: 64, height: 64, margin: '0 auto 12px', borderRadius: 20 }}
        >
          {tx.type === 'sent' ? <ArrowUpRight size={28} /> : <ArrowDownLeft size={28} />}
        </div>
        <div className={`tx-amount ${tx.type}`} style={{ fontSize: 32, fontWeight: 700 }}>
          {tx.type === 'sent' ? '-' : '+'}{formatAmount(tx.amount, tx.currency)}
        </div>
        <div className="muted" style={{ marginTop: 4 }}>
          {tx.type === 'sent' ? t('td_sent') : t('td_received')}
        </div>
      </div>

      <div className="card stack">
        <div className="row-between">
          <span className="muted">{t('td_party')}</span>
          <span>{tx.party}</span>
        </div>
        <div className="row-between">
          <span className="muted">{t('td_date')}</span>
          <span>{formatDate(tx.date)}</span>
        </div>
        {tx.note && (
          <div className="row-between">
            <span className="muted">{t('td_note')}</span>
            <span>{tx.note}</span>
          </div>
        )}
        <div className="row-between">
          <span className="muted">{t('td_ref')}</span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', wordBreak: 'break-all' }}>{tx.id}</span>
        </div>
      </div>

      {tx.type === 'sent' && (
        <button className="btn ghost" onClick={repeat}>
          <RotateCcw size={18} /> {t('td_repeat')}
        </button>
      )}

      <button className="btn ghost" onClick={share}>
        {copied ? <Check size={18} /> : <Share2 size={18} />}
        {copied ? t('td_copied') : 'share' in navigator ? t('td_share') : t('td_copy')}
        {!('share' in navigator) && !copied && <Copy size={16} style={{ marginLeft: 4 }} />}
      </button>
    </div>
  )
}
