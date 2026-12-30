import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from './icons'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  children: ReactNode
  /** Mostra a seta de link externo */
  arrow?: boolean
}

const NEW_TAB = '(abre em outra aba)'

/** Link que abre em outra aba e avisa isso para leitor de tela */
export function ExternalLink({
  href,
  children,
  arrow = false,
  'aria-label': ariaLabel,
  ...props
}: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ? `${ariaLabel} ${NEW_TAB}` : undefined}
      {...props}
    >
      {children}
      {arrow && <ArrowUpRight size={16} className="shrink-0" />}
      {!ariaLabel && <span className="sr-only"> {NEW_TAB}</span>}
    </a>
  )
}
