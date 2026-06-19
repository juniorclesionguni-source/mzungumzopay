import { NavLink } from 'react-router-dom'
import { Home, Users, Clock, User } from 'lucide-react'
import { useI18n } from '../context/LanguageContext'

export default function BottomNav() {
  const { t } = useI18n()

  const items = [
    { to: '/', label: t('nav_home'), icon: Home, end: true },
    { to: '/xitique', label: t('nav_xitique'), icon: Users, end: false },
    { to: '/historico', label: t('nav_historico'), icon: Clock, end: false },
    { to: '/perfil', label: t('nav_perfil'), icon: User, end: false },
  ]

  return (
    <nav className="bottom-nav">
      {items.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
        >
          <Icon size={22} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
