import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function ScreenHeader({ title }: { title: string }) {
  const navigate = useNavigate()
  return (
    <div className="screen-header">
      <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Voltar">
        <ArrowLeft size={20} />
      </button>
      <h1>{title}</h1>
    </div>
  )
}
