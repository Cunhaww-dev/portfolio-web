import { createFileRoute, Link } from '@tanstack/react-router'
import { Check, Copy, FileText, Mail } from 'lucide-react'
import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ExternalLink } from '../components/external-link'
import { GitLog } from '../components/git-log'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from '../components/icons'
import { DesktopShot } from '../components/site-visuals'
import {
  courses,
  education,
  languages,
  profile,
  stack,
  whatsappLink,
} from '../data/profile'
import { concepts, kindLabel, otherProjects, sites } from '../data/projects'
import { useLocale, useT } from '../i18n/locale'
import { MOTION_OK, ScrollTrigger, SplitText, gsap, useGSAP } from '../lib/gsap'
import { useContact } from '../lib/modal-context'
import { useDocumentMeta } from '../lib/use-document-meta'

export const Route = createFileRoute('/')({
  component: Home,
})

const vetinfoSite = sites.find((s) => s.slug === 'vetinfo-lp')!

function Home() {
  const t = useT()
  useDocumentMeta(
    t(
      'Lucas Fabri | Desenvolvedor full stack',
      'Lucas Fabri | Full stack developer',
    ),
    t(
      'Desenvolvedor full stack em São Paulo. Construo o VetInfo, um prontuário digital para veterinários, e faço sites para pequenos negócios.',
      'Full stack developer in São Paulo. I build VetInfo, a digital medical record for vets, and I make websites for small businesses.',
    ),
  )
  const scopeRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        // Entrada da página: o nome sobe letra por letra, o resto vem depois
        // A máscara de cada letra ganha folga no .hero-char-mask, e sai ao
        // terminar: com o espaçamento negativo ela cortava o fim do "s"
        const split = SplitText.create('[data-hero-name]', {
          type: 'chars',
          mask: 'chars',
          charsClass: 'hero-char',
        })
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from(split.chars, {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.035,
            onComplete: () => split.revert(),
          })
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
            <SectionTitle id="trajetoria-title">
              {t('Trajetória', 'Journey')}
            </SectionTitle>
            <p className="mt-4 max-w-[52ch] text-lead text-grafite-2">
              {t(
                'Lida como um git log: o mais recente fica em cima. Cada cor é uma branch.',
                'Read it like a git log: the newest is on top. Each color is a branch.',
              )}
            </p>
          </section>
        </div>

        <GitLog />
      </div>

      <ContactSection />
    </div>
  )
}

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="relative text-h2 font-extrabold">
      <span aria-hidden="true" data-section className="rail-node" />
      {children}
    </h2>
  )
}

const iconLink =
  'grid size-11 place-items-center rounded-full border border-linha text-grafite hover:border-grafite'

function Hero() {
  const t = useT()
  const { openResume } = useContact()

  return (
    <section aria-labelledby="hero-title" className="relative pb-16 md:pb-28">
      <span aria-hidden="true" className="rail-node is-reached top-0.5" />

      <p
        data-hero-fade
        className="flex flex-wrap items-center gap-x-3 gap-y-1 text-grafite-2"
      >
        <span className="ref bg-marca text-grafite">HEAD</span>
        {t(
          'Desenvolvedor full stack em São Paulo',
          'Full stack developer in São Paulo',
        )}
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
          alt={t(
            'Foto do Lucas Fabri, de óculos e camisa azul clara',
            'Photo of Lucas Fabri, wearing glasses and a light blue shirt',
          )}
          className="mb-2 aspect-[4/5] w-[5.5rem] shrink-0 rounded-2xl bg-papel-2 object-cover sm:w-32 md:mb-3 md:w-56 lg:w-64"
          fetchPriority="high"
        />
      </div>

      <p
        data-hero-fade
        className="mt-8 max-w-[34ch] text-lead md:mt-10 md:max-w-[40ch]"
      >
        {t(
          'Construo o VetInfo, um prontuário digital para veterinários, e faço sites para pequenos negócios.',
          'I build VetInfo, a digital medical record for vets, and I make websites for small businesses.',
        )}
      </p>

      <div data-hero-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/vetinfo" className="btn btn-primary">
          {t('Conhecer o VetInfo', 'See VetInfo')}
        </Link>
        <Link to="/sites" className="btn btn-ghost">
          {t('Quero um site', 'I want a website')}
        </Link>
      </div>

      <div
        data-hero-fade
        className="mt-10 flex flex-col gap-4 border-t border-linha pt-6 text-grafite-2 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="max-w-[46ch]">
          {t(
            'Hoje trabalho na Onlog Express, com sistemas de logística em produção.',
            'Today I work at Onlog Express, on logistics systems in production.',
          )}
        </p>
        <ul
          className="flex flex-wrap items-center gap-2"
          aria-label={t('Perfis e currículo', 'Profiles and resume')}
        >
          <li>
            <button
              type="button"
              onClick={openResume}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-linha px-4 font-semibold text-grafite hover:border-grafite"
            >
              <FileText size={18} aria-hidden="true" />
              {t('Currículo', 'Resume')}
            </button>
          </li>
          <li>
            <ExternalLink
              href={profile.github}
              aria-label="GitHub"
              className={iconLink}
            >
              <GitHubIcon />
            </ExternalLink>
          </li>
          <li>
            <ExternalLink
              href={profile.linkedin}
              aria-label="LinkedIn"
              className={iconLink}
            >
              <LinkedInIcon />
            </ExternalLink>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`E-mail: ${profile.email}`}
              className={iconLink}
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
  const t = useT()
  const facts = [
    {
      term: 'Back-end',
      text: t(
        'Node.js, Express 5, TypeScript, Prisma 7 e PostgreSQL. DDD e Clean Architecture por módulo.',
        'Node.js, Express 5, TypeScript, Prisma 7 and PostgreSQL. DDD and Clean Architecture per module.',
      ),
    },
    {
      term: t('Qualidade', 'Quality'),
      text: t(
        '38 arquivos de teste com Vitest, 12 deles de integração com Postgres. CI no GitHub Actions em cada pull request.',
        '38 test files with Vitest, 12 of them integration tests with Postgres. CI on GitHub Actions for every pull request.',
      ),
    },
    {
      term: t('IA', 'AI'),
      text: t(
        'Um serviço em Python, com arquitetura hexagonal, para responder dúvidas com base em bulas e sempre citar a fonte. Ainda sem LLM.',
        'A Python service, with hexagonal architecture, to answer questions from drug leaflets and always cite the source. No LLM yet.',
      ),
    },
    {
      term: 'Infra',
      text: t(
        'Uma VPS que eu configurei, com Docker, Nginx, Cloudflare e backup diário criptografado. Pronta para o deploy.',
        'A VPS I set up, with Docker, Nginx, Cloudflare and daily encrypted backups. Ready for the deploy.',
      ),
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
        {t(
          'O meu projeto principal. Um prontuário clínico digital para veterinários autônomos e estudantes. Eu cuido do produto, da arquitetura e da infra.',
          'My main project. A digital medical record for independent vets and vet students. I take care of the product, the architecture and the infrastructure.',
        )}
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
                {t('Ler o case completo', 'Read the full case study')}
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
              {t(
                'A landing page do VetInfo, no ar com lista de espera.',
                'The VetInfo landing page, live with a waitlist.',
              )}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function SitesSection() {
  const t = useT()
  const [lins, ...rest] = sites
  const items = [...rest.filter((s) => s.slug !== 'vetinfo-lp'), ...concepts]

  return (
    <section
      id="sites"
      aria-labelledby="sites-title"
      className="py-16 md:py-24"
    >
      <SectionTitle id="sites-title">
        {t('Sites para pequenos negócios', 'Websites for small businesses')}
      </SectionTitle>
      <p className="mt-4 max-w-[50ch] text-lead text-grafite-2">
        {t(
          'Landing pages e sites institucionais que carregam rápido, funcionam bem no celular e levam o cliente direto para o WhatsApp.',
          'Landing pages and company websites that load fast, work well on phones and take customers straight to WhatsApp.',
        )}
      </p>

      <article className="mt-10 grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-10">
        <DesktopShot site={lins} sizes="(min-width: 768px) 55vw, 90vw" />
        <div>
          <span className="tipo">{t(kindLabel[lins.kind])}</span>
          <h3 className="mt-3 text-h3 font-bold">{lins.name}</h3>
          <p className="mt-2 text-grafite-2">{t(lins.summary)}</p>
          <p className="mt-2 text-grafite-2">{t(lins.story)}</p>
          <ExternalLink
            href={lins.url}
            className="link-marca mt-4 inline-flex items-center gap-1 font-semibold"
            arrow
          >
            {lins.urlLabel}
          </ExternalLink>
        </div>
      </article>

      <div
        className={`mt-14 grid gap-12 sm:grid-cols-2 sm:gap-8 ${items.length > 2 ? 'lg:grid-cols-3' : ''}`}
      >
        {items.map((site) => (
          <article key={site.slug}>
            <DesktopShot site={site} sizes="(min-width: 640px) 40vw, 90vw" />
            <div className="mt-5">
              <span className="tipo">{t(kindLabel[site.kind])}</span>
              <h3 className="mt-3 text-h3 font-bold">{site.name}</h3>
              <p className="mt-2 text-grafite-2">{t(site.summary)}</p>
              {site.kind === 'concept' ? (
                <a
                  href={site.url}
                  className="link-marca mt-4 inline-block font-semibold"
                >
                  {t('Ver o site conceito', 'See the concept site')}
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
          {t('Ver como eu faço cada site', 'See how I build each site')}
        </Link>
        <ExternalLink
          href={whatsappLink(
            t(
              'Oi, Lucas! Quero um orçamento de site para o meu negócio.',
              'Hi Lucas! I would like a quote for a website for my business.',
            ),
          )}
          className="btn btn-ghost"
        >
          <WhatsAppIcon size={18} />
          {t('Pedir um orçamento', 'Ask for a quote')}
        </ExternalLink>
      </div>
    </section>
  )
}

function OtherProjectsSection() {
  const t = useT()
  const { locale } = useLocale()
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-title"
      className="py-16 md:py-24"
    >
      <SectionTitle id="projetos-title">
        {t('Outros projetos', 'Other projects')}
      </SectionTitle>
      <p className="mt-4 max-w-[50ch] text-lead text-grafite-2">
        {t(
          'Back-end no trabalho e nos estudos: dados em produção, cache, rede e segurança.',
          'Back-end at work and in my studies: production data, caching, networking and security.',
        )}
      </p>

      <ul className="mt-10 border-b border-linha">
        {otherProjects.map((project) => (
          <li
            key={project.name.pt}
            className="grid gap-3 border-t border-linha py-7 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] md:gap-10"
          >
            <div>
              <h3 className="text-h3 font-bold">{t(project.name)}</h3>
              <p className="mt-1 text-small text-grafite-2">
                {t(project.context)}
              </p>
            </div>
            <div>
              <p className="max-w-[60ch]">{t(project.body)}</p>
              <p className="mt-3 text-small text-grafite-2">
                {t('Feito com', 'Built with')}{' '}
                {formatList(project.stack, locale === 'pt' ? 'e' : 'and')}
              </p>
            </div>
            <div className="md:text-right">
              {project.href ? (
                <ExternalLink
                  href={project.href}
                  className="link-marca inline-flex items-center gap-1.5 font-semibold whitespace-nowrap"
                >
                  <GitHubIcon size={16} />
                  {t('Ver o código', 'See the code')}
                </ExternalLink>
              ) : (
                project.note && (
                  <p className="text-small text-grafite-2">{t(project.note)}</p>
                )
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function ToolsSection() {
  const t = useT()
  return (
    <section
      id="ferramentas"
      aria-labelledby="ferramentas-title"
      className="py-16 md:py-24"
    >
      <SectionTitle id="ferramentas-title">
        {t('Ferramentas', 'Tools')}
      </SectionTitle>

      <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
        {stack.map((group) => (
          <div key={group.label.pt}>
            <h3 className="font-bold">{t(group.label)}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item.pt}
                  className="rounded-full border border-linha bg-papel px-3 py-1 text-small font-medium"
                >
                  {t(item)}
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
  const t = useT()
  return (
    <section
      id="formacao"
      aria-labelledby="formacao-title"
      className="py-16 md:py-24"
    >
      <SectionTitle id="formacao-title">
        {t('Formação', 'Education')}
      </SectionTitle>

      <ul className="mt-10 grid gap-8 md:grid-cols-2 md:gap-8">
        {education.map((item) => (
          <li key={item.title.pt} className="border-t-2 border-grafite pt-5">
            <p className="flex min-h-7 flex-wrap items-center gap-x-3 gap-y-2 text-small text-grafite-2">
              <span className="font-semibold tabular-nums">{t(item.when)}</span>
              {item.status && (
                <span
                  className={`rounded-full px-2.5 py-0.5 font-semibold text-grafite ${item.status.done ? 'border border-linha' : 'bg-marca'}`}
                >
                  {t(item.status.label)}
                </span>
              )}
            </p>
            <h3 className="mt-3 text-h3 font-bold">{t(item.title)}</h3>
            <p className="mt-1 text-grafite-2">{item.where}</p>
            {item.detail && (
              <p className="mt-3 max-w-[48ch] text-grafite-2">
                {t(item.detail)}
              </p>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-12 grid gap-10 rounded-[1.75rem] bg-papel-2 p-6 sm:grid-cols-2 md:p-8">
        <div>
          <h3 className="font-bold">{t('Cursos', 'Courses')}</h3>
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
                    {t(course.note)}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-bold">{t('Idiomas', 'Languages')}</h3>
          <ul className="mt-4 grid gap-3">
            {languages.map((lang) => (
              <li
                key={lang.name.pt}
                className="flex items-baseline justify-between gap-4 border-b border-linha pb-3 last:border-b-0 last:pb-0"
              >
                <span className="font-semibold">{t(lang.name)}</span>
                <span className="shrink-0 text-small text-grafite-2">
                  {t(lang.level)}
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
  const t = useT()
  const { openContact, openResume } = useContact()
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
          {t('Vamos conversar', 'Let’s talk')}
        </h2>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="border-t border-papel/20 pt-6">
            <h3 className="text-h3 font-bold">
              {t('Trabalho e código', 'Work and code')}
            </h3>
            <p className="mt-3 max-w-[44ch] text-papel/80">
              {t(
                'Para falar de uma vaga, de um projeto ou trocar uma ideia sobre back-end. O jeito mais rápido é o e-mail.',
                'To talk about a job, a project or just back-end ideas. Email is the fastest way.',
              )}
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
                {copied ? t('E-mail copiado', 'Email copied') : ''}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openResume}
                className="btn btn-borda-clara"
              >
                <FileText size={18} aria-hidden="true" />
                {t('Ver currículo', 'View resume')}
              </button>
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
            <h3 className="text-h3 font-bold">
              {t('Um site para o seu negócio', 'A website for your business')}
            </h3>
            <p className="mt-3 max-w-[44ch] text-papel/80">
              {t(
                'Me conte o que você vende e para quem. Eu respondo com uma ideia de site e um orçamento.',
                'Tell me what you sell and to whom. I will reply with a website idea and a quote.',
              )}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ExternalLink
                href={whatsappLink(
                  t(
                    'Oi, Lucas! Quero um site para o meu negócio.',
                    'Hi Lucas! I want a website for my business.',
                  ),
                )}
                className="btn btn-whats"
              >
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
        </div>
      </div>
    </section>
  )
}

function formatList(items: readonly string[], and: string) {
  if (items.length < 2) return items.join('')
  return `${items.slice(0, -1).join(', ')} ${and} ${items.at(-1)}`
}
