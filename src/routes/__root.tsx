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

/** Volta ao topo ao trocar de página e recalcula as animações de rolagem */
function RouteEffects() {
  const lenis = useLenis()
  const { pathname, hash } = useRouterState({
    select: (s) => ({
      pathname: s.location.pathname,
      hash: s.location.hash,
    }),
  })

  useEffect(() => {
    if (!hash) lenis?.scrollTo(0, { immediate: true })
    const id = requestAnimationFrame(() => {
      lenis?.resize()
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
