import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from '../components/external-link'
import { SectionLink } from '../components/section-link'
import { GitHubIcon, WhatsAppIcon } from '../components/icons'
import { DesktopShot, PhoneScroll } from '../components/site-visuals'
import { concepts, kindLabel, sites } from '../data/projects'
import type { Site } from '../data/projects'
import { whatsappLink } from '../data/profile'
import { useLocale, useT } from '../i18n/locale'
import type { Text } from '../i18n/locale'
import { MOTION_OK, SplitText, gsap, useGSAP } from '../lib/gsap'
import { useContact } from '../lib/modal-context'
import { useDocumentMeta } from '../lib/use-document-meta'

export const Route = createFileRoute('/sites')({
  component: SitesPage,
})

const steps: { title: Text; text: Text }[] = [
  {
    title: { pt: 'Conversa', en: 'A chat' },
    text: {
      pt: 'Você me conta o que vende, para quem, e como o cliente chega até você hoje.',
      en: 'You tell me what you sell, to whom, and how customers find you today.',
    },
  },
  {
    title: { pt: 'Primeira versão', en: 'First version' },
    text: {
      pt: 'Eu mostro uma versão do site antes de fechar os detalhes. Assim você vê o resultado, não só uma promessa.',
      en: 'I show you a version of the site before we close the details. So you see the result, not just a promise.',
    },
  },
  {
    title: { pt: 'Ajustes', en: 'Changes' },
    text: {
      pt: 'Você pede as mudanças de texto, foto e cor, e eu ajusto até ficar com a cara do seu negócio.',
      en: 'You ask for changes in text, photos and colors, and I adjust it until it looks like your business.',
    },
  },
  {
    title: { pt: 'Publicação', en: 'Launch' },
    text: {
      pt: 'Eu cuido do domínio, da hospedagem, do SEO básico e do botão de WhatsApp ou formulário.',
      en: 'I take care of the domain, hosting, basic SEO and the WhatsApp button or form.',
    },
  },
]

const included: Text[] = [
  {
    pt: 'Feito primeiro para o celular, onde está a maior parte dos seus clientes',
    en: 'Made for phones first, where most of your customers are',
  },
  {
    pt: 'Botão de WhatsApp com mensagem pronta e, se precisar, formulário de contato',
    en: 'A WhatsApp button with a ready message and, if you need it, a contact form',
  },
  {
    pt: 'SEO básico: título, descrição, sitemap e prévia bonita quando alguém compartilha o link',
    en: 'Basic SEO: title, description, sitemap and a nice preview when someone shares the link',
  },
  {
    pt: 'Endereço com mapa e horário, quando o negócio tem loja',
    en: 'Address with a map and opening hours, when the business has a store',
  },
  {
    pt: 'O site fica no seu domínio, e o código é seu',
    en: 'The site lives on your domain, and the code is yours',
  },
]

function useQuoteLink() {
  const t = useT()
  return whatsappLink(
    t(
      'Oi, Lucas! Vi os sites no seu portfólio e quero um orçamento.',
      'Hi Lucas! I saw the websites in your portfolio and I would like a quote.',
    ),
  )
}

function SitesPage() {
  const t = useT()
  const { locale } = useLocale()
  const quote = useQuoteLink()
  useDocumentMeta(
    t(
      'Sites para pequenos negócios | Lucas Fabri',
      'Websites for small businesses | Lucas Fabri',
    ),
    t(
      'Landing pages e sites institucionais feitos primeiro para o celular, com WhatsApp, SEO e domínio próprio. Veja os sites que eu já fiz.',
      'Landing pages and company websites made for phones first, with WhatsApp, SEO and your own domain. See the websites I have built.',
    ),
  )
  const scopeRef = useRef<HTMLDivElement>(null)

  // A entrada roda uma vez
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from('[data-fade]', {
          y: 18,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.08,
          delay: 0.35,
          ease: 'expo.out',
        })
      })
      return () => mm.revert()
    },
    { scope: scopeRef },
  )

  // O título é dividido em linhas de novo a cada idioma (ele é recriado pela key)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // autoSplit refaz as linhas quando a fonte carrega ou a tela muda
        SplitText.create('[data-split]', {
          type: 'lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 105,
              duration: 1,
              stagger: 0.09,
              ease: 'expo.out',
            }),
        })
      })
      return () => mm.revert()
    },
    { scope: scopeRef, dependencies: [locale], revertOnUpdate: true },
  )

  return (
    <div ref={scopeRef}>
      <section className="shell pt-28 pb-14 md:pt-40 md:pb-20">
        <h1
          key={locale}
          data-split
          className="max-w-[14ch] text-h1 font-extrabold"
        >
          {t('Sites para pequenos negócios', 'Websites for small businesses')}
        </h1>
        <p data-fade className="mt-6 max-w-[46ch] text-lead text-grafite-2">
          {t(
            'Landing pages e sites institucionais que carregam rápido, funcionam bem no celular e levam o cliente direto para o WhatsApp.',
            'Landing pages and company websites that load fast, work well on phones and take customers straight to WhatsApp.',
          )}
        </p>
        <div data-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ExternalLink href={quote} className="btn btn-whats">
            <WhatsAppIcon size={18} />
            {t('Pedir um orçamento', 'Ask for a quote')}
          </ExternalLink>
          <SectionLink to="trabalho" className="btn btn-ghost">
            {t('Ver os sites', 'See the websites')}
          </SectionLink>
        </div>
      </section>

      <section id="trabalho" aria-labelledby="trabalho-title" className="shell">
        <h2 id="trabalho-title" className="sr-only">
          {t('Sites que eu fiz', 'Websites I built')}
        </h2>
        {sites.map((site, i) => (
          <SiteEntry key={site.slug} site={site} flip={i % 2 === 1} />
        ))}
      </section>

      {concepts.length > 0 && (
        <section
          id="conceitos"
          aria-labelledby="conceitos-title"
          className="mt-10 bg-papel-2 py-16 md:py-24"
        >
          <div className="shell">
            <h2 id="conceitos-title" className="text-h2 font-extrabold">
              {t('Sites conceito', 'Concept websites')}
            </h2>
            <p className="mt-4 max-w-[52ch] text-lead text-grafite-2">
              {t(
                'Criei estes negócios fictícios para mostrar outros estilos. Eles não são clientes, mas cada site funciona de verdade.',
                'I made up these businesses to show other styles. They are not clients, but every site really works.',
              )}
            </p>
            {concepts.map((site, i) => (
              <SiteEntry key={site.slug} site={site} flip={i % 2 === 0} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="como-title" className="shell py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-16">
          <div>
            <h2 id="como-title" className="text-h2 font-extrabold">
              {t('Como eu trabalho', 'How I work')}
            </h2>
            <ol className="mt-8 grid gap-7">
              {steps.map((step, i) => (
                <li
                  key={step.title.pt}
                  className="grid grid-cols-[2.25rem_1fr] gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-9 place-items-center rounded-full border-2 border-grafite font-bold tabular-nums"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[1.125rem] font-bold">
                      {t(step.title)}
                    </h3>
                    <p className="mt-1 text-grafite-2">{t(step.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[1.75rem] border border-linha bg-papel-2 p-6 md:p-10">
            <h2 className="text-h3 font-bold">
              {t('O que vem em todo site', 'What every site includes')}
            </h2>
            <ul className="mt-6 grid gap-4">
              {included.map((item) => (
                <li key={item.pt} className="grid grid-cols-[1.5rem_1fr] gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-[3px] w-4 rounded-full bg-musgo"
                  />
                  {t(item)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FinalCta />
      <FloatingWhatsApp />
    </div>
  )
}

function SiteEntry({ site, flip }: { site: Site; flip: boolean }) {
  const t = useT()
  const ref = useRef<HTMLElement>(null)
  const isConcept = site.kind === 'concept'

  return (
    <article
      ref={ref}
      id={site.slug}
      aria-labelledby={`${site.slug}-title`}
      className="grid grid-cols-1 gap-10 border-t border-linha py-14 md:grid-cols-12 md:gap-8 md:py-20"
    >
      <div
        className={`md:col-span-5 ${flip ? 'md:order-2 md:col-start-8' : ''}`}
      >
        <span className="tipo">{t(kindLabel[site.kind])}</span>
        <h3 id={`${site.slug}-title`} className="mt-4 text-h2 font-extrabold">
          {site.name}
        </h3>
        <p className="mt-4 text-lead">{t(site.summary)}</p>
        <p className="mt-3 text-grafite-2">{t(site.story)}</p>

        <h4 className="mt-8 font-bold">{t('O que eu fiz', 'What I did')}</h4>
        <ul className="mt-3 grid gap-2.5">
          {site.did.map((item) => (
            <li
              key={item.pt}
              className="grid grid-cols-[1.25rem_1fr] gap-2 text-grafite-2"
            >
              <span
                aria-hidden="true"
                className="mt-[0.7em] h-[3px] w-3 rounded-full bg-musgo"
              />
              {t(item)}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-small text-grafite-2">
          {t('Feito com', 'Built with')} {site.stack.join(', ')}.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {isConcept ? (
            <a href={site.url} className="btn btn-primary">
              {t('Abrir o site conceito', 'Open the concept site')}
            </a>
          ) : (
            <ExternalLink href={site.url} className="btn btn-primary" arrow>
              {t('Abrir', 'Open')} {site.urlLabel}
            </ExternalLink>
          )}
          {site.repo && (
            <ExternalLink href={site.repo} className="btn btn-ghost">
              <GitHubIcon size={18} />
              {t('Ver o código', 'See the code')}
            </ExternalLink>
          )}
        </div>
      </div>

      <div
        className={`relative md:col-span-7 ${flip ? 'md:order-1 md:col-start-1' : 'md:col-start-6'}`}
      >
        <DesktopShot
          site={site}
          sizes="(min-width: 768px) 55vw, 1px"
          className="hidden md:block"
        />
        <PhoneScroll
          site={site}
          triggerRef={ref}
          className={`mx-auto w-[min(68vw,16rem)] md:absolute md:-bottom-10 md:w-[11.5rem] lg:w-52 ${flip ? 'md:-right-4' : 'md:-left-6'}`}
        />
      </div>
    </article>
  )
}

function FinalCta() {
  const t = useT()
  const quote = useQuoteLink()
  const { openContact } = useContact()
  return (
    <section
      aria-labelledby="cta-title"
      className="on-dark bg-musgo py-20 text-papel md:py-28"
    >
      <div className="shell">
        <h2 id="cta-title" className="max-w-[18ch] text-h1 font-extrabold">
          {t(
            'Quer um site assim para o seu negócio?',
            'Want a site like this for your business?',
          )}
        </h2>
        <p className="mt-6 max-w-[46ch] text-lead text-papel/85">
          {t(
            'Me conte o que você vende e para quem. Eu respondo com uma ideia de site e um orçamento.',
            'Tell me what you sell and to whom. I will reply with a website idea and a quote.',
          )}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ExternalLink href={quote} className="btn btn-claro">
            <WhatsAppIcon size={18} />
            {t('Chamar no WhatsApp', 'Message me on WhatsApp')}
          </ExternalLink>
          <button
            type="button"
            onClick={() => openContact('site')}
            className="btn btn-borda-clara"
          >
            {t('Mandar mensagem', 'Send a message')}
          </button>
        </div>
      </div>
    </section>
  )
}

/** Botão flutuante só nesta página, e some perto do rodapé */
function FloatingWhatsApp() {
  const t = useT()
  const quote = useQuoteLink()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const footer = document.getElementById('rodape')
    let nearFooter = false
    const update = () => setVisible(window.scrollY > 500 && !nearFooter)
    const observer = new IntersectionObserver(([entry]) => {
      nearFooter = entry.isIntersecting
      update()
    })
    if (footer) observer.observe(footer)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <ExternalLink
      href={quote}
      aria-label={t(
        'Pedir um orçamento pelo WhatsApp',
        'Ask for a quote on WhatsApp',
      )}
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? undefined : -1}
      className={`btn-whats fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full shadow-[0_12px_30px_-10px_rgb(0_0_0/0.45)] transition-[opacity,translate] duration-300 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppIcon size={26} />
    </ExternalLink>
  )
}
