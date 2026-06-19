import { useState } from 'react'
import { Delete } from 'lucide-react'
import { useI18n } from '../context/LanguageContext'
import { vibrate } from '../utils/haptics'

const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del']

// Stateful keypad component used in screens
interface KeypadUIProps {
  title?: string
  subtitle?: string
  onValidate: (pin: string) => boolean
  onSuccess: () => void
  onCancel?: () => void
}

export function PinKeypadUI({ title, subtitle, onValidate, onSuccess, onCancel }: KeypadUIProps) {
  const { t } = useI18n()
  const [entered, setEntered] = useState('')
  const [shake, setShake] = useState(false)
  const [hasError, setHasError] = useState(false)

  function handleKey(key: string) {
    if (hasError) { setHasError(false); setEntered('') }
    if (key === 'del') { setEntered((p) => p.slice(0, -1)); return }
    if (entered.length >= 4) return
    const next = entered + key
    setEntered(next)
    if (next.length === 4) {
      setTimeout(() => {
        const ok = onValidate(next)
        if (ok) {
          onSuccess()
        } else {
          vibrate([80, 40, 80])
          setHasError(true)
          setShake(true)
          setTimeout(() => setShake(false), 400)
          setEntered('')
        }
      }, 80)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, padding: '8px 0' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 18, fontWeight: 600 }}>{title ?? t('pin_title')}</div>
        {subtitle && <div className="muted" style={{ marginTop: 4 }}>{subtitle}</div>}
        {hasError && <div style={{ color: 'var(--danger)', fontSize: 13, marginTop: 4 }}>{t('pin_wrong')}</div>}
      </div>

      <div className={`pin-dots${shake ? ' pin-shake' : ''}`}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`pin-dot${entered.length > i ? ' filled' : ''}${hasError ? ' error' : ''}`}
          />
        ))}
      </div>

      <div className="pin-keypad" style={{ width: '100%' }}>
        {keys.map((k, idx) => {
          if (k === '') return <div key={idx} />
          if (k === 'del') {
            return (
              <button key="del" className="pin-key" onClick={() => handleKey('del')} aria-label={t('pin_delete')}>
                <Delete size={22} />
              </button>
            )
          }
          return (
            <button key={k} className="pin-key" onClick={() => handleKey(k)}>
              {k}
            </button>
          )
        })}
      </div>

      {onCancel && (
        <button className="btn ghost" style={{ width: '100%' }} onClick={onCancel}>
          {t('send_back')}
        </button>
      )}
    </div>
  )
}
