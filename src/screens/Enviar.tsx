import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Search } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import { useWallet } from '../context/WalletContext'
import { useToast } from '../context/ToastContext'
import { useI18n } from '../context/LanguageContext'
import type { Contact, Currency } from '../types'
import { formatAmount, initials } from '../utils/format'
import { vibrate } from '../utils/haptics'

const currencies: Currency[] = ['MZN', 'USD', 'ZAR']

export default function Enviar() {
  const navigate = useNavigate()
  const { contacts, balances, sendMoney } = useWallet()
  const { showToast } = useToast()
  const { t } = useI18n()

  const [step, setStep] = useState(1)
  const [contact, setContact] = useState<Contact | null>(null)
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState<Currency>('MZN')
  const [note, setNote] = useState('')
  const [query, setQuery] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const numericAmount = Math.round((parseFloat(amount) || 0) * 100) / 100
  const insufficient = numericAmount > balances[currency]
  const canContinueAmount = numericAmount > 0 && !insufficient

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.phone.includes(query),
  )

  function confirm() {
    if (!contact || submitting) return
    setSubmitting(true)
    sendMoney({
      party: contact.name,
      amount: numericAmount,
      currency,
      note: note || undefined,
      contactId: contact.id,
    })
    vibrate([60, 30, 60])
    showToast(`${formatAmount(numericAmount, currency)} ${t('send_toast')} ${contact.name}`)
    navigate('/')
  }

  return (
    <div className="screen">
      <ScreenHeader title={t('send_title')} />

      <div className="steps">
        {[1, 2, 3].map((s) => (
          <div key={s} className={`step${step >= s ? ' active' : ''}`} />
        ))}
      </div>

      {step === 1 && (
        <>
          <div className="muted">{t('send_choose')}</div>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
            <input
              className="input"
              style={{ paddingLeft: 38 }}
              placeholder={t('send_search')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>
          <div className="stack">
            {filteredContacts.length === 0 && (
              <div className="empty">{t('send_no_contact')}</div>
            )}
            {filteredContacts.map((c) => (
              <button
                key={c.id}
                className={`list-row${contact?.id === c.id ? ' selected' : ''}`}
                onClick={() => { setContact(c); setStep(2) }}
              >
                <span className="avatar-circle">{initials(c.name)}</span>
                <div className="tx-main">
                  <div className="name">{c.name}</div>
                  <div className="meta">{c.phone}</div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      {step === 2 && contact && (
        <>
          <div className="list-row">
            <span className="avatar-circle">{initials(contact.name)}</span>
            <div className="tx-main">
              <div className="name">{contact.name}</div>
              <div className="meta">{contact.phone}</div>
            </div>
          </div>

          <div className="card">
            <div className="currency-tabs" style={{ justifyContent: 'center' }}>
              {currencies.map((c) => (
                <button
                  key={c}
                  aria-pressed={c === currency}
                  className={c === currency ? 'active' : ''}
                  style={{ background: c === currency ? 'var(--primary)' : 'var(--surface-2)', color: '#fff' }}
                  onClick={() => setCurrency(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <input
              className="amount-input"
              style={{ marginTop: 16 }}
              type="number"
              inputMode="decimal"
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              autoFocus
              min="0"
            />
            <div className="muted" style={{ textAlign: 'center' }}>
              {t('send_balance')} {formatAmount(balances[currency], currency)}
            </div>
            {numericAmount > 0 && insufficient && (
              <div style={{ textAlign: 'center', color: 'var(--danger)', fontSize: 13, marginTop: 6 }}>
                {t('send_insufficient')} {currency}
              </div>
            )}
            {numericAmount <= 0 && amount !== '' && (
              <div style={{ textAlign: 'center', color: 'var(--danger)', fontSize: 13, marginTop: 6 }}>
                {t('send_invalid')}
              </div>
            )}
          </div>

          <div className="field">
            <label>{t('send_note')}</label>
            <input
              className="input"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t('send_note_ph')}
            />
          </div>

          <button className="btn" disabled={!canContinueAmount} onClick={() => setStep(3)}>
            {t('send_continue')}
          </button>
        </>
      )}

      {step === 3 && contact && (
        <>
          <div className="muted">{t('send_confirm_title')}</div>
          <div className="card stack">
            <div className="row-between">
              <span className="muted">{t('send_to')}</span>
              <span>{contact.name}</span>
            </div>
            <div className="row-between">
              <span className="muted">{t('send_phone')}</span>
              <span>{contact.phone}</span>
            </div>
            <div className="row-between">
              <span className="muted">{t('send_value')}</span>
              <span style={{ fontWeight: 700, fontSize: 18 }}>{formatAmount(numericAmount, currency)}</span>
            </div>
            {note && (
              <div className="row-between">
                <span className="muted">{t('send_note_label')}</span>
                <span>{note}</span>
              </div>
            )}
          </div>

          <button className="btn" disabled={submitting} onClick={confirm}>
            <Check size={18} /> {t('send_confirm_btn')}
          </button>
          <button className="btn ghost" onClick={() => setStep(2)}>
            {t('send_back')}
          </button>
        </>
      )}
    </div>
  )
}
