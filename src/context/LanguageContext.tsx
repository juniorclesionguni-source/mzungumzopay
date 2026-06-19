import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { pt, type I18nKey } from '../i18n/pt'
import { en } from '../i18n/en'

export type Lang = 'pt' | 'en'

const STORAGE_KEY = 'mzungumzopay.lang'
const dicts: Record<Lang, Record<I18nKey, string>> = { pt, en }

interface LanguageContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: I18nKey) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function loadLang(): Lang {
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    if (s === 'pt' || s === 'en') return s
  } catch { /* ignore */ }
  return 'pt'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(loadLang)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  const setLang = useCallback((l: Lang) => setLangState(l), [])

  const t = useCallback((key: I18nKey): string => dicts[lang][key] ?? dicts.pt[key], [lang])

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider')
  return ctx
}
