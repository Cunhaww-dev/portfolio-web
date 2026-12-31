import { useLocale } from '../i18n/locale'
import type { Locale } from '../i18n/locale'
import { gsap } from '../lib/gsap'

const options: { value: Locale; short: string; name: string }[] = [
  { value: 'pt', short: 'PT', name: 'Português' },
  { value: 'en', short: 'EN', name: 'English' },
]

/**
 * Troca o idioma do site inteiro. O conteúdo some e volta rápido,
 * para a troca não parecer um pulo. Com "menos movimento", troca direto.
 */
export function LanguageToggle({ className = '' }: { className?: string }) {
  const { locale, setLocale } = useLocale()

  function change(next: Locale) {
    if (next === locale) return
    const main = document.getElementById('conteudo')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!main || reduce) {
      setLocale(next)
      return
    }
    gsap.to(main, {
      autoAlpha: 0,
      duration: 0.16,
      ease: 'power1.in',
      onComplete: () => {
        setLocale(next)
        requestAnimationFrame(() =>
          gsap.to(main, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' }),
        )
      },
    })
  }

  return (
    <div
      role="group"
      aria-label={locale === 'pt' ? 'Idioma do site' : 'Site language'}
      className={`inline-flex rounded-full border border-linha bg-papel p-0.5 ${className}`}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.value === 'pt' ? 'pt-BR' : 'en'}
          aria-pressed={locale === option.value}
          title={option.name}
          onClick={() => change(option.value)}
          className={`min-h-9 min-w-10 rounded-full px-2.5 text-small font-bold transition-colors ${
            locale === option.value
              ? 'bg-grafite text-papel'
              : 'text-grafite-2 hover:text-grafite'
          }`}
        >
          <span aria-hidden="true">{option.short}</span>
          <span className="sr-only">{option.name}</span>
        </button>
      ))}
    </div>
  )
}
