import type { MouseEvent, ReactNode } from 'react'
import { useLenis } from '../lib/smooth-scroll'

type Props = {
  /** id da seção de destino, sem o # */
  to: string
  className?: string
  children: ReactNode
}

/**
 * Link para uma seção da mesma página.
 * Um <a href="#id"> comum cria uma entrada no histórico, e a restauração de
 * rolagem do router devolvia a página para cima no primeiro clique. Aqui a
 * rolagem é feita na mão e o foco vai para a seção, sem mexer na URL.
 */
export function SectionLink({ to, className, children }: Props) {
  const lenis = useLenis()

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById(to)
    if (!target) return
    event.preventDefault()

    const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop)
    const top =
      target.getBoundingClientRect().top + window.scrollY - (margin || 0)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (lenis) lenis.scrollTo(top, { immediate: reduce })
    else window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })

    // Leitor de tela e teclado continuam a partir da seção
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }

  return (
    <a href={`#${to}`} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}
