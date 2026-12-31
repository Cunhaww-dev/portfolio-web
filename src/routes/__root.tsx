import {
  createRootRoute,
  Link,
  Outlet,
  useRouterState,
} from '@tanstack/react-router'
import { useEffect } from 'react'
import { Footer } from '../components/footer'
import { Header } from '../components/header'
import { SectionLink } from '../components/section-link'
import { LocaleProvider, useLocale, useT } from '../i18n/locale'
import { ScrollTrigger } from '../lib/gsap'
import { ContactProvider } from '../lib/modal-context'
import { SmoothScroll, useLenis } from '../lib/smooth-scroll'
import { useDocumentMeta } from '../lib/use-document-meta'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  return (
    <LocaleProvider>
      <SmoothScroll>
        <ContactProvider>
          <SkipLink />
          <Header />
          <main id="conteudo" tabIndex={-1} className="outline-none">
            <Outlet />
          </main>
          <Footer />
          <RouteEffects />
        </ContactProvider>
      </SmoothScroll>
    </LocaleProvider>
  )
}

function SkipLink() {
  const t = useT()
  return (
    <SectionLink
      to="conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-grafite focus:px-5 focus:py-3 focus:text-papel"
    >
      {t('Pular para o conteúdo', 'Skip to content')}
    </SectionLink>
  )
}

/**
 * Depois de cada troca de página, o router já colocou a rolagem no lugar certo:
 * no topo numa página nova, ou onde a pessoa estava ao voltar. Aqui o Lenis
 * só se alinha a essa posição, e as animações de rolagem são recalculadas.
 * A troca de idioma muda a altura dos textos, então também recalcula.
 */
function RouteEffects() {
  const lenis = useLenis()
  const { locale } = useLocale()
  const { pathname, hash } = useRouterState({
    select: (s) => ({
      pathname: s.location.pathname,
      hash: s.location.hash,
    }),
  })

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      lenis?.resize()
      lenis?.scrollTo(window.scrollY, { immediate: true, force: true })
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(id)
  }, [pathname, hash, lenis, locale])

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return null
}

function NotFound() {
  const t = useT()
  useDocumentMeta(
    t('Página não encontrada | Lucas Fabri', 'Page not found | Lucas Fabri'),
    t(
      'Essa página não existe. Os projetos do Lucas Fabri estão na página inicial.',
      'This page does not exist. Lucas Fabri’s projects are on the home page.',
    ),
    { noindex: true },
  )
  return (
    <section className="shell flex min-h-[70svh] flex-col justify-center pt-28 pb-16">
      <h1 className="text-h1 font-extrabold">
        {t('Essa página não existe.', 'This page does not exist.')}
      </h1>
      <p className="mt-4 max-w-[48ch] text-lead text-grafite-2">
        {t(
          'O link pode ter mudado. Os projetos estão na página inicial.',
          'The link may have changed. The projects are on the home page.',
        )}
      </p>
      <Link to="/" className="btn btn-primary mt-8 self-start">
        {t('Ir para o início', 'Go to the home page')}
      </Link>
    </section>
  )
}
