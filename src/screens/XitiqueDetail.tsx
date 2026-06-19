import { useParams } from 'react-router-dom'
import { Check, Crown } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import { useWallet } from '../context/WalletContext'
import { useToast } from '../context/ToastContext'
import { useI18n } from '../context/LanguageContext'
import { formatAmount, initials } from '../utils/format'
import { vibrate } from '../utils/haptics'

function nextPaymentEstimate(frequency: 'Semanal' | 'Mensal'): string {
  const d = new Date()
  if (frequency === 'Semanal') d.setDate(d.getDate() + 7)
  else d.setMonth(d.getMonth() + 1)
  return d.toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' })
}

export default function XitiqueDetail() {
  const { id } = useParams()
  const { xitique, payXitiqueContribution } = useWallet()
  const { showToast } = useToast()
  const { t } = useI18n()

  const group = xitique.find((g) => g.id === id)

  if (!group) {
    return (
      <div className="screen">
        <ScreenHeader title={t('xd_not_found')} />
        <div className="empty">{t('xd_not_found')}</div>
      </div>
    )
  }

  const paidCount = group.members.filter((m) => m.paid).length
  const total = group.members.length
  const pot = group.contribution * total
  const progress = total > 0 ? (paidCount / total) * 100 : 0

  function pay(memberId: string, name: string) {
    payXitiqueContribution(group!.id, memberId)
    vibrate(60)
    showToast(`${t('xd_toast')} ${name} ${t('xd_toast2')}`)
  }

  return (
    <div className="screen">
      <ScreenHeader title={group.name} />

      <div className="card stack">
        <div className="row-between">
          <span className="muted">{t('xd_contribution')}</span>
          <span>{formatAmount(group.contribution, group.currency)}</span>
        </div>
        <div className="row-between">
          <span className="muted">{t('xd_frequency')}</span>
          <span>{group.frequency}</span>
        </div>
        <div className="row-between">
          <span className="muted">{t('xd_pot')}</span>
          <span style={{ fontWeight: 700 }}>{formatAmount(pot, group.currency)}</span>
        </div>
        <div className="row-between">
          <span className="muted">{t('xd_payments')}</span>
          <span>{paidCount}/{total}</span>
        </div>

        <div>
          <div style={{ background: 'var(--border)', borderRadius: 999, height: 6, overflow: 'hidden' }}>
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                background: 'var(--success)',
                borderRadius: 999,
                transition: 'width 0.4s ease',
              }}
            />
          </div>
          <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
            {t('xd_next_payment')} {nextPaymentEstimate(group.frequency)}
          </div>
        </div>
      </div>

      <div className="section-title">{t('xd_rotation')}</div>
      <div className="stack">
        {group.members.map((m, idx) => {
          const isNext = idx === group.nextRecipientIndex
          return (
            <div key={m.id} className={`list-row${isNext ? ' selected' : ''}`}>
              <span className="avatar-circle">{initials(m.name)}</span>
              <div className="tx-main">
                <div className="name">
                  {m.name}{' '}
                  {isNext && <Crown size={14} color="var(--accent)" style={{ verticalAlign: 'middle' }} />}
                </div>
                <div className="meta">
                  {t('xd_position')} {idx + 1}{isNext ? ` ${t('xd_next_recipient')}` : ''}
                </div>
              </div>
              {m.paid ? (
                <span className="pill" style={{ color: 'var(--success)' }}>
                  <Check size={12} style={{ verticalAlign: 'middle' }} /> {t('xd_paid')}
                </span>
              ) : (
                <button
                  className="btn"
                  style={{ width: 'auto', padding: '8px 14px', fontSize: 13 }}
                  onClick={() => pay(m.id, m.name)}
                >
                  {t('xd_mark_paid')}
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
