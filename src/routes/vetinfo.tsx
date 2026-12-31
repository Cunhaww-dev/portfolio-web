import { createFileRoute, Link } from '@tanstack/react-router'
import { useRef } from 'react'
import type { ReactNode } from 'react'
import { CodeBlock } from '../components/code-block'
import { ExternalLink } from '../components/external-link'
import { GitHubIcon, LinkedInIcon, LockIcon } from '../components/icons'
import { SectionLink } from '../components/section-link'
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
    t('VetInfo: o case | Lucas Fabri', 'VetInfo: case study | Lucas Fabri'),
    t(
      'Como eu construo o VetInfo, um prontuário digital para veterinários: DDD e Clean Architecture em Node.js, testes, CI, IA em Python e infra própria.',
      'How I build VetInfo, a digital medical record for vets: DDD and Clean Architecture in Node.js, tests, CI, AI in Python and my own infrastructure.',
    ),
  )
  const scopeRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // "VetInfo" é igual nas duas línguas, então o split não precisa refazer
        // Mesma folga do nome na home (.hero-char-mask), senão o "o" corta
        const split = SplitText.create('[data-split]', {
          type: 'chars',
          mask: 'chars',
          charsClass: 'hero-char',
        })
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from(split.chars, {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.04,
            onComplete: () => split.revert(),
          })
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

      <CaseSection id="problema" title={t('O problema', 'The problem')}>
        <p className="text-lead">
          {t(
            'O histórico do paciente fica espalhado entre a memória, o caderno e a conversa de WhatsApp.',
            'The patient history ends up spread across memory, a notebook and WhatsApp chats.',
          )}
        </p>
        <p className="mt-4 text-grafite-2">
          {t(
            'Os sistemas que existem são feitos para a clínica, com agenda, estoque e faturamento. O veterinário autônomo atende em vários lugares e precisa de outra coisa: registrar um atendimento completo em poucos minutos, e reencontrar o histórico daquele paciente meses depois.',
            'The systems out there are made for clinics, with calendars, stock and billing. An independent vet works in many places and needs something else: to record a full visit in a few minutes, and to find that patient history again months later.',
          )}
        </p>
        <p className="mt-4 text-grafite-2">
          {t(
            'Por isso o VetInfo não tem agenda, estoque nem faturamento. Nada disso é esquecimento, é foco.',
            'That is why VetInfo has no calendar, stock or billing. None of this was forgotten. It is focus.',
          )}
        </p>
      </CaseSection>

      <CaseSection
        id="dados"
        title={t(
          'Tudo nasce de um atendimento',
          'Everything starts with a visit',
        )}
      >
        <p className="text-grafite-2">
          {t(
            'A ideia que sustenta o sistema: toda informação clínica nasce de um atendimento. Não existe medicação solta nem anotação avulsa. A ficha do paciente é a soma dos atendimentos.',
            'The idea behind the system: all clinical information starts with a visit. There is no loose medication and no random note. The patient record is the sum of the visits.',
          )}
        </p>
        <DataTree />
        <p className="mt-6 text-small text-grafite-2">
          {t(
            'A única exceção é a vacina importada de um histórico antigo, que pode existir sem atendimento.',
            'The only exception is a vaccine imported from an old history, which can exist without a visit.',
          )}
        </p>
      </CaseSection>

      <CaseSection
        id="diferenciais"
        title={t('O que ele tem de diferente', 'What makes it different')}
      >
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {differentials.map((item) => (
            <li key={item.title.pt} className="border-t-2 border-grafite pt-4">
              <h3 className="text-[1.125rem] leading-snug font-bold">
                {t(item.title)}
              </h3>
              <p className="mt-2 text-grafite-2">{t(item.text)}</p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="arquitetura" title={t('Arquitetura', 'Architecture')}>
        <p className="text-lead">
          {t(
            'Back-end em Node.js, com DDD e Clean Architecture por módulo. O domínio não conhece o banco, o HTTP nem a biblioteca de login.',
            'Back-end in Node.js, with DDD and Clean Architecture per module. The domain does not know about the database, HTTP or the login library.',
          )}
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

        <h3 className="mt-14 text-h3 font-bold">
          {t('Um módulo por dentro', 'Inside one module')}
        </h3>
        <p className="mt-3 text-grafite-2">
          {t(
            'O módulo de atendimento. A regra mora no domain, o caso de uso orquestra e o Prisma, o Express e o Zod ficam na infra.',
            'The visits module. The rules live in domain, the use case orchestrates, and Prisma, Express and Zod stay in infra.',
          )}
        </p>
        <pre className="mt-6 overflow-x-auto rounded-2xl border border-linha bg-papel-2 p-5 font-mono text-[0.8125rem] leading-[1.75] text-grafite">
          {t(moduleTree)}
        </pre>

        <h3 className="mt-14 text-h3 font-bold">
          {t('Registrar um atendimento', 'Recording a visit')}
        </h3>
        <p className="mt-3 text-grafite-2">
          {t(
            'O caso de uso recebe as portas no construtor, sempre busca com o userId e devolve Either. Ele também guarda quem escreveu o atendimento: se o estudante virar profissional, o registro antigo continua de estudante.',
            'The use case gets its ports in the constructor, always queries with the userId and returns an Either. It also saves who wrote the visit: if the student becomes a professional, the old record stays a student record.',
          )}
        </p>
        <div className="mt-6">
          <CodeBlock {...codeBackend} lang="typescript" />
        </div>
        {locale === 'en' && (
          <p className="mt-3 text-small text-grafite-2">
            The code comments are in Portuguese, as in the real repository.
          </p>
        )}
      </CaseSection>

      <CaseSection id="decisoes" title={t('Três decisões', 'Three decisions')}>
        <p className="text-grafite-2">
          {t(
            'Toda decisão técnica do VetInfo vira uma nota, com o contexto, o motivo, as opções que ficaram de fora e o custo aceito. Estas são três delas.',
            'Every technical decision in VetInfo becomes a note, with the context, the reason, the options left out and the accepted cost. These are three of them.',
          )}
        </p>
        <ol className="mt-10 grid gap-12">
          {decisions.map((d) => (
            <li key={d.title.pt}>
              <h3 className="text-h3 font-bold">{t(d.title)}</h3>
              <dl className="mt-4 grid gap-4">
                <div>
                  <dt className="text-small font-bold text-musgo">
                    {t('Contexto', 'Context')}
                  </dt>
                  <dd className="mt-1 text-grafite-2">{t(d.context)}</dd>
                </div>
                <div>
                  <dt className="text-small font-bold text-musgo">
                    {t('Decisão', 'Decision')}
                  </dt>
                  <dd className="mt-1">{t(d.decision)}</dd>
                </div>
                <div>
                  <dt className="text-small font-bold text-musgo">
                    {t('Custo aceito', 'Accepted cost')}
                  </dt>
                  <dd className="mt-1 text-grafite-2">{t(d.cost)}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
        <p className="mt-10 rounded-2xl bg-papel-2 p-5 text-grafite-2">
          <strong className="text-grafite">
            {t('Uma falha que eu encontrei.', 'A flaw I found.')}
          </strong>{' '}
          {t(
            'Em novembro, uma rota da biblioteca de login deixava um estudante virar profissional com um CRMV falso. Fechei a rota e escrevi um teste de integração para ela não voltar.',
            'In November, a route from the login library let a student become a professional with a fake vet license. I closed the route and wrote an integration test so it does not come back.',
          )}
        </p>
      </CaseSection>

      <CaseSection id="qualidade" title={t('Testes e CI', 'Tests and CI')}>
        <ul className="grid gap-5">
          <Bullet>
            {t(
              '38 arquivos de teste no back-end com Vitest: 26 unitários e 12 de integração, contra um PostgreSQL de verdade.',
              '38 test files on the back-end with Vitest: 26 unit and 12 integration tests, against a real PostgreSQL.',
            )}
          </Bullet>
          <Bullet>
            {t(
              'Um teste de escopo prova, para cada tipo de dado, que um usuário não enxerga o dado de outro.',
              'A scope test proves, for each kind of data, that one user cannot see the data of another.',
            )}
          </Bullet>
          <Bullet>
            {t(
              'CI no GitHub Actions em cada pull request: Prettier, tipos, testes unitários, testes de integração e build. Quando passa, o merge na staging é automático.',
              'CI on GitHub Actions for every pull request: Prettier, types, unit tests, integration tests and build. When it passes, the merge into staging is automatic.',
            )}
          </Bullet>
          <Bullet>
            {t(
              'O Swagger sai dos schemas Zod, e os tipos do front-end são gerados a partir dele.',
              'Swagger comes from the Zod schemas, and the front-end types are generated from it.',
            )}
          </Bullet>
          <Bullet>
            {t(
              'O front-end ainda não tem testes. O CI dele roda formatação, lint e build.',
              'The front-end has no tests yet. Its CI runs formatting, lint and build.',
            )}
          </Bullet>
        </ul>
      </CaseSection>

      <CaseSection id="ia" title={t('A IA, em Python', 'The AI, in Python')}>
        <p className="text-lead">
          {t(
            'Um serviço para responder dúvidas sobre medicamentos com base nas bulas. IA em Python, produto em Node, cada um no que é melhor.',
            'A service to answer questions about drugs, based on their leaflets. AI in Python, product in Node, each one where it is best.',
          )}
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
          {t(
            'Está na fase 3 de 7. A arquitetura hexagonal e os 21 testes estão prontos, mas ainda sem LLM: hoje o modelo é um adaptador falso. Assim eu testo o fluxo inteiro sem gastar com API, e trocar pelo Claude não muda o caso de uso.',
            'It is in phase 3 of 7. The hexagonal architecture and the 21 tests are ready, but there is no LLM yet: today the model is a fake adapter. This way I test the whole flow without paying for an API, and switching to Claude does not change the use case.',
          )}
        </p>
        <div className="mt-6">
          <CodeBlock {...codeIa} lang="python" />
        </div>
      </CaseSection>

      <CaseSection id="infra" title="Infra">
        <p className="text-grafite-2">
          {t(
            'A VPS já está pronta e espera o deploy. Eu configurei tudo e testei a restauração do backup antes de colocar qualquer dado real.',
            'The VPS is ready and waiting for the deploy. I set it all up and tested the backup restore before putting in any real data.',
          )}
        </p>
        <ul className="mt-8 grid gap-4">
          {infra.map((item) => (
            <Bullet key={item.pt}>{t(item)}</Bullet>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="linha-do-tempo" title={t('Linha do tempo', 'Timeline')}>
        <ol className="relative grid gap-7 border-l-2 border-linha pl-6">
          {timeline.map((item) => (
            <li key={item.month} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[calc(1.5rem+7px)] size-3 rounded-full bg-musgo"
              />
              <p className="text-small font-semibold text-grafite-2">
                <time dateTime={item.month}>
                  {formatMonth(item.month, locale)}
                </time>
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
              {t('Próximo passo', 'Next step')}
            </p>
            <p className="mt-1">
              {t(
                '2FA, LGPD e auditoria de segurança OWASP. Depois, o deploy e os primeiros veterinários usando.',
                '2FA, LGPD and an OWASP security audit. Then the deploy, and the first vets using it.',
              )}
            </p>
          </li>
        </ol>
      </CaseSection>

      <CaseSection id="processo" title={t('Como eu trabalho', 'How I work')}>
        <ul className="grid gap-5">
          <Bullet>
            {t(
              'Toda mudança entra por pull request na staging, com CI. São 78 PRs no back-end e 94 no front-end.',
              'Every change goes in through a pull request to staging, with CI. There are 78 PRs on the back-end and 94 on the front-end.',
            )}
          </Bullet>
          <Bullet>
            {t(
              'Cada decisão técnica vira uma nota. São 49 até agora.',
              'Every technical decision becomes a note. There are 49 so far.',
            )}
          </Bullet>
          <Bullet>
            {t(
              'Programo com o Claude Code como par. Eu decido o produto e a arquitetura, reviso o código e registro o porquê de cada escolha.',
              'I code with Claude Code as a pair. I decide the product and the architecture, review the code and write down the reason for each choice.',
            )}
          </Bullet>
        </ul>
      </CaseSection>

      <CaseSection id="codigo" title={t('O código', 'The code')}>
        <ul className="border-b border-linha">
          {repos.map((repo) => {
            const info = (
              <span>
                <span className="flex items-center gap-2 font-mono font-semibold">
                  {repo.href ? (
                    <GitHubIcon size={18} />
                  ) : (
                    <LockIcon size={18} />
                  )}
                  {repo.name}
                </span>
                <span className="mt-1 block text-grafite-2">
                  {t(repo.text)}
                </span>
              </span>
            )
            return (
              <li key={repo.name} className="border-t border-linha">
                {repo.href ? (
                  <ExternalLink
                    href={repo.href}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    {info}
                    <span className="link-marca shrink-0 font-semibold">
                      {t('Abrir', 'Open')}
                    </span>
                  </ExternalLink>
                ) : (
                  <div className="flex items-center justify-between gap-4 py-5">
                    {info}
                    <span className="shrink-0 text-small font-semibold text-grafite-2">
                      {t('Privado', 'Private')}
                    </span>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        <p className="mt-6 max-w-[60ch] text-grafite-2">
          {t(
            'O back-end e a IA são privados, porque vão guardar dados de pacientes e tutores. Numa entrevista eu abro o código e mostro qualquer parte.',
            'The back-end and the AI are private, because they will store data about patients and pet owners. In an interview I can open the code and show any part of it.',
          )}
        </p>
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
        <span className="tipo">{t('Produto próprio', 'My own product')}</span>
        <span className="text-grafite-2">
          {t(
            'Em desenvolvimento desde fevereiro de 2026',
            'In development since February 2026',
          )}
        </span>
      </p>
      <h1 data-split className="mt-6 text-hero font-extrabold">
        VetInfo
      </h1>
      <p data-fade className="mt-6 max-w-[38ch] text-lead">
        {t(
          'Um prontuário clínico digital para veterinários autônomos e estudantes. Feito para o veterinário, não para a clínica.',
          'A digital medical record for independent vets and vet students. Made for the vet, not for the clinic.',
        )}
      </p>

      <div data-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ExternalLink href={lp.url} className="btn btn-primary" arrow>
          {t('Abrir vetinfo.com.br', 'Open vetinfo.com.br')}
        </ExternalLink>
        <SectionLink to="arquitetura" className="btn btn-ghost">
          {t('Ver a arquitetura', 'See the architecture')}
        </SectionLink>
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
            {t(
              'A landing page, no ar em vetinfo.com.br.',
              'The landing page, live at vetinfo.com.br.',
            )}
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
      <div className="max-w-[44rem] min-w-0 md:col-span-8">{children}</div>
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
  const t = useT()
  const shape = 'inline-flex flex-col rounded-xl border px-4 py-2.5'
  const node = `${shape} border-linha bg-papel`
  const branch = 'absolute top-[1.4rem] -left-5 h-0.5 w-5 bg-grafite/60'
  const leaves = [
    ['SOAP', t('um por atendimento', 'one per visit')],
    [
      t('Medicações', 'Medications'),
      t('com dose e período', 'with dose and period'),
    ],
    [t('Vacinas', 'Vaccines'), t('com a próxima dose', 'with the next dose')],
    [t('Anexos', 'Attachments'), t('exames e fotos', 'exams and photos')],
  ]

  return (
    <div data-tree className="mt-8 rounded-2xl bg-papel-2 p-5 md:p-8">
      <ul
        aria-label={t(
          'Como os dados se organizam',
          'How the data is organized',
        )}
      >
        <li>
          <span data-node className={`${shape} border-grafite bg-papel`}>
            <strong>{t('Veterinário ou estudante', 'Vet or student')}</strong>
            <span className="text-small text-grafite-2">
              {t('cada um com o seu ambiente', 'each one with their own space')}
            </span>
          </span>
          <ul className="ml-6 border-l-2 border-grafite/60 pt-3 pl-5">
            <li className="relative">
              <span data-branch className={branch} />
              <span data-node className={node}>
                <strong>{t('Paciente', 'Patient')}</strong>
                <span className="text-small text-grafite-2">
                  {t(
                    'com tutor, ou sem tutor para ONGs e resgates',
                    'with an owner, or without one for shelters and rescues',
                  )}
                </span>
              </span>
              <ul className="ml-6 border-l-2 border-grafite/60 pt-3 pl-5">
                <li className="relative">
                  <span data-branch className={branch} />
                  <span
                    data-node
                    className={`${shape} border-musgo bg-musgo text-papel`}
                  >
                    <strong>{t('Atendimento', 'Visit')}</strong>
                    <span className="text-small text-papel/80">
                      {t('onde tudo nasce', 'where everything starts')}
                    </span>
                  </span>
                  <ul className="ml-6 grid gap-3 border-l-2 border-grafite/60 pt-3 pl-5">
                    {leaves.map(([name, hint]) => (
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
  const t = useT()
  const box = 'rounded-2xl border border-linha bg-papel p-4 md:p-5'
  const chip =
    'mt-3 inline-flex rounded-full px-2.5 py-0.5 text-small font-semibold'
  const done = `${chip} bg-musgo-claro text-musgo-2`
  const wait = `${chip} bg-marca/50 text-grafite`
  const ready = t('Pronto no código', 'Done in code')
  const arrow = (
    <div aria-hidden="true" className="mx-auto h-8 w-0.5 bg-grafite/50" />
  )

  return (
    <div
      data-flow
      className="mt-10"
      aria-label={t(
        'Como as peças do sistema se ligam',
        'How the parts of the system connect',
      )}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div data-step className={box}>
          <p className="font-bold">Landing page</p>
          <p className="mt-1 text-small text-grafite-2">
            {t(
              'Next.js 16 no Cloudflare Workers',
              'Next.js 16 on Cloudflare Workers',
            )}
          </p>
          <span className={done}>{t('No ar', 'Live')}</span>
        </div>
        <div data-step className={box}>
          <p className="font-bold">{t('App web', 'Web app')}</p>
          <p className="mt-1 text-small text-grafite-2">
            {t(
              'React 19, Vite, TanStack Router e Query',
              'React 19, Vite, TanStack Router and Query',
            )}
          </p>
          <span className={done}>{ready}</span>
        </div>
      </div>
      <div className="grid sm:grid-cols-2">
        <span className="hidden sm:block" />
        <div className="flex flex-col items-center">
          {arrow}
          <p className="-mt-1 mb-1 text-small text-grafite-2">
            {t('HTTPS e cookie httpOnly', 'HTTPS and httpOnly cookie')}
          </p>
        </div>
      </div>
      <div data-step className={`${box} border-grafite`}>
        <p className="font-bold">API</p>
        <p className="mt-1 text-small text-grafite-2">
          {t(
            'Node.js 24, Express 5, TypeScript, Prisma 7, Zod 4 e better-auth. DDD e Clean Architecture por módulo.',
            'Node.js 24, Express 5, TypeScript, Prisma 7, Zod 4 and better-auth. DDD and Clean Architecture per module.',
          )}
        </p>
        <span className={done}>{ready}</span>
      </div>
      {arrow}
      <div className="grid gap-3 sm:grid-cols-3">
        <div data-step className={box}>
          <p className="font-bold">PostgreSQL 18</p>
          <p className="mt-1 text-small text-grafite-2">
            {t('31 migrations com Prisma', '31 migrations with Prisma')}
          </p>
        </div>
        <div data-step className={box}>
          <p className="font-bold">Cloudflare R2</p>
          <p className="mt-1 text-small text-grafite-2">
            {t('anexos e backup', 'attachments and backups')}
          </p>
        </div>
        <div data-step className={`${box} border-dashed`}>
          <p className="font-bold">{t('IA em Python', 'AI in Python')}</p>
          <p className="mt-1 text-small text-grafite-2">
            {t('hexagonal, com pytest', 'hexagonal, with pytest')}
          </p>
          <span className={wait}>{t('Fase 3 de 7', 'Phase 3 of 7')}</span>
        </div>
      </div>
    </div>
  )
}

function FinalCta() {
  const t = useT()
  const { openContact } = useContact()
  return (
    <section className="on-dark bg-musgo py-20 text-papel md:py-28">
      <div className="shell">
        <h2 className="max-w-[18ch] text-h1 font-extrabold">
          {t('Quer conversar sobre o VetInfo?', 'Want to talk about VetInfo?')}
        </h2>
        <p className="mt-6 max-w-[46ch] text-lead text-papel/85">
          {t(
            'Posso mostrar o sistema rodando, explicar uma decisão ou ouvir uma ideia.',
            'I can show you the system running, explain a decision or hear an idea.',
          )}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => openContact('vaga')}
            className="btn btn-claro"
          >
            {t('Mandar uma mensagem', 'Send a message')}
          </button>
          <ExternalLink href={profile.linkedin} className="btn btn-borda-clara">
            <LinkedInIcon size={18} />
            LinkedIn
          </ExternalLink>
          <Link to="/sites" className="btn btn-borda-clara">
            {t('Ver os sites que eu fiz', 'See the websites I built')}
          </Link>
        </div>
      </div>
    </section>
  )
}
