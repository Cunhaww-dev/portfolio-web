import { createFileRoute, Link } from '@tanstack/react-router'
import { Check, Copy, Mail } from 'lucide-react'
import { useRef, useState } from 'react'
import { ExternalLink } from '../components/external-link'
import { GitLog } from '../components/git-log'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from '../components/icons'
import { DesktopShot } from '../components/site-visuals'
import { concepts, otherProjects, sites } from '../data/projects'
import {
  courses,
  education,
  languages,
  profile,
  stack,
  whatsappLink,
} from '../data/profile'
import { MOTION_OK, ScrollTrigger, SplitText, gsap, useGSAP } from '../lib/gsap'
import { useContact } from '../lib/modal-context'
import { useDocumentMeta } from '../lib/use-document-meta'

export const Route = createFileRoute('/')({
  component: Home,
})

const vetinfoSite = sites.find((s) => s.slug === 'vetinfo-lp')!

function Home() {
  useDocumentMeta(
    'Lucas Fabri | Desenvolvedor full stack',
    'Desenvolvedor full stack em São Paulo. Construo o VetInfo, um prontuário digital para veterinários, e faço sites para pequenos negócios.',
  )
  const scopeRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        // Entrada da página: o nome sobe letra por letra, o resto vem depois
        const split = SplitText.create('[data-hero-name]', {
          type: 'chars',
          mask: 'chars',
        })
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.035 })
          .from(
            '[data-hero-photo]',
            { clipPath: 'inset(100% 0 0 0)', duration: 1.1 },
            0.15,
          )
          .from(
            '[data-hero-fade]',
            { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.08 },
            0.45,
          )

        // O trilho enche conforme a leitura e acende cada seção
        gsap.fromTo(
          '.rail-fill',
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            ease: 'none',
            scrollTrigger: {
              trigger: '.rail',
              start: 'top 75%',
              end: 'bottom 75%',
              scrub: 0.4,
            },
          },
        )
        gsap.utils
          .toArray<HTMLElement>('.rail-node[data-section]')
          .forEach((node) => {
            ScrollTrigger.create({
              trigger: node,
              start: 'top 75%',
              toggleClass: 'is-reached',
            })
          })

        // O print do VetInfo se move devagar dentro do painel
        gsap.fromTo(
          '[data-parallax]',
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: '#vetinfo',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })

      return () => mm.revert()
    },
    { scope: scopeRef },
  )

  return (
    <div ref={scopeRef}>
      <div className="rail-scope shell pt-24 md:pt-36">
        <div className="rail">
          <span aria-hidden="true" className="rail-line" />
          <span aria-hidden="true" className="rail-fill" />

          <Hero />
          <VetInfoSection />
          <SitesSection />
          <OtherProjectsSection />
          <ToolsSection />
          <EducationSection />

          <section
            id="trajetoria"
            aria-labelledby="trajetoria-title"
            className="pt-16 pb-10 md:pt-24"
          >
            <SectionTitle id="trajetoria-title">Trajetória</SectionTitle>
            <p className="mt-4 max-w-[52ch] text-lead text-grafite-2">
              Lida como um git log: o mais recente fica em cima. Cada cor é uma
              branch.
            </p>
          </section>
        </div>

        <GitLog />
      </div>

      <ContactSection />
    </div>
  )
}

function SectionTitle({
  id,
  children,
}: {
  id: string
  children: React.ReactNode
}) {
  return (
    <h2 id={id} className="relative text-h2 font-extrabold">
      <span aria-hidden="true" data-section className="rail-node" />
      {children}
    </h2>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative pb-16 md:pb-28">
      <span aria-hidden="true" className="rail-node is-reached top-0.5" />

      <p
        data-hero-fade
        className="flex flex-wrap items-center gap-x-3 gap-y-1 text-grafite-2"
      >
        <span className="ref bg-marca text-grafite">HEAD</span>
        Desenvolvedor full stack em São Paulo
      </p>

      <div className="mt-6 flex items-end justify-between gap-5 md:mt-8 md:grid md:grid-cols-[1fr_auto] md:gap-12">
        <h1 id="hero-title" data-hero-name className="text-hero font-extrabold">
          <span className="block">Lucas</span>
          <span className="block">Fabri</span>
        </h1>
        <img
          data-hero-photo
          src="/images/lucas-480.webp"
          width={480}
          height={600}
          alt="Foto do Lucas Fabri, de óculos e camisa azul clara"
          className="mb-2 aspect-[4/5] w-[5.5rem] shrink-0 rounded-2xl bg-papel-2 object-cover sm:w-32 md:mb-3 md:w-56 lg:w-64"
          fetchPriority="high"
        />
      </div>

      <p
        data-hero-fade
        className="mt-8 max-w-[34ch] text-lead md:mt-10 md:max-w-[40ch]"
      >
        Construo o VetInfo, um prontuário digital para veterinários, e faço
        sites para pequenos negócios.
      </p>

      <div data-hero-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/vetinfo" className="btn btn-primary">
          Conhecer o VetInfo
        </Link>
        <Link to="/sites" className="btn btn-ghost">
          Quero um site
        </Link>
      </div>

      <div
        data-hero-fade
        className="mt-10 flex flex-col gap-4 border-t border-linha pt-6 text-grafite-2 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="max-w-[46ch]">
          Hoje trabalho na Onlog Express, com sistemas de logística em produção.
        </p>
        <ul className="flex gap-2" aria-label="Perfis">
          <li>
            <ExternalLink
              href={profile.github}
              aria-label="GitHub"
              className="grid size-11 place-items-center rounded-full border border-linha text-grafite hover:border-grafite"
            >
              <GitHubIcon />
            </ExternalLink>
          </li>
          <li>
            <ExternalLink
              href={profile.linkedin}
              aria-label="LinkedIn"
              className="grid size-11 place-items-center rounded-full border border-linha text-grafite hover:border-grafite"
            >
              <LinkedInIcon />
            </ExternalLink>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`E-mail: ${profile.email}`}
              className="grid size-11 place-items-center rounded-full border border-linha text-grafite hover:border-grafite"
            >
              <Mail size={20} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

function VetInfoSection() {
  const facts = [
    {
      term: 'Back-end',
      text: 'Node.js, Express 5, TypeScript, Prisma 7 e PostgreSQL. DDD e Clean Architecture por módulo.',
    },
    {
      term: 'Qualidade',
      text: '38 arquivos de teste com Vitest, 12 deles de integração com Postgres. CI no GitHub Actions em cada pull request.',
    },
    {
      term: 'IA',
      text: 'Um serviço em Python, com arquitetura hexagonal, para responder dúvidas com base em bulas e sempre citar a fonte. Ainda sem LLM.',
    },
    {
      term: 'Infra',
      text: 'Uma VPS que eu configurei, com Docker, Nginx, Cloudflare e backup diário criptografado. Pronta para o deploy.',
    },
  ]

  return (
    <section
      id="vetinfo"
      aria-labelledby="vetinfo-title"
      className="py-16 md:py-24"
    >
      <SectionTitle id="vetinfo-title">VetInfo</SectionTitle>
      <p className="mt-4 max-w-[50ch] text-lead text-grafite-2">
        O meu projeto principal. Um prontuário clínico digital para veterinários
        autônomos e estudantes. Eu cuido do produto, da arquitetura e da infra.
      </p>

      <div className="on-dark mt-10 overflow-hidden rounded-[1.75rem] bg-musgo text-papel">
        <div className="grid gap-10 p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:p-10 lg:gap-14 lg:p-12">
          <div className="flex flex-col">
            <dl className="grid gap-5">
              {facts.map((fact) => (
                <div key={fact.term} className="border-t border-papel/20 pt-4">
                  <dt className="font-bold text-marca">{fact.term}</dt>
                  <dd className="mt-1 text-papel/90">{fact.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-auto md:pt-8">
              <Link to="/vetinfo" className="btn btn-claro">
                Ler o case completo
              </Link>
              <ExternalLink
                href="https://www.vetinfo.com.br"
                className="btn btn-borda-clara"
                arrow
              >
                vetinfo.com.br
              </ExternalLink>
            </div>
          </div>

          <figure className="order-first self-center md:order-none">
            <div data-parallax>
              <DesktopShot
                site={vetinfoSite}
                sizes="(min-width: 768px) 40vw, 90vw"
                className="border-papel/15 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)]"
              />
            </div>
            <figcaption className="mt-3 text-small text-papel/75">
              A landing page do VetInfo, no ar com lista de espera.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function SitesSection() {
  const [lins, ...rest] = sites
  const items = [...rest.filter((s) => s.slug !== 'vetinfo-lp'), ...concepts]

  return (
    <section
      id="sites"
      aria-labelledby="sites-title"
      className="py-16 md:py-24"
    >
      <SectionTitle id="sites-title">Sites para pequenos negócios</SectionTitle>
      <p className="mt-4 max-w-[50ch] text-lead text-grafite-2">
        Landing pages e sites institucionais que carregam rápido, funcionam bem
        no celular e levam o cliente direto para o WhatsApp.
      </p>

      <article className="mt-10 grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-10">
        <DesktopShot site={lins} sizes="(min-width: 768px) 55vw, 90vw" />
        <div>
          <span className="tipo">{lins.kind}</span>
          <h3 className="mt-3 text-h3 font-bold">{lins.name}</h3>
          <p className="mt-2 text-grafite-2">{lins.summary}</p>
          <p className="mt-2 text-grafite-2">{lins.story}</p>
          <ExternalLink
            href={lins.url}
            className="link-marca mt-4 inline-flex items-center gap-1 font-semibold"
            arrow
          >
            {lins.urlLabel}
          </ExternalLink>
        </div>
      </article>

      <div className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
        {items.map((site) => (
          <article key={site.slug}>
            <DesktopShot site={site} sizes="(min-width: 640px) 40vw, 90vw" />
            <div className="mt-5">
              <span className="tipo">{site.kind}</span>
              <h3 className="mt-3 text-h3 font-bold">{site.name}</h3>
              <p className="mt-2 text-grafite-2">{site.summary}</p>
              {site.kind === 'Conceito' ? (
                <a
                  href={site.url}
                  className="link-marca mt-4 inline-block font-semibold"
                >
                  Ver o site conceito
                </a>
              ) : (
                <ExternalLink
                  href={site.url}
                  className="link-marca mt-4 inline-flex items-center gap-1 font-semibold"
                  arrow
                >
                  {site.urlLabel}
                </ExternalLink>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <Link to="/sites" className="btn btn-primary">
          Ver como eu faço cada site
        </Link>
        <ExternalLink
          href={whatsappLink(
            'Oi, Lucas! Quero um orçamento de site para o meu negócio.',
          )}
          className="btn btn-ghost"
        >
          <WhatsAppIcon size={18} />
          Pedir um orçamento
        </ExternalLink>
      </div>
    </section>
  )
}

function OtherProjectsSection() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-title"
      className="py-16 md:py-24"
    >
      <SectionTitle id="projetos-title">Outros projetos</SectionTitle>
      <p className="mt-4 max-w-[50ch] text-lead text-grafite-2">
        Back-end no trabalho e nos estudos: dados em produção, cache, rede e
        segurança.
      </p>

      <ul className="mt-10 border-b border-linha">
        {otherProjects.map((project) => (
          <li
            key={project.name}
            className="grid gap-3 border-t border-linha py-7 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] md:gap-10"
          >
            <div>
              <h3 className="text-h3 font-bold">{project.name}</h3>
              <p className="mt-1 text-small text-grafite-2">
                {project.context}
              </p>
            </div>
            <div>
              <p className="max-w-[60ch]">{project.body}</p>
              <p className="mt-3 text-small text-grafite-2">
                Feito com {formatList(project.stack)}
              </p>
            </div>
            <div className="md:text-right">
              {project.href ? (
                <ExternalLink
                  href={project.href}
                  className="link-marca inline-flex items-center gap-1.5 font-semibold whitespace-nowrap"
                >
                  <GitHubIcon size={16} />
                  {project.hrefLabel}
                </ExternalLink>
              ) : (
                <p className="text-small text-grafite-2">{project.note}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function ToolsSection() {
  return (
    <section
      id="ferramentas"
      aria-labelledby="ferramentas-title"
      className="py-16 md:py-24"
    >
      <SectionTitle id="ferramentas-title">Ferramentas</SectionTitle>

      <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
        {stack.map((group) => (
          <div key={group.label}>
            <h3 className="font-bold">{group.label}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-linha bg-papel px-3 py-1 text-small font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section
      id="formacao"
      aria-labelledby="formacao-title"
      className="py-16 md:py-24"
    >
      <SectionTitle id="formacao-title">Formação</SectionTitle>

      <ul className="mt-10 grid gap-8 md:grid-cols-2 md:gap-8">
        {education.map((item) => (
          <li key={item.title} className="border-t-2 border-grafite pt-5">
            <p className="flex min-h-7 flex-wrap items-center gap-x-3 gap-y-2 text-small text-grafite-2">
              <span className="font-semibold tabular-nums">{item.when}</span>
              {item.status && (
                <span className="rounded-full bg-marca px-2.5 py-0.5 font-semibold text-grafite">
                  {item.status}
                </span>
              )}
            </p>
            <h3 className="mt-3 text-h3 font-bold">{item.title}</h3>
            <p className="mt-1 text-grafite-2">{item.where}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12 grid gap-10 rounded-[1.75rem] bg-papel-2 p-6 sm:grid-cols-2 md:p-8">
        <div>
          <h3 className="font-bold">Cursos</h3>
          <ul className="mt-4 grid gap-3">
            {courses.map((course) => (
              <li
                key={`${course.where}-${course.name}`}
                className="flex items-baseline justify-between gap-4 border-b border-linha pb-3 last:border-b-0 last:pb-0"
              >
                <span>
                  <span className="font-semibold">{course.name}</span>
                  <span className="text-grafite-2">, {course.where}</span>
                </span>
                {course.note && (
                  <span className="shrink-0 text-small text-grafite-2">
                    {course.note}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-bold">Idiomas</h3>
          <ul className="mt-4 grid gap-3">
            {languages.map((lang) => (
              <li
                key={lang.name}
                className="flex items-baseline justify-between gap-4 border-b border-linha pb-3 last:border-b-0 last:pb-0"
              >
                <span className="font-semibold">{lang.name}</span>
                <span className="shrink-0 text-small text-grafite-2">
                  {lang.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const { openContact } = useContact()
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="on-dark mt-16 bg-grafite py-20 text-papel md:mt-24 md:py-28"
    >
      <div className="shell">
        <h2 id="contato-title" className="text-h1 font-extrabold">
          Vamos conversar
        </h2>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="border-t border-papel/20 pt-6">
            <h3 className="text-h3 font-bold">Trabalho e código</h3>
            <p className="mt-3 max-w-[44ch] text-papel/80">
              Para falar de uma vaga, de um projeto ou trocar uma ideia sobre
              back-end. O jeito mais rápido é o e-mail.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="btn btn-claro"
              >
                {copied ? (
                  <Check size={18} aria-hidden="true" />
                ) : (
                  <Copy size={18} aria-hidden="true" />
                )}
                {profile.email}
              </button>
              <span role="status" className="text-small text-marca">
                {copied ? 'E-mail copiado' : ''}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <ExternalLink
                href={profile.linkedin}
                className="btn btn-borda-clara"
              >
                <LinkedInIcon size={18} />
                LinkedIn
              </ExternalLink>
              <ExternalLink
                href={profile.github}
                className="btn btn-borda-clara"
              >
                <GitHubIcon size={18} />
                GitHub
              </ExternalLink>
            </div>
          </div>

          <div className="border-t border-papel/20 pt-6">
            <h3 className="text-h3 font-bold">Um site para o seu negócio</h3>
            <p className="mt-3 max-w-[44ch] text-papel/80">
              Me conte o que você vende e para quem. Eu respondo com uma ideia
              de site e um orçamento.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ExternalLink
                href={whatsappLink(
                  'Oi, Lucas! Quero um site para o meu negócio.',
                )}
                className="btn btn-whats"
              >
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
        </div>
      </div>
    </section>
  )
}

function formatList(items: readonly string[]) {
  if (items.length < 2) return items.join('')
  return `${items.slice(0, -1).join(', ')} e ${items.at(-1)}`
}
