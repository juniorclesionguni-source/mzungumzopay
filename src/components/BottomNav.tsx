import { NavLink } from 'react-router-dom'
import { Home, Users, Clock, User } from 'lucide-react'

const items = [
  { to: '/', label: 'Início', icon: Home, end: true },
  { to: '/xitique', label: 'Xitique', icon: Users, end: false },
  { to: '/historico', label: 'Histórico', icon: Clock, end: false },
  { to: '/perfil', label: 'Perfil', icon: User, end: false },
]

export default function BottomNav() {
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
