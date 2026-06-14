import { LogOut, RotateCcw, Phone, Moon, Sun } from 'lucide-react'
import { useWallet } from '../context/WalletContext'
import { useToast } from '../context/ToastContext'
import { useTheme } from '../context/ThemeContext'
import type { LinkedAccount } from '../types'
import { initials } from '../utils/format'

const APP_VERSION = '0.1.0 (MVP)'

export default function Perfil() {
  const { user, toggleLinkedAccount, resetDemoData } = useWallet()
  const { showToast } = useToast()
  const { theme, toggleTheme } = useTheme()

  const accounts = Object.keys(user.linkedAccounts) as LinkedAccount[]

  return (
    <div className="screen">
      <h1 style={{ fontSize: 20, fontWeight: 600 }}>Perfil</h1>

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

      <div className="section-title">Contas associadas</div>
      <div className="stack">
        {accounts.map((acc) => (
          <div className="list-row" key={acc}>
            <div className="tx-main">
              <div className="name">{acc}</div>
              <div className="meta">
                {user.linkedAccounts[acc] ? 'Associada' : 'Desativada'}
              </div>
            </div>
            <button
              className={`toggle${user.linkedAccounts[acc] ? ' on' : ''}`}
              onClick={() => toggleLinkedAccount(acc)}
              aria-label={`Alternar ${acc}`}
            >
              <span className="knob" />
            </button>
          </div>
        ))}
      </div>

      <div className="section-title">Aparência</div>
      <div className="list-row">
        <span className="avatar-circle">
          {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
        </span>
        <div className="tx-main">
          <div className="name">Modo {theme === 'dark' ? 'escuro' : 'claro'}</div>
          <div className="meta">Alternar entre tema claro e escuro</div>
        </div>
        <button
          className={`toggle${theme === 'dark' ? ' on' : ''}`}
          onClick={toggleTheme}
          aria-label="Alternar tema"
        >
          <span className="knob" />
        </button>
      </div>

      <div className="section-title">Aplicação</div>
      <div className="card row-between">
        <span className="muted">Versão</span>
        <span>{APP_VERSION}</span>
      </div>

      <button
        className="btn ghost"
        onClick={() => {
          resetDemoData()
          showToast('Dados de demonstração repostos')
        }}
      >
        <RotateCcw size={18} /> Repor dados de demonstração
      </button>

      <button className="btn danger" onClick={() => showToast('Sessão terminada (demo)')}>
        <LogOut size={18} /> Terminar sessão
      </button>
    </div>
  )
}
