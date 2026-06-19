import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Copy, Check } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import { useWallet } from '../context/WalletContext'
import { useToast } from '../context/ToastContext'
import { useI18n } from '../context/LanguageContext'

export default function Receber() {
  const { user } = useWallet()
  const { showToast } = useToast()
  const { t } = useI18n()
  const [amount, setAmount] = useState('')
  const [copied, setCopied] = useState(false)

  const numericAmount = parseFloat(amount) || 0
  const payLink = `mzungumzopay://pay?to=${user.id}&name=${encodeURIComponent(user.name)}${numericAmount > 0 ? `&amount=${numericAmount}&currency=MZN` : ''}`

  function copy() {
    navigator.clipboard?.writeText(payLink).catch(() => {})
    setCopied(true)
    showToast(t('receive_copied'))
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="screen">
      <ScreenHeader title={t('receive_title')} />

      <div className="muted" style={{ textAlign: 'center' }}>{t('receive_subtitle')}</div>

      <div className="qr-wrap">
        <QRCodeSVG value={payLink} size={208} level="M" />
      </div>

      <div style={{ textAlign: 'center' }}>
        <div style={{ fontWeight: 600 }}>{user.name}</div>
        <div className="muted">{user.phone}</div>
      </div>

      <div className="field">
        <label>{t('receive_amount')}</label>
        <input
          className="input"
          type="number"
          inputMode="decimal"
          placeholder="0 MT"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <button className="btn ghost" onClick={copy}>
        {copied ? <Check size={18} /> : <Copy size={18} />}
        {copied ? t('receive_copied') : t('receive_copy')}
      </button>
    </div>
  )
}
