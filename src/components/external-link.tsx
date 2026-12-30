import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from './icons'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  children: ReactNode
  /** Mostra a seta de link externo */
  arrow?: boolean
}

/** Link que abre em outra aba e avisa isso para leitor de tela */
export function ExternalLink({
  href,
  children,
  arrow = false,
  ...props
}: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      {arrow && <ArrowUpRight size={16} className="shrink-0" />}
      <span className="sr-only"> (abre em outra aba)</span>
    </a>
  )
}
