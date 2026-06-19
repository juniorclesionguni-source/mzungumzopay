import { usePin } from '../context/PinContext'
import { useI18n } from '../context/LanguageContext'
import { PinKeypadUI } from '../components/PinKeypad'

export default function LockScreen() {
  const { unlock } = usePin()
  const { t } = useI18n()

  return (
    <div className="screen" style={{ justifyContent: 'center', minHeight: '100svh', padding: '40px 24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <div style={{
          width: 72, height: 72, borderRadius: 20,
          background: 'var(--primary)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, fontWeight: 700
        }}>
          MP
        </div>
        <div style={{ fontWeight: 700, fontSize: 20 }}>MzungumzoPay</div>
      </div>

      <PinKeypadUI
        title={t('pin_title')}
        subtitle={t('pin_subtitle')}
        onValidate={(pin) => unlock(pin)}
        onSuccess={() => { /* unlocked state already set in context */ }}
      />
    </div>
  )
}
