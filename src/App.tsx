import { Routes, Route } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import { useLocation } from 'react-router-dom'
import Home from './screens/Home'
import Enviar from './screens/Enviar'
import Receber from './screens/Receber'
import Xitique from './screens/Xitique'
import XitiqueDetail from './screens/XitiqueDetail'
import XitiqueCreate from './screens/XitiqueCreate'
import Cambio from './screens/Cambio'
import Historico from './screens/Historico'
import Perfil from './screens/Perfil'

// Bottom nav only on the main tab screens.
const navPaths = ['/', '/xitique', '/historico', '/perfil']

export default function App() {
  const location = useLocation()
  const showNav = navPaths.includes(location.pathname)

  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/enviar" element={<Enviar />} />
        <Route path="/receber" element={<Receber />} />
        <Route path="/xitique" element={<Xitique />} />
        <Route path="/xitique/novo" element={<XitiqueCreate />} />
        <Route path="/xitique/:id" element={<XitiqueDetail />} />
        <Route path="/cambio" element={<Cambio />} />
        <Route path="/historico" element={<Historico />} />
        <Route path="/perfil" element={<Perfil />} />
      </Routes>
      {showNav && <BottomNav />}
    </div>
  )
}
