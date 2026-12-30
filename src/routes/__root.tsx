import {
  createRootRoute,
  Link,
  Outlet,
  useRouterState,
} from '@tanstack/react-router'
import { useEffect } from 'react'
import { Footer } from '../components/footer'
import { Header } from '../components/header'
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
    <SmoothScroll>
      <ContactProvider>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-grafite focus:px-5 focus:py-3 focus:text-papel"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          <Outlet />
        </main>
        <Footer />
        <RouteEffects />
      </ContactProvider>
    </SmoothScroll>
  )
}

/**
 * Depois de cada troca de página, o router já colocou a rolagem no lugar certo:
 * no topo numa página nova, ou onde a pessoa estava ao voltar. Aqui o Lenis
 * só se alinha a essa posição, e as animações de rolagem são recalculadas.
 */
function RouteEffects() {
  const lenis = useLenis()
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
  }, [pathname, hash, lenis])

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return null
}

function NotFound() {
  useDocumentMeta(
    'Página não encontrada | Lucas Fabri',
    'Essa página não existe. Os projetos do Lucas Fabri estão na página inicial.',
    { noindex: true },
  )
  return (
    <section className="shell flex min-h-[70svh] flex-col justify-center pt-28 pb-16">
      <h1 className="text-h1 font-extrabold">Essa página não existe.</h1>
      <p className="mt-4 max-w-[48ch] text-lead text-grafite-2">
        O link pode ter mudado. Os projetos estão na página inicial.
      </p>
      <Link to="/" className="btn btn-primary mt-8 self-start">
        Ir para o início
      </Link>
    </section>
  )
}
