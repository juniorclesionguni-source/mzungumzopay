import { useNavigate } from 'react-router-dom'
import { LogOut, RotateCcw, Phone, Moon, Sun, Info, Shield } from 'lucide-react'
import { useWallet } from '../context/WalletContext'
import { useToast } from '../context/ToastContext'
import { useTheme } from '../context/ThemeContext'
import { useI18n } from '../context/LanguageContext'
import { usePin } from '../context/PinContext'
import { initials } from '../utils/format'
import type { LinkedAccount } from '../types'

const APP_VERSION = '0.1.0 (MVP)'

export default function Perfil() {
  const navigate = useNavigate()
  const { user, toggleLinkedAccount, resetDemoData } = useWallet()
  const { showToast } = useToast()
  const { theme, toggleTheme } = useTheme()
  const { t, lang, setLang } = useI18n()
  const { pinRequired, togglePinRequired } = usePin()

  const accounts = Object.keys(user.linkedAccounts) as LinkedAccount[]

  return (
    <div className="screen">
      <h1 style={{ fontSize: 20, fontWeight: 600 }}>{t('perfil_title')}</h1>

      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span className="avatar-circle" style={{ width: 56, height: 56, fontSize: 18 }}>
          {initials(user.name)}
        </span>
        <div>
          <div style={{ fontWeight: 600, fontSize: 16 }}>{user.name}</div>
          <div className="muted" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Phone size={13} /> {user.phone}
          </div>
        </div>
      </div>

      <div className="section-title">{t('perfil_accounts')}</div>
      <div className="stack">
        {accounts.map((acc) => (
          <div className="list-row" key={acc}>
            <div className="tx-main">
              <div className="name">{acc}</div>
              <div className="meta">{user.linkedAccounts[acc] ? t('perfil_linked') : t('perfil_disabled')}</div>
            </div>
            <button
              className={`toggle${user.linkedAccounts[acc] ? ' on' : ''}`}
              onClick={() => toggleLinkedAccount(acc)}
              aria-pressed={user.linkedAccounts[acc]}
              aria-label={acc}
            >
              <span className="knob" />
            </button>
          </div>
        ))}
      </div>

      <div className="section-title">{t('perfil_appearance')}</div>

      {/* Theme toggle */}
      <div className="list-row">
        <span className="avatar-circle">
          {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
        </span>
        <div className="tx-main">
          <div className="name">{theme === 'dark' ? t('perfil_dark') : t('perfil_light')}</div>
          <div className="meta">{t('perfil_theme_sub')}</div>
        </div>
        <button className={`toggle${theme === 'dark' ? ' on' : ''}`} onClick={toggleTheme} aria-pressed={theme === 'dark'} aria-label={t('perfil_appearance')}>
          <span className="knob" />
        </button>
      </div>

      {/* Language toggle */}
      <div className="list-row">
        <span className="avatar-circle" style={{ fontSize: 13, fontWeight: 700 }}>
          {lang.toUpperCase()}
        </span>
        <div className="tx-main">
          <div className="name">{t('perfil_lang')}</div>
          <div className="meta">{t('perfil_lang_sub')}</div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {(['pt', 'en'] as const).map((l) => (
            <button
              key={l}
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              style={{
                padding: '5px 10px',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                background: lang === l ? 'var(--primary)' : 'var(--surface-2)',
                color: lang === l ? '#fff' : 'var(--text-muted)',
                border: '1px solid var(--border)',
              }}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* PIN toggle */}
      <div className="list-row">
        <span className="avatar-circle"><Shield size={18} /></span>
        <div className="tx-main">
          <div className="name">{t('perfil_pin')}</div>
          <div className="meta">{t('perfil_pin_sub')}</div>
        </div>
        <button className={`toggle${pinRequired ? ' on' : ''}`} onClick={togglePinRequired} aria-pressed={pinRequired} aria-label={t('perfil_pin')}>
          <span className="knob" />
        </button>
      </div>

      <div className="section-title">{t('perfil_app')}</div>
      <div className="card row-between">
        <span className="muted">{t('perfil_version')}</span>
        <span>{APP_VERSION}</span>
      </div>

      <button className="list-row" onClick={() => navigate('/sobre')}>
        <span className="avatar-circle"><Info size={18} /></span>
        <div className="tx-main">
          <div className="name">{t('perfil_sobre')}</div>
        </div>
      </button>

      <button
        className="btn ghost"
        onClick={() => { resetDemoData(); showToast(t('perfil_reset_toast')) }}
      >
        <RotateCcw size={18} /> {t('perfil_reset')}
      </button>

      <button className="btn danger" onClick={() => showToast(t('perfil_logout_toast'))}>
        <LogOut size={18} /> {t('perfil_logout')}
      </button>
    </div>
  )
}
