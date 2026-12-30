import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from '../components/external-link'
import { GitHubIcon, WhatsAppIcon } from '../components/icons'
import { DesktopShot, PhoneScroll } from '../components/site-visuals'
import { concepts, sites } from '../data/projects'
import type { Site } from '../data/projects'
import { whatsappLink } from '../data/profile'
import { MOTION_OK, SplitText, gsap, useGSAP } from '../lib/gsap'
import { useContact } from '../lib/modal-context'
import { useDocumentMeta } from '../lib/use-document-meta'

export const Route = createFileRoute('/sites')({
  component: SitesPage,
})

const ORCAMENTO = whatsappLink(
  'Oi, Lucas! Vi os sites no seu portfólio e quero um orçamento.',
)

const steps = [
  {
    title: 'Conversa',
    text: 'Você me conta o que vende, para quem, e como o cliente chega até você hoje.',
  },
  {
    title: 'Primeira versão',
    text: 'Eu mostro uma versão do site antes de fechar os detalhes. Assim você vê o resultado, não só uma promessa.',
  },
  {
    title: 'Ajustes',
    text: 'Você pede as mudanças de texto, foto e cor, e eu ajusto até ficar com a cara do seu negócio.',
  },
  {
    title: 'Publicação',
    text: 'Eu cuido do domínio, da hospedagem, do SEO básico e do botão de WhatsApp ou formulário.',
  },
]

const included = [
  'Feito primeiro para o celular, onde está a maior parte dos seus clientes',
  'Botão de WhatsApp com mensagem pronta e, se precisar, formulário de contato',
  'SEO básico: título, descrição, sitemap e prévia bonita quando alguém compartilha o link',
  'Endereço com mapa e horário, quando o negócio tem loja',
  'O site fica no seu domínio, e o código é seu',
]

function SitesPage() {
  useDocumentMeta(
    'Sites para pequenos negócios | Lucas Fabri',
    'Landing pages e sites institucionais feitos primeiro para o celular, com WhatsApp, SEO e domínio próprio. Veja os sites que eu já fiz.',
  )
  const scopeRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // autoSplit refaz as linhas quando a fonte carrega ou a tela muda
        SplitText.create('[data-split]', {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 105,
              duration: 1,
              stagger: 0.09,
              ease: 'expo.out',
            }),
        })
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

  return (
    <div ref={scopeRef}>
      <section className="shell pt-28 pb-14 md:pt-40 md:pb-20">
        <h1 data-split className="max-w-[14ch] text-h1 font-extrabold">
          Sites para pequenos negócios
        </h1>
        <p data-fade className="mt-6 max-w-[46ch] text-lead text-grafite-2">
          Landing pages e sites institucionais que carregam rápido, funcionam
          bem no celular e levam o cliente direto para o WhatsApp.
        </p>
        <div data-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ExternalLink href={ORCAMENTO} className="btn btn-whats">
            <WhatsAppIcon size={18} />
            Pedir um orçamento
          </ExternalLink>
          <a href="#trabalho" className="btn btn-ghost">
            Ver os sites
          </a>
        </div>
      </section>

      <section id="trabalho" aria-labelledby="trabalho-title" className="shell">
        <h2 id="trabalho-title" className="sr-only">
          Sites que eu fiz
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
              Sites conceito
            </h2>
            <p className="mt-4 max-w-[52ch] text-lead text-grafite-2">
              Criei estes negócios fictícios para mostrar outros estilos. Eles
              não são clientes, mas cada site funciona de verdade.
            </p>
            {concepts.map((site, i) => (
              <SiteEntry key={site.slug} site={site} flip={i % 2 === 0} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="como-title" className="shell py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-16">
          <div>
            <h2 id="como-title" className="text-h2 font-extrabold">
              Como eu trabalho
            </h2>
            <ol className="mt-8 grid gap-7">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.25rem_1fr] gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-9 place-items-center rounded-full border-2 border-grafite font-bold tabular-nums"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[1.125rem] font-bold">{step.title}</h3>
                    <p className="mt-1 text-grafite-2">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[1.75rem] border border-linha bg-papel-2 p-6 md:p-10">
            <h2 className="text-h3 font-bold">O que vem em todo site</h2>
            <ul className="mt-6 grid gap-4">
              {included.map((item) => (
                <li key={item} className="grid grid-cols-[1.5rem_1fr] gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-[3px] w-4 rounded-full bg-musgo"
                  />
                  {item}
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
  const ref = useRef<HTMLElement>(null)
  const isConcept = site.kind === 'Conceito'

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
        <span className="tipo">{site.kind}</span>
        <h3 id={`${site.slug}-title`} className="mt-4 text-h2 font-extrabold">
          {site.name}
        </h3>
        <p className="mt-4 text-lead">{site.summary}</p>
        <p className="mt-3 text-grafite-2">{site.story}</p>

        <h4 className="mt-8 font-bold">O que eu fiz</h4>
        <ul className="mt-3 grid gap-2.5">
          {site.did.map((item) => (
            <li
              key={item}
              className="grid grid-cols-[1.25rem_1fr] gap-2 text-grafite-2"
            >
              <span
                aria-hidden="true"
                className="mt-[0.7em] h-[3px] w-3 rounded-full bg-musgo"
              />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-small text-grafite-2">
          Feito com {site.stack.join(', ')}.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {isConcept ? (
            <a href={site.url} className="btn btn-primary">
              Abrir o site conceito
            </a>
          ) : (
            <ExternalLink href={site.url} className="btn btn-primary" arrow>
              Abrir {site.urlLabel}
            </ExternalLink>
          )}
          {site.repo && (
            <ExternalLink href={site.repo} className="btn btn-ghost">
              <GitHubIcon size={18} />
              Ver o código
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
  const { openContact } = useContact()
  return (
    <section
      aria-labelledby="cta-title"
      className="on-dark bg-musgo py-20 text-papel md:py-28"
    >
      <div className="shell">
        <h2 id="cta-title" className="max-w-[18ch] text-h1 font-extrabold">
          Quer um site assim para o seu negócio?
        </h2>
        <p className="mt-6 max-w-[46ch] text-lead text-papel/85">
          Me conte o que você vende e para quem. Eu respondo com uma ideia de
          site e um orçamento.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ExternalLink href={ORCAMENTO} className="btn btn-claro">
            <WhatsAppIcon size={18} />
            Chamar no WhatsApp
          </ExternalLink>
          <button
            type="button"
            onClick={() => openContact('site')}
            className="btn btn-borda-clara"
          >
            Mandar mensagem
          </button>
        </div>
      </div>
    </section>
  )
}

/** Botão flutuante só nesta página, e some perto do rodapé */
function FloatingWhatsApp() {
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
      href={ORCAMENTO}
      aria-label="Pedir um orçamento pelo WhatsApp"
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
