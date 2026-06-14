import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ScreenHeader from '../components/ScreenHeader'
import { useWallet } from '../context/WalletContext'
import { useToast } from '../context/ToastContext'
import type { Currency, XitiqueMember } from '../types'

export default function XitiqueCreate() {
  const navigate = useNavigate()
  const { joinXitique } = useWallet()
  const { showToast } = useToast()

  const [name, setName] = useState('')
  const [contribution, setContribution] = useState('')
  const [currency, setCurrency] = useState<Currency>('MZN')
  const [frequency, setFrequency] = useState<'Semanal' | 'Mensal'>('Mensal')
  const [membersText, setMembersText] = useState('Clesio Antonio')

  const amount = parseFloat(contribution) || 0
  const memberNames = membersText
    .split('\n')
    .map((m) => m.trim())
    .filter(Boolean)
  const canCreate = name.trim() && amount > 0 && memberNames.length > 0

  function create() {
    const members: XitiqueMember[] = memberNames.map((n, i) => ({
      id: `m-${Date.now().toString(36)}-${i}`,
      name: n,
      paid: false,
    }))
    joinXitique({
      name: name.trim(),
      contribution: amount,
      currency,
      frequency,
      nextRecipientIndex: 0,
      members,
    })
    showToast('Grupo criado')
    navigate('/xitique')
  }

  return (
    <div className="screen">
      <ScreenHeader title="Novo Grupo" />

      <div className="field">
        <label>Nome do grupo</label>
        <input
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Xitique do bairro"
        />
      </div>

      <div className="field">
        <label>Contribuição</label>
        <input
          className="input"
          type="number"
          inputMode="decimal"
          value={contribution}
          onChange={(e) => setContribution(e.target.value)}
          placeholder="1000"
        />
      </div>

      <div className="field">
        <label>Moeda</label>
        <select
          className="select"
          value={currency}
          onChange={(e) => setCurrency(e.target.value as Currency)}
        >
          <option value="MZN">MZN</option>
          <option value="USD">USD</option>
          <option value="ZAR">ZAR</option>
        </select>
      </div>

      <div className="field">
        <label>Frequência</label>
        <select
          className="select"
          value={frequency}
          onChange={(e) => setFrequency(e.target.value as 'Semanal' | 'Mensal')}
        >
          <option value="Mensal">Mensal</option>
          <option value="Semanal">Semanal</option>
        </select>
      </div>

      <div className="field">
        <label>Membros (um por linha)</label>
        <textarea
          className="input"
          rows={4}
          value={membersText}
          onChange={(e) => setMembersText(e.target.value)}
          placeholder={'Clesio Antonio\nFatima Nhantumbo'}
          style={{ resize: 'vertical' }}
        />
      </div>

      <button className="btn" disabled={!canCreate} onClick={create}>
        Criar grupo
      </button>
    </div>
  )
}
