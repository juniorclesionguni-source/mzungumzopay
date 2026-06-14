import { useParams } from 'react-router-dom'
import { Check, Crown } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import { useWallet } from '../context/WalletContext'
import { useToast } from '../context/ToastContext'
import { formatAmount, initials } from '../utils/format'

export default function XitiqueDetail() {
  const { id } = useParams()
  const { xitique, payXitiqueContribution } = useWallet()
  const { showToast } = useToast()

  const group = xitique.find((g) => g.id === id)

  if (!group) {
    return (
      <div className="screen">
        <ScreenHeader title="Grupo" />
        <div className="empty">Grupo não encontrado.</div>
      </div>
    )
  }

  const paidCount = group.members.filter((m) => m.paid).length
  const pot = group.contribution * group.members.length

  function pay(memberId: string, name: string) {
    payXitiqueContribution(group!.id, memberId)
    showToast(`Contribuição de ${name} registada`)
  }

  return (
    <div className="screen">
      <ScreenHeader title={group.name} />

      <div className="card stack">
        <div className="row-between">
          <span className="muted">Contribuição</span>
          <span>{formatAmount(group.contribution, group.currency)}</span>
        </div>
        <div className="row-between">
          <span className="muted">Frequência</span>
          <span>{group.frequency}</span>
        </div>
        <div className="row-between">
          <span className="muted">Total do bolo</span>
          <span style={{ fontWeight: 700 }}>{formatAmount(pot, group.currency)}</span>
        </div>
        <div className="row-between">
          <span className="muted">Pagamentos</span>
          <span>
            {paidCount}/{group.members.length}
          </span>
        </div>
      </div>

      <div className="section-title">Ordem de rotação</div>
      <div className="stack">
        {group.members.map((m, idx) => {
          const isNext = idx === group.nextRecipientIndex
          return (
            <div key={m.id} className={`list-row${isNext ? ' selected' : ''}`}>
              <span className="avatar-circle">{initials(m.name)}</span>
              <div className="tx-main">
                <div className="name">
                  {m.name}{' '}
                  {isNext && (
                    <Crown size={14} color="var(--accent)" style={{ verticalAlign: 'middle' }} />
                  )}
                </div>
                <div className="meta">
                  Posição {idx + 1}
                  {isNext ? ' · próximo a receber' : ''}
                </div>
              </div>
              {m.paid ? (
                <span className="pill" style={{ color: 'var(--success)' }}>
                  <Check size={12} style={{ verticalAlign: 'middle' }} /> Pago
                </span>
              ) : (
                <button
                  className="btn"
                  style={{ width: 'auto', padding: '8px 14px', fontSize: 13 }}
                  onClick={() => pay(m.id, m.name)}
                >
                  Marcar pago
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
