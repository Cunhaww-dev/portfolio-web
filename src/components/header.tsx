import { Link, useRouterState } from '@tanstack/react-router'
import { FileText, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { useT } from '../i18n/locale'
import { gsap } from '../lib/gsap'
import { useContact } from '../lib/modal-context'
import { ExternalLink } from './external-link'
import { GitHubIcon, LinkedInIcon } from './icons'
import { LanguageToggle } from './language-toggle'

export function Header() {
  const t = useT()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const { openContact, openResume } = useContact()

  const nav = [
    { to: '/vetinfo', label: 'VetInfo' },
    { to: '/sites', label: t('Sites', 'Websites') },
  ] as const

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fecha o menu quando a página muda
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Esc fecha o menu do celular, e a página de trás não rola
  useEffect(() => {
    if (!menuOpen) return
    document.documentElement.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const el = menuRef.current
    if (!el || !menuOpen) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    gsap.fromTo(
      el,
      { clipPath: 'inset(0 0 100% 0)' },
      { clipPath: 'inset(0 0 0% 0)', duration: 0.5, ease: 'expo.out' },
    )
    gsap.fromTo(
      el.querySelectorAll('[data-menu-item]'),
      { y: 16, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.05, delay: 0.08, duration: 0.4 },
    )
  }, [menuOpen])

  const solid = scrolled || menuOpen
  const navLink =
    'font-medium text-grafite-2 transition-colors hover:text-grafite'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-300 ${
        solid
          ? 'border-b border-linha bg-papel/90 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-3 md:h-18">
        <Link
          to="/"
          className="text-[1.0625rem] font-extrabold tracking-[-0.02em]"
        >
          Lucas Fabri
        </Link>

        <nav
          aria-label={t('Principal', 'Main')}
          className="hidden items-center gap-5 md:flex lg:gap-7"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={navLink}
              activeProps={{
                className:
                  'text-grafite underline decoration-marca decoration-[3px] underline-offset-[6px]',
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/" hash="trajetoria" className={navLink}>
            {t('Trajetória', 'Journey')}
          </Link>
          <button
            type="button"
            onClick={openResume}
            className="btn btn-ghost min-h-10 gap-2 px-4 py-2"
          >
            <FileText size={17} aria-hidden="true" />
            {t('Currículo', 'Resume')}
          </button>
          <button
            type="button"
            onClick={() => openContact()}
            className="btn btn-primary min-h-10 px-5 py-2"
          >
            {t('Contato', 'Contact')}
          </button>
          <LanguageToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="menu-celular"
            className="-mr-2 inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-semibold"
          >
            {menuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
            {menuOpen ? t('Fechar', 'Close') : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="menu-celular"
          ref={menuRef}
          className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-linha bg-papel md:hidden"
        >
          <nav
            aria-label={t('Menu do celular', 'Mobile menu')}
            className="shell flex flex-col py-6"
          >
            {[{ to: '/', label: t('Início', 'Home') }, ...nav].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                data-menu-item
                onClick={() => setMenuOpen(false)}
                className="border-b border-linha py-4 text-h3 font-bold"
                activeOptions={{ exact: true }}
                activeProps={{ className: 'text-musgo' }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/"
              hash="trajetoria"
              data-menu-item
              onClick={() => setMenuOpen(false)}
              className="border-b border-linha py-4 text-h3 font-bold"
            >
              {t('Trajetória', 'Journey')}
            </Link>

            <div data-menu-item className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  openContact()
                }}
                className="btn btn-primary w-full"
              >
                {t('Mandar uma mensagem', 'Send a message')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  openResume()
                }}
                className="btn btn-ghost w-full"
              >
                <FileText size={18} aria-hidden="true" />
                {t('Ver currículo', 'View resume')}
              </button>
              <div className="flex gap-3">
                <ExternalLink
                  href={profile.github}
                  className="btn btn-ghost flex-1"
                >
                  <GitHubIcon size={18} />
                  GitHub
                </ExternalLink>
                <ExternalLink
                  href={profile.linkedin}
                  className="btn btn-ghost flex-1"
                >
                  <LinkedInIcon size={18} />
                  LinkedIn
                </ExternalLink>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
