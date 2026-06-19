import { Send, Users, ArrowLeftRight, QrCode } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import { useI18n } from '../context/LanguageContext'

const APP_VERSION = '0.1.0 (MVP)'

export default function Sobre() {
  const { t } = useI18n()

  const features = [
    { icon: Send, title: t('feat_send'), sub: t('feat_send_sub') },
    { icon: Users, title: t('feat_xitique'), sub: t('feat_xitique_sub') },
    { icon: ArrowLeftRight, title: t('feat_cambio'), sub: t('feat_cambio_sub') },
    { icon: QrCode, title: t('feat_qr'), sub: t('feat_qr_sub') },
  ]

  return (
    <div className="screen">
      <ScreenHeader title={t('sobre_title')} />

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '8px 0' }}>
        <div style={{
          width: 72, height: 72, borderRadius: 20,
          background: 'var(--primary)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, fontWeight: 700
        }}>
          MP
        </div>
        <div style={{ fontWeight: 700, fontSize: 20 }}>MzungumzoPay</div>
        <div className="muted">{t('sobre_tagline')}</div>
      </div>

      <div className="card stack">
        <div style={{ fontWeight: 600 }}>{t('sobre_problem_title')}</div>
        <div className="muted" style={{ fontSize: 14, lineHeight: 1.6 }}>{t('sobre_problem')}</div>
      </div>

      <div className="card stack">
        <div style={{ fontWeight: 600 }}>{t('sobre_solution_title')}</div>
        <div className="muted" style={{ fontSize: 14, lineHeight: 1.6 }}>{t('sobre_solution')}</div>
      </div>

      <div style={{ fontWeight: 600 }}>{t('sobre_features')}</div>
      <div className="card" style={{ padding: '4px 16px' }}>
        {features.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="sobre-feature">
            <span className="sobre-icon"><Icon size={18} /></span>
            <div>
              <div style={{ fontWeight: 500, fontSize: 14 }}>{title}</div>
              <div className="muted" style={{ fontSize: 12 }}>{sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card stack">
        <div style={{ fontWeight: 600 }}>{t('sobre_stack')}</div>
        <div className="muted" style={{ fontSize: 13 }}>{t('sobre_stack_detail')}</div>
      </div>

      <div className="card">
        <div className="muted" style={{ fontSize: 13, lineHeight: 1.6 }}>{t('sobre_mvp')}</div>
      </div>

      <div className="card row-between">
        <span className="muted">{t('sobre_version')}</span>
        <span>{APP_VERSION}</span>
      </div>
    </div>
  )
}
