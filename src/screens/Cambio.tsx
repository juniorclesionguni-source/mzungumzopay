import { useState } from 'react'
import { ArrowDownUp } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import { convert } from '../context/WalletContext'
import type { Currency } from '../types'
import { ratesToMZN } from '../data/mockData'
import { formatAmount } from '../utils/format'

const currencies: Currency[] = ['MZN', 'USD', 'ZAR']

export default function Cambio() {
  const [amount, setAmount] = useState('100')
  const [from, setFrom] = useState<Currency>('USD')
  const [to, setTo] = useState<Currency>('MZN')
  const [result, setResult] = useState<number | null>(null)

  const numericAmount = parseFloat(amount) || 0

  function swap() {
    setFrom(to)
    setTo(from)
    setResult(null)
  }

  function doConvert() {
    setResult(convert(numericAmount, from, to))
  }

  return (
    <div className="screen">
      <ScreenHeader title="Câmbio" />

      <div className="field">
        <label>Montante</label>
        <input
          className="input"
          type="number"
          inputMode="decimal"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value)
            setResult(null)
          }}
        />
      </div>

      <div className="field">
        <label>De</label>
        <select
          className="select"
          value={from}
          onChange={(e) => {
            setFrom(e.target.value as Currency)
            setResult(null)
          }}
        >
          {currencies.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button className="icon-btn" onClick={swap} aria-label="Trocar">
          <ArrowDownUp size={20} />
        </button>
      </div>

      <div className="field">
        <label>Para</label>
        <select
          className="select"
          value={to}
          onChange={(e) => {
            setTo(e.target.value as Currency)
            setResult(null)
          }}
        >
          {currencies.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <button className="btn" onClick={doConvert}>
        Converter
      </button>

      {result !== null && (
        <div className="balance-card">
          <div className="label">{formatAmount(numericAmount, from)} equivale a</div>
          <div className="amount">{formatAmount(result, to)}</div>
        </div>
      )}

      <div className="card">
        <div className="muted" style={{ marginBottom: 8 }}>
          Taxas de referência (1 unidade → MZN)
        </div>
        {currencies
          .filter((c) => c !== 'MZN')
          .map((c) => (
            <div className="row-between" key={c} style={{ padding: '4px 0' }}>
              <span>1 {c}</span>
              <span>{formatAmount(ratesToMZN[c], 'MZN')}</span>
            </div>
          ))}
      </div>
    </div>
  )
}
