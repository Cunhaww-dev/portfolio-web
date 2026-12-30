import { Link } from '@tanstack/react-router'
import { profile, whatsappLink } from '../data/profile'
import { ExternalLink } from './external-link'

export function Footer() {
  return (
    <footer id="rodape" className="border-t border-linha bg-papel-2">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <p className="text-h3 font-extrabold">Lucas Fabri</p>
          <p className="mt-2 max-w-[36ch] text-grafite-2">
            Desenvolvedor full stack em São Paulo. Back-end com Node.js, produto
            próprio e sites para pequenos negócios.
          </p>
        </div>

        <nav aria-label="Páginas">
          <p className="font-semibold">Páginas</p>
          <ul className="mt-3 space-y-2 text-grafite-2">
            <li>
              <Link to="/" className="hover:text-grafite">
                Início
              </Link>
            </li>
            <li>
              <Link to="/vetinfo" className="hover:text-grafite">
                VetInfo
              </Link>
            </li>
            <li>
              <Link to="/sites" className="hover:text-grafite">
                Sites para negócios
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-semibold">Contato</p>
          <ul className="mt-3 space-y-2 text-grafite-2">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-grafite"
              >
                {profile.email}
              </a>
            </li>
            <li>
              <ExternalLink
                href={whatsappLink('Oi, Lucas! Vi o seu portfólio.')}
                className="hover:text-grafite"
              >
                WhatsApp
              </ExternalLink>
            </li>
            <li>
              <ExternalLink
                href={profile.linkedin}
                className="hover:text-grafite"
              >
                LinkedIn
              </ExternalLink>
            </li>
            <li>
              <ExternalLink
                href={profile.github}
                className="hover:text-grafite"
              >
                GitHub
              </ExternalLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell flex flex-col gap-2 border-t border-linha py-6 text-small text-grafite-2 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Lucas Fabri</p>
        <p>
          Feito com React, TanStack Router, Tailwind e GSAP.{' '}
          <ExternalLink
            href={profile.repo}
            className="underline hover:text-grafite"
          >
            Ver o código
          </ExternalLink>
        </p>
      </div>
    </footer>
  )
}
