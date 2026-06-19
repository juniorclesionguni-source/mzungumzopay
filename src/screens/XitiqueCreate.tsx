import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ScreenHeader from '../components/ScreenHeader'
import { useWallet } from '../context/WalletContext'
import { useToast } from '../context/ToastContext'
import { useI18n } from '../context/LanguageContext'
import { vibrate } from '../utils/haptics'
import type { Currency, XitiqueMember } from '../types'

export default function XitiqueCreate() {
  const navigate = useNavigate()
  const { joinXitique } = useWallet()
  const { showToast } = useToast()
  const { t } = useI18n()

  const [name, setName] = useState('')
  const [contribution, setContribution] = useState('')
  const [currency, setCurrency] = useState<Currency>('MZN')
  const [frequency, setFrequency] = useState<'Semanal' | 'Mensal'>('Mensal')
  const [membersText, setMembersText] = useState('Maria Tembe')

  const amount = parseFloat(contribution) || 0
  const memberNames = membersText.split('\n').map((m) => m.trim()).filter(Boolean)
  const canCreate = name.trim() && amount > 0 && memberNames.length > 0

  function create() {
    const members: XitiqueMember[] = memberNames.map((n, i) => ({
      id: `m-${Date.now().toString(36)}-${i}`,
      name: n,
      paid: false,
    }))
    joinXitique({ name: name.trim(), contribution: amount, currency, frequency, nextRecipientIndex: 0, members })
    vibrate(60)
    showToast(t('xc_toast'))
    navigate('/xitique')
  }

  return (
    <div className="screen">
      <ScreenHeader title={t('xc_title')} />

      <div className="field">
        <label>{t('xc_name')}</label>
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('xc_name_ph')} />
      </div>

      <div className="field">
        <label>{t('xc_contribution')}</label>
        <input className="input" type="number" inputMode="decimal" value={contribution} onChange={(e) => setContribution(e.target.value)} placeholder="1000" />
      </div>

      <div className="field">
        <label>{t('xc_currency')}</label>
        <select className="select" value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
          <option value="MZN">MZN</option>
          <option value="USD">USD</option>
          <option value="ZAR">ZAR</option>
        </select>
      </div>

      <div className="field">
        <label>{t('xc_frequency')}</label>
        <select className="select" value={frequency} onChange={(e) => setFrequency(e.target.value as 'Semanal' | 'Mensal')}>
          <option value="Mensal">Mensal</option>
          <option value="Semanal">Semanal</option>
        </select>
      </div>

      <div className="field">
        <label>{t('xc_members')}</label>
        <textarea
          className="input"
          rows={4}
          value={membersText}
          onChange={(e) => setMembersText(e.target.value)}
          placeholder={'Maria Tembe\nFatima Nhantumbo'}
          style={{ resize: 'vertical' }}
        />
      </div>

      <button className="btn" disabled={!canCreate} onClick={create}>
        {t('xc_create')}
      </button>
    </div>
  )
}
