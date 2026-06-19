import type { LucideIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  subtitle?: string
  action?: { label: string; to: string }
}

export default function EmptyState({ icon: Icon, title, subtitle, action }: EmptyStateProps) {
  const navigate = useNavigate()
  return (
    <div className="empty-state">
      <span className="empty-state-icon">
        <Icon size={32} />
      </span>
      <div className="empty-state-title">{title}</div>
      {subtitle && <div className="empty-state-sub">{subtitle}</div>}
      {action && (
        <button className="btn" style={{ width: 'auto', padding: '10px 24px', marginTop: 4 }} onClick={() => navigate(action.to)}>
          {action.label}
        </button>
      )}
    </div>
  )
}
