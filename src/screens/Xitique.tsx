import { useNavigate } from 'react-router-dom'
import { Plus, Users, ChevronRight } from 'lucide-react'
import { useWallet } from '../context/WalletContext'
import { formatAmount } from '../utils/format'

export default function Xitique() {
  const navigate = useNavigate()
  const { xitique } = useWallet()

  return (
    <div className="screen">
      <div className="row-between">
        <h1 style={{ fontSize: 20, fontWeight: 600 }}>Xitique Digital</h1>
        <button className="icon-btn" onClick={() => navigate('/xitique/novo')} aria-label="Criar grupo">
          <Plus size={20} />
        </button>
      </div>
      <div className="muted">Poupança rotativa com o seu grupo</div>

      <div className="stack">
        {xitique.length === 0 && <div className="empty">Ainda não tem grupos.</div>}
        {xitique.map((g) => {
          const paidCount = g.members.filter((m) => m.paid).length
          const recipient = g.members[g.nextRecipientIndex]
          return (
            <button
              key={g.id}
              className="list-row"
              onClick={() => navigate(`/xitique/${g.id}`)}
            >
              <span className="avatar-circle">
                <Users size={18} />
              </span>
              <div className="tx-main">
                <div className="name">{g.name}</div>
                <div className="meta">
                  {formatAmount(g.contribution, g.currency)} · {g.frequency} ·{' '}
                  {paidCount}/{g.members.length} pagos
                </div>
                {recipient && (
                  <span className="pill next" style={{ marginTop: 6 }}>
                    Próximo: {recipient.name}
                  </span>
                )}
              </div>
              <ChevronRight size={18} color="var(--text-muted)" />
            </button>
          )
        })}
      </div>

      <button className="btn ghost" onClick={() => navigate('/xitique/novo')}>
        <Plus size={18} /> Criar novo grupo
      </button>
    </div>
  )
}
