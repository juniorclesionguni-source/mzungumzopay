import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const DEMO_PIN = '1234'
const PIN_REQUIRED_KEY = 'mzungumzopay.pin.required'

interface PinContextValue {
  unlocked: boolean
  pinRequired: boolean
  unlock: (pin: string) => boolean
  lock: () => void
  togglePinRequired: () => void
}

const PinContext = createContext<PinContextValue | null>(null)

function loadPinRequired(): boolean {
  try {
    return localStorage.getItem(PIN_REQUIRED_KEY) !== 'false'
  } catch { return true }
}

export function PinProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false)
  const [pinRequired, setPinRequired] = useState(loadPinRequired)

  const unlock = useCallback((pin: string): boolean => {
    if (pin === DEMO_PIN) {
      setUnlocked(true)
      return true
    }
    return false
  }, [])

  const lock = useCallback(() => setUnlocked(false), [])

  const togglePinRequired = useCallback(() => {
    setPinRequired((v) => {
      const next = !v
      localStorage.setItem(PIN_REQUIRED_KEY, String(next))
      return next
    })
  }, [])

  const value = useMemo<PinContextValue>(
    () => ({ unlocked, pinRequired, unlock, lock, togglePinRequired }),
    [unlocked, pinRequired, unlock, lock, togglePinRequired],
  )

  return <PinContext.Provider value={value}>{children}</PinContext.Provider>
}

export function usePin(): PinContextValue {
  const ctx = useContext(PinContext)
  if (!ctx) throw new Error('usePin must be used within PinProvider')
  return ctx
}
