import { Link } from '@tanstack/react-router'
import { profile, whatsappLink } from '../data/profile'
import { useT } from '../i18n/locale'
import { ExternalLink } from './external-link'

export function Footer() {
  const t = useT()
  return (
    <footer id="rodape" className="border-t border-linha bg-papel-2">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <p className="text-h3 font-extrabold">Lucas Fabri</p>
          <p className="mt-2 max-w-[36ch] text-grafite-2">
            {t(
              'Desenvolvedor full stack em São Paulo. Back-end com Node.js, produto próprio e sites para pequenos negócios.',
              'Full stack developer in São Paulo. Back-end with Node.js, my own product and websites for small businesses.',
            )}
          </p>
        </div>

        <nav aria-label={t('Páginas', 'Pages')}>
          <p className="font-semibold">{t('Páginas', 'Pages')}</p>
          <ul className="mt-3 space-y-2 text-grafite-2">
            <li>
              <Link to="/" className="hover:text-grafite">
                {t('Início', 'Home')}
              </Link>
            </li>
            <li>
              <Link to="/vetinfo" className="hover:text-grafite">
                VetInfo
              </Link>
            </li>
            <li>
              <Link to="/sites" className="hover:text-grafite">
                {t('Sites para negócios', 'Websites for businesses')}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-semibold">{t('Contato', 'Contact')}</p>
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
                href={whatsappLink(
                  t(
                    'Oi, Lucas! Vi o seu portfólio.',
                    'Hi Lucas! I saw your portfolio.',
                  ),
                )}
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
          {t(
            'Feito com React, TanStack Router, Tailwind e GSAP.',
            'Built with React, TanStack Router, Tailwind and GSAP.',
          )}{' '}
          <ExternalLink
            href={profile.repo}
            className="underline hover:text-grafite"
          >
            {t('Ver o código', 'See the code')}
          </ExternalLink>
        </p>
      </div>
    </footer>
  )
}
