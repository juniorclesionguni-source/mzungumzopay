import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import { useWallet } from '../context/WalletContext'
import { useToast } from '../context/ToastContext'
import type { Contact, Currency } from '../types'
import { formatAmount, initials } from '../utils/format'

const currencies: Currency[] = ['MZN', 'USD', 'ZAR']

export default function Enviar() {
  const navigate = useNavigate()
  const { contacts, balances, sendMoney } = useWallet()
  const { showToast } = useToast()

  const [step, setStep] = useState(1)
  const [contact, setContact] = useState<Contact | null>(null)
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState<Currency>('MZN')
  const [note, setNote] = useState('')

  const numericAmount = parseFloat(amount) || 0
  const insufficient = numericAmount > balances[currency]
  const canContinueAmount = numericAmount > 0 && !insufficient

  function confirm() {
    if (!contact) return
    sendMoney({ party: contact.name, amount: numericAmount, currency, note: note || undefined })
    showToast(`${formatAmount(numericAmount, currency)} enviado a ${contact.name}`)
    navigate('/')
  }

  return (
    <div className="screen">
      <ScreenHeader title="Enviar Dinheiro" />

      <div className="steps">
        {[1, 2, 3].map((s) => (
          <div key={s} className={`step${step >= s ? ' active' : ''}`} />
        ))}
      </div>

      {step === 1 && (
        <>
          <div className="muted">Escolha o contacto</div>
          <div className="stack">
            {contacts.map((c) => (
              <button
                key={c.id}
                className={`list-row${contact?.id === c.id ? ' selected' : ''}`}
                onClick={() => {
                  setContact(c)
                  setStep(2)
                }}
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
                  className={c === currency ? 'active' : ''}
                  style={{
                    background: c === currency ? 'var(--primary)' : 'var(--surface-2)',
                    color: '#fff',
                  }}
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
            />
            <div className="muted" style={{ textAlign: 'center' }}>
              Saldo: {formatAmount(balances[currency], currency)}
            </div>
            {insufficient && (
              <div style={{ textAlign: 'center', color: 'var(--danger)', fontSize: 13, marginTop: 6 }}>
                Saldo insuficiente
              </div>
            )}
          </div>

          <div className="field">
            <label>Nota (opcional)</label>
            <input
              className="input"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ex: transporte"
            />
          </div>

          <button className="btn" disabled={!canContinueAmount} onClick={() => setStep(3)}>
            Continuar
          </button>
        </>
      )}

      {step === 3 && contact && (
        <>
          <div className="muted">Confirme a transferência</div>
          <div className="card stack">
            <div className="row-between">
              <span className="muted">Para</span>
              <span>{contact.name}</span>
            </div>
            <div className="row-between">
              <span className="muted">Telefone</span>
              <span>{contact.phone}</span>
            </div>
            <div className="row-between">
              <span className="muted">Valor</span>
              <span style={{ fontWeight: 700, fontSize: 18 }}>
                {formatAmount(numericAmount, currency)}
              </span>
            </div>
            {note && (
              <div className="row-between">
                <span className="muted">Nota</span>
                <span>{note}</span>
              </div>
            )}
          </div>

          <button className="btn" onClick={confirm}>
            <Check size={18} /> Confirmar e enviar
          </button>
          <button className="btn ghost" onClick={() => setStep(2)}>
            Voltar
          </button>
        </>
      )}
    </div>
  )
}
