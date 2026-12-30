import { createFileRoute, Link } from '@tanstack/react-router'
import { useRef } from 'react'
import type { ReactNode } from 'react'
import { CodeBlock } from '../components/code-block'
import { ExternalLink } from '../components/external-link'
import { GitHubIcon, LinkedInIcon } from '../components/icons'
import { DesktopShot } from '../components/site-visuals'
import { profile } from '../data/profile'
import { sites } from '../data/projects'
import {
  codeBackend,
  codeIa,
  decisions,
  differentials,
  facts,
  iaRules,
  infra,
  moduleTree,
  repos,
  status,
  timeline,
} from '../data/vetinfo'
import { formatMonth, useLocale, useT } from '../i18n/locale'
import { MOTION_OK, SplitText, gsap, useGSAP } from '../lib/gsap'
import { useContact } from '../lib/modal-context'
import { useDocumentMeta } from '../lib/use-document-meta'

export const Route = createFileRoute('/vetinfo')({
  component: VetInfoPage,
})

const lp = sites.find((s) => s.slug === 'vetinfo-lp')!

function VetInfoPage() {
  const t = useT()
  const { locale } = useLocale()
  useDocumentMeta(
    'VetInfo: o case | Lucas Fabri',
    'Como eu construo o VetInfo, um prontuário digital para veterinários: DDD e Clean Architecture em Node.js, testes, CI, IA em Python e infra própria.',
  )
  const scopeRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const split = SplitText.create('[data-split]', {
          type: 'chars',
          mask: 'chars',
        })
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.04 })
          .from(
            '[data-fade]',
            { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.07 },
            0.35,
          )

        // A árvore dos dados se monta galho por galho
        gsap.from('[data-tree] [data-branch]', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.5,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: { trigger: '[data-tree]', start: 'top 75%' },
        })
        gsap.from('[data-tree] [data-node]', {
          autoAlpha: 0,
          x: -10,
          duration: 0.5,
          stagger: 0.12,
          scrollTrigger: { trigger: '[data-tree]', start: 'top 75%' },
        })

        // O caminho de uma requisição acende caixa por caixa
        gsap.from('[data-flow] [data-step]', {
          autoAlpha: 0.25,
          y: 12,
          duration: 0.6,
          stagger: 0.14,
          scrollTrigger: { trigger: '[data-flow]', start: 'top 70%' },
        })
      })
      return () => mm.revert()
    },
    { scope: scopeRef },
  )

  return (
    <div ref={scopeRef}>
      <Hero />

      <CaseSection id="problema" title="O problema">
        <p className="text-lead">
          O histórico do paciente fica espalhado entre a memória, o caderno e a
          conversa de WhatsApp.
        </p>
        <p className="mt-4 text-grafite-2">
          Os sistemas que existem são feitos para a clínica, com agenda, estoque
          e faturamento. O veterinário autônomo atende em vários lugares e
          precisa de outra coisa: registrar um atendimento completo em poucos
          minutos, e reencontrar o histórico daquele paciente meses depois.
        </p>
        <p className="mt-4 text-grafite-2">
          Por isso o VetInfo não tem agenda, estoque nem faturamento. Nada disso
          é esquecimento, é foco.
        </p>
      </CaseSection>

      <CaseSection id="dados" title="Tudo nasce de um atendimento">
        <p className="text-grafite-2">
          A ideia que sustenta o sistema: toda informação clínica nasce de um
          atendimento. Não existe medicação solta nem anotação avulsa. A ficha
          do paciente é a soma dos atendimentos.
        </p>
        <DataTree />
        <p className="mt-6 text-small text-grafite-2">
          A única exceção é a vacina importada de um histórico antigo, que pode
          existir sem atendimento.
        </p>
      </CaseSection>

      <CaseSection id="diferenciais" title="O que ele tem de diferente">
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {differentials.map((item) => (
            <li key={item.title.pt} className="border-t-2 border-grafite pt-4">
              <h3 className="text-[1.125rem] font-bold leading-snug">
                {t(item.title)}
              </h3>
              <p className="mt-2 text-grafite-2">{t(item.text)}</p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="arquitetura" title="Arquitetura">
        <p className="text-lead">
          Back-end em Node.js, com DDD e Clean Architecture por módulo. O
          domínio não conhece o banco, o HTTP nem a biblioteca de login.
        </p>

        <SystemFlow />

        <dl className="mt-12 border-b border-linha">
          {facts.map((fact) => (
            <div
              key={fact.label.pt}
              className="grid gap-1 border-t border-linha py-4 sm:grid-cols-[13rem_1fr] sm:gap-6"
            >
              <dt className="font-semibold">{t(fact.label)}</dt>
              <dd className="text-grafite-2">{t(fact.value)}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-14 text-h3 font-bold">Um módulo por dentro</h3>
        <p className="mt-3 text-grafite-2">
          O módulo de atendimento. A regra mora no domain, o caso de uso
          orquestra e o Prisma, o Express e o Zod ficam na infra.
        </p>
        <pre className="mt-6 overflow-x-auto rounded-2xl border border-linha bg-papel-2 p-5 font-mono text-[0.8125rem] leading-[1.75] text-grafite">
          {t(moduleTree)}
        </pre>

        <h3 className="mt-14 text-h3 font-bold">Registrar um atendimento</h3>
        <p className="mt-3 text-grafite-2">
          O caso de uso recebe as portas no construtor, sempre busca com o
          userId e devolve Either. Ele também guarda quem escreveu o
          atendimento: se o estudante virar profissional, o registro antigo
          continua de estudante.
        </p>
        <div className="mt-6">
          <CodeBlock {...codeBackend} lang="typescript" />
        </div>
      </CaseSection>

      <CaseSection id="decisoes" title="Três decisões">
        <p className="text-grafite-2">
          Toda decisão técnica do VetInfo vira uma nota, com o contexto, o
          motivo, as opções que ficaram de fora e o custo aceito. Estas são três
          delas.
        </p>
        <ol className="mt-10 grid gap-12">
          {decisions.map((d) => (
            <li key={d.title.pt}>
              <h3 className="text-h3 font-bold">{t(d.title)}</h3>
              <dl className="mt-4 grid gap-4">
                <div>
                  <dt className="text-small font-bold text-musgo">Contexto</dt>
                  <dd className="mt-1 text-grafite-2">{t(d.context)}</dd>
                </div>
                <div>
                  <dt className="text-small font-bold text-musgo">Decisão</dt>
                  <dd className="mt-1">{t(d.decision)}</dd>
                </div>
                <div>
                  <dt className="text-small font-bold text-musgo">
                    Custo aceito
                  </dt>
                  <dd className="mt-1 text-grafite-2">{t(d.cost)}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
        <p className="mt-10 rounded-2xl bg-papel-2 p-5 text-grafite-2">
          <strong className="text-grafite">Uma falha que eu encontrei.</strong>{' '}
          Em novembro, uma rota da biblioteca de login deixava um estudante
          virar profissional com um CRMV falso. Fechei a rota e escrevi um teste
          de integração para ela não voltar.
        </p>
      </CaseSection>

      <CaseSection id="qualidade" title="Testes e CI">
        <ul className="grid gap-5">
          <Bullet>
            38 arquivos de teste no back-end com Vitest: 26 unitários e 12 de
            integração, contra um PostgreSQL de verdade.
          </Bullet>
          <Bullet>
            Um teste de escopo prova, para cada tipo de dado, que um usuário não
            enxerga o dado de outro.
          </Bullet>
          <Bullet>
            CI no GitHub Actions em cada pull request: Prettier, tipos, testes
            unitários, testes de integração e build. Quando passa, o merge na
            staging é automático.
          </Bullet>
          <Bullet>
            O Swagger sai dos schemas Zod, e os tipos do front-end são gerados a
            partir dele.
          </Bullet>
          <Bullet>
            O front-end ainda não tem testes. O CI dele roda formatação, lint e
            build.
          </Bullet>
        </ul>
      </CaseSection>

      <CaseSection id="ia" title="A IA, em Python">
        <p className="text-lead">
          Um serviço para responder dúvidas sobre medicamentos com base nas
          bulas. IA em Python, produto em Node, cada um no que é melhor.
        </p>
        <ul className="mt-8 grid gap-3">
          {iaRules.map((rule) => (
            <li
              key={rule.pt}
              className="rounded-xl border border-linha bg-papel-2 px-5 py-4 text-[1.0625rem] font-semibold"
            >
              {t(rule)}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-grafite-2">
          Está na fase 3 de 7. A arquitetura hexagonal e os 21 testes estão
          prontos, mas ainda sem LLM: hoje o modelo é um adaptador falso. Assim
          eu testo o fluxo inteiro sem gastar com API, e trocar pelo Claude não
          muda o caso de uso.
        </p>
        <div className="mt-6">
          <CodeBlock {...codeIa} lang="python" />
        </div>
      </CaseSection>

      <CaseSection id="infra" title="Infra">
        <p className="text-grafite-2">
          A VPS já está pronta e espera o deploy. Eu configurei tudo e testei a
          restauração do backup antes de colocar qualquer dado real.
        </p>
        <ul className="mt-8 grid gap-4">
          {infra.map((item) => (
            <Bullet key={item.pt}>{t(item)}</Bullet>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="linha-do-tempo" title="Linha do tempo">
        <ol className="relative grid gap-7 border-l-2 border-linha pl-6">
          {timeline.map((item) => (
            <li key={item.month} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[calc(1.5rem+7px)] size-3 rounded-full bg-musgo"
              />
              <p className="text-small font-semibold text-grafite-2">
                {formatMonth(item.month, locale)}
              </p>
              <p className="mt-1">{t(item.text)}</p>
            </li>
          ))}
          <li className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[calc(1.5rem+8px)] size-3.5 rounded-full border-2 border-grafite bg-marca"
            />
            <p className="text-small font-semibold text-grafite-2">
              Próximo passo
            </p>
            <p className="mt-1">
              2FA, LGPD e auditoria de segurança OWASP. Depois, o deploy e os
              primeiros veterinários usando.
            </p>
          </li>
        </ol>
      </CaseSection>

      <CaseSection id="processo" title="Como eu trabalho">
        <ul className="grid gap-5">
          <Bullet>
            Toda mudança entra por pull request na staging, com CI. São 78 PRs
            no back-end e 94 no front-end.
          </Bullet>
          <Bullet>Cada decisão técnica vira uma nota. São 49 até agora.</Bullet>
          <Bullet>
            Programo com o Claude Code como par. Eu decido o produto e a
            arquitetura, reviso o código e registro o porquê de cada escolha.
          </Bullet>
        </ul>
      </CaseSection>

      <CaseSection id="codigo" title="O código">
        <ul className="border-b border-linha">
          {repos.map((repo) => (
            <li key={repo.name} className="border-t border-linha">
              <ExternalLink
                href={repo.href}
                className="group flex items-center justify-between gap-4 py-5"
              >
                <span>
                  <span className="flex items-center gap-2 font-mono font-semibold">
                    <GitHubIcon size={18} />
                    {repo.name}
                  </span>
                  <span className="mt-1 block text-grafite-2">
                    {t(repo.text)}
                  </span>
                </span>
                <span className="link-marca shrink-0 font-semibold">Abrir</span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </CaseSection>

      <FinalCta />
    </div>
  )
}

function Hero() {
  const t = useT()
  return (
    <section className="shell pt-28 pb-16 md:pt-40 md:pb-24">
      <p data-fade className="flex flex-wrap items-center gap-3">
        <span className="tipo">Produto próprio</span>
        <span className="text-grafite-2">
          Em desenvolvimento desde fevereiro de 2026
        </span>
      </p>
      <h1 data-split className="mt-6 text-hero font-extrabold">
        VetInfo
      </h1>
      <p data-fade className="mt-6 max-w-[38ch] text-lead">
        Um prontuário clínico digital para veterinários autônomos e estudantes.
        Feito para o veterinário, não para a clínica.
      </p>

      <div data-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ExternalLink href={lp.url} className="btn btn-primary" arrow>
          Abrir vetinfo.com.br
        </ExternalLink>
        <a href="#arquitetura" className="btn btn-ghost">
          Ver a arquitetura
        </a>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 md:mt-20 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:items-center md:gap-14">
        <dl data-fade className="grid gap-0 border-b border-linha">
          {status.map((s) => (
            <div key={s.label.pt} className="border-t border-linha py-4">
              <dt className="flex items-center gap-2 font-bold">
                <span
                  aria-hidden="true"
                  className={`size-2.5 rounded-full ${s.tone === 'ok' ? 'bg-musgo' : 'bg-marca ring-2 ring-grafite/70'}`}
                />
                {t(s.label)}
              </dt>
              <dd className="mt-1 text-grafite-2">{t(s.text)}</dd>
            </div>
          ))}
        </dl>
        <figure data-fade>
          <DesktopShot site={lp} sizes="(min-width: 768px) 55vw, 90vw" eager />
          <figcaption className="mt-3 text-small text-grafite-2">
            A landing page, no ar em vetinfo.com.br.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function CaseSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="shell grid grid-cols-1 gap-6 border-t border-linha py-14 md:grid-cols-12 md:gap-8 md:py-20"
    >
      <div className="md:col-span-4">
        <h2
          id={`${id}-title`}
          className="text-h2 font-extrabold md:sticky md:top-28"
        >
          {title}
        </h2>
      </div>
      <div className="min-w-0 max-w-[44rem] md:col-span-8">{children}</div>
    </section>
  )
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="grid grid-cols-[1.25rem_1fr] gap-2">
      <span
        aria-hidden="true"
        className="mt-[0.72em] h-[3px] w-3 rounded-full bg-musgo"
      />
      <span>{children}</span>
    </li>
  )
}

/** A cadeia de dados como uma árvore */
function DataTree() {
  const shape = 'inline-flex flex-col rounded-xl border px-4 py-2.5'
  const node = `${shape} border-linha bg-papel`
  const branch = 'absolute top-[1.4rem] -left-5 h-0.5 w-5 bg-grafite/60'

  return (
    <div data-tree className="mt-8 rounded-2xl bg-papel-2 p-5 md:p-8">
      <ul aria-label="Como os dados se organizam">
        <li>
          <span data-node className={`${shape} border-grafite bg-papel`}>
            <strong>Veterinário ou estudante</strong>
            <span className="text-small text-grafite-2">
              cada um com o seu ambiente
            </span>
          </span>
          <ul className="ml-6 border-l-2 border-grafite/60 pt-3 pl-5">
            <li className="relative">
              <span data-branch className={branch} />
              <span data-node className={node}>
                <strong>Paciente</strong>
                <span className="text-small text-grafite-2">
                  com tutor, ou sem tutor para ONGs e resgates
                </span>
              </span>
              <ul className="ml-6 border-l-2 border-grafite/60 pt-3 pl-5">
                <li className="relative">
                  <span data-branch className={branch} />
                  <span
                    data-node
                    className={`${shape} border-musgo bg-musgo text-papel`}
                  >
                    <strong>Atendimento</strong>
                    <span className="text-small text-papel/80">
                      onde tudo nasce
                    </span>
                  </span>
                  <ul className="ml-6 grid gap-3 border-l-2 border-grafite/60 pt-3 pl-5">
                    {[
                      ['SOAP', 'um por atendimento'],
                      ['Medicações', 'com dose e período'],
                      ['Vacinas', 'com a próxima dose'],
                      ['Anexos', 'exames e fotos'],
                    ].map(([name, hint]) => (
                      <li key={name} className="relative">
                        <span data-branch className={branch} />
                        <span data-node className={node}>
                          <strong>{name}</strong>
                          <span className="text-small text-grafite-2">
                            {hint}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  )
}

/** As peças do sistema, na ordem em que uma requisição passa por elas */
function SystemFlow() {
  const box = 'rounded-2xl border border-linha bg-papel p-4 md:p-5'
  const chip =
    'mt-3 inline-flex rounded-full px-2.5 py-0.5 text-small font-semibold'
  const done = `${chip} bg-musgo-claro text-musgo-2`
  const wait = `${chip} bg-marca/50 text-grafite`
  const arrow = (
    <div aria-hidden="true" className="mx-auto h-8 w-0.5 bg-grafite/50" />
  )

  return (
    <div
      data-flow
      className="mt-10"
      aria-label="Como as peças do sistema se ligam"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div data-step className={box}>
          <p className="font-bold">Landing page</p>
          <p className="mt-1 text-small text-grafite-2">
            Next.js 16 no Cloudflare Workers
          </p>
          <span className={done}>No ar</span>
        </div>
        <div data-step className={box}>
          <p className="font-bold">App web</p>
          <p className="mt-1 text-small text-grafite-2">
            React 19, Vite, TanStack Router e Query
          </p>
          <span className={done}>Pronto no código</span>
        </div>
      </div>
      <div className="grid sm:grid-cols-2">
        <span className="hidden sm:block" />
        <div className="flex flex-col items-center">
          {arrow}
          <p className="-mt-1 mb-1 text-small text-grafite-2">
            HTTPS e cookie httpOnly
          </p>
        </div>
      </div>
      <div data-step className={`${box} border-grafite`}>
        <p className="font-bold">API</p>
        <p className="mt-1 text-small text-grafite-2">
          Node.js 24, Express 5, TypeScript, Prisma 7, Zod 4 e better-auth. DDD
          e Clean Architecture por módulo.
        </p>
        <span className={done}>Pronto no código</span>
      </div>
      {arrow}
      <div className="grid gap-3 sm:grid-cols-3">
        <div data-step className={box}>
          <p className="font-bold">PostgreSQL 18</p>
          <p className="mt-1 text-small text-grafite-2">
            31 migrations com Prisma
          </p>
        </div>
        <div data-step className={box}>
          <p className="font-bold">Cloudflare R2</p>
          <p className="mt-1 text-small text-grafite-2">anexos e backup</p>
        </div>
        <div data-step className={`${box} border-dashed`}>
          <p className="font-bold">IA em Python</p>
          <p className="mt-1 text-small text-grafite-2">
            hexagonal, com pytest
          </p>
          <span className={wait}>Fase 3 de 7</span>
        </div>
      </div>
    </div>
  )
}

function FinalCta() {
  const { openContact } = useContact()
  return (
    <section className="on-dark bg-musgo py-20 text-papel md:py-28">
      <div className="shell">
        <h2 className="max-w-[18ch] text-h1 font-extrabold">
          Quer conversar sobre o VetInfo?
        </h2>
        <p className="mt-6 max-w-[46ch] text-lead text-papel/85">
          Posso mostrar o sistema rodando, explicar uma decisão ou ouvir uma
          ideia.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => openContact('vaga')}
            className="btn btn-claro"
          >
            Mandar uma mensagem
          </button>
          <ExternalLink href={profile.linkedin} className="btn btn-borda-clara">
            <LinkedInIcon size={18} />
            LinkedIn
          </ExternalLink>
          <Link to="/sites" className="btn btn-borda-clara">
            Ver os sites que eu fiz
          </Link>
        </div>
      </div>
    </section>
  )
}
