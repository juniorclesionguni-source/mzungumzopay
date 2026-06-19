import { Routes, Route, useLocation } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import { usePin } from './context/PinContext'
import LockScreen from './screens/LockScreen'
import Home from './screens/Home'
import Enviar from './screens/Enviar'
import Receber from './screens/Receber'
import Xitique from './screens/Xitique'
import XitiqueDetail from './screens/XitiqueDetail'
import XitiqueCreate from './screens/XitiqueCreate'
import Cambio from './screens/Cambio'
import Historico from './screens/Historico'
import Perfil from './screens/Perfil'
import TransacaoDetalhe from './screens/TransacaoDetalhe'
import Sobre from './screens/Sobre'

// Bottom nav only on the main tab screens.
const navPaths = ['/', '/xitique', '/historico', '/perfil']

export default function App() {
  const location = useLocation()
  const showNav = navPaths.includes(location.pathname)
  const { unlocked, pinRequired } = usePin()

  if (pinRequired && !unlocked) {
    return <LockScreen />
  }

  return (
    <div className="app-shell">
      {/* key forces remount on route change → re-fires screen-in animation */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/enviar" element={<Enviar />} />
        <Route path="/receber" element={<Receber />} />
        <Route path="/xitique" element={<Xitique />} />
        <Route path="/xitique/novo" element={<XitiqueCreate />} />
        <Route path="/xitique/:id" element={<XitiqueDetail />} />
        <Route path="/cambio" element={<Cambio />} />
        <Route path="/historico" element={<Historico />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/transacao/:id" element={<TransacaoDetalhe />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
      {showNav && <BottomNav />}
    </div>
  )
}
