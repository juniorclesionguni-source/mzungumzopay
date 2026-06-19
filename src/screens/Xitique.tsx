import { useNavigate } from 'react-router-dom'
import { Plus, Users, ChevronRight } from 'lucide-react'
import { useWallet } from '../context/WalletContext'
import { useI18n } from '../context/LanguageContext'
import { formatAmount } from '../utils/format'
import EmptyState from '../components/EmptyState'

export default function Xitique() {
  const navigate = useNavigate()
  const { xitique } = useWallet()
  const { t } = useI18n()

  return (
    <div className="screen">
      <div className="row-between">
        <h1 style={{ fontSize: 20, fontWeight: 600 }}>{t('xitique_title')}</h1>
        <button className="icon-btn" onClick={() => navigate('/xitique/novo')} aria-label="Criar grupo">
          <Plus size={20} />
        </button>
      </div>
      <div className="muted">{t('xitique_subtitle')}</div>

      {xitique.length === 0 ? (
        <EmptyState
          icon={Users}
          title={t('xitique_empty_title')}
          subtitle={t('xitique_empty_sub')}
          action={{ label: t('xitique_empty_action'), to: '/xitique/novo' }}
        />
      ) : (
        <div className="stack">
          {xitique.map((g) => {
            const paidCount = g.members.filter((m) => m.paid).length
            const recipient = g.members[g.nextRecipientIndex]
            return (
              <button
                key={g.id}
                className="list-row"
                onClick={() => navigate(`/xitique/${g.id}`)}
              >
                <span className="avatar-circle"><Users size={18} /></span>
                <div className="tx-main">
                  <div className="name">{g.name}</div>
                  <div className="meta">
                    {formatAmount(g.contribution, g.currency)} · {g.frequency} · {paidCount}/{g.members.length} {t('xitique_paid')}
                  </div>
                  {recipient && (
                    <span className="pill next" style={{ marginTop: 6 }}>
                      {t('xitique_next')} {recipient.name}
                    </span>
                  )}
                </div>
                <ChevronRight size={18} color="var(--text-muted)" />
              </button>
            )
          })}
        </div>
      )}

      <button className="btn ghost" onClick={() => navigate('/xitique/novo')}>
        <Plus size={18} /> {t('xitique_create')}
      </button>
    </div>
  )
}
