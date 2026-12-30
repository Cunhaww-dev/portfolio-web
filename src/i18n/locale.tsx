import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import type { ReactNode } from 'react'

export type Locale = 'pt' | 'en'

/** Um texto nas duas línguas */
export type Text = { pt: string; en: string }

const STORAGE_KEY = 'locale'

/**
 * O português é o padrão, inclusive para o Google, que lê o site em inglês.
 * O inglês aparece quando a pessoa escolhe no botão (fica salvo) ou quando
 * o link tem ?lang=en, que é o link para mandar a recrutador de fora.
 */
function initialLocale(): Locale {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'en' || fromUrl === 'pt') return fromUrl
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'en' || saved === 'pt') return saved
  return 'pt'
}

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
  }, [locale])

  return <LocaleContext value={{ locale, setLocale }}>{children}</LocaleContext>
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale precisa estar dentro do LocaleProvider')
  return ctx
}

/**
 * t('texto em português', 'text in English') para textos soltos no JSX,
 * e t(obj) para os textos que vêm dos arquivos de dados.
 */
export function useT() {
  const { locale } = useLocale()
  return useCallback(
    (pt: string | Text, en?: string) =>
      typeof pt === 'string' ? (locale === 'pt' ? pt : (en ?? pt)) : pt[locale],
    [locale],
  )
}

const months: Record<Locale, string[]> = {
  pt: [
    'jan',
    'fev',
    'mar',
    'abr',
    'mai',
    'jun',
    'jul',
    'ago',
    'set',
    'out',
    'nov',
    'dez',
  ],
  en: [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ],
}

/** '2026-12' vira 'dez 2026' ou 'Dec 2026' */
export function formatMonth(isoMonth: string, locale: Locale) {
  const [year, month] = isoMonth.split('-')
  return `${months[locale][Number(month) - 1]} ${year}`
}
