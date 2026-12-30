import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useT } from '../i18n/locale'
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
  'aria-label': ariaLabel,
  ...props
}: Props) {
  const t = useT()
  const newTab = t('(abre em outra aba)', '(opens in a new tab)')
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ? `${ariaLabel} ${newTab}` : undefined}
      {...props}
    >
      {children}
      {arrow && <ArrowUpRight size={16} className="shrink-0" />}
      {!ariaLabel && <span className="sr-only"> {newTab}</span>}
    </a>
  )
}
