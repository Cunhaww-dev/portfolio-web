import type { Text } from '../i18n/locale'

/*
  Conteúdo do case do VetInfo.
  Números conferidos no GitHub e nas notas do projeto em 30/12/2026.
*/

export const repos: { name: string; text: Text; href: string }[] = [
  {
    name: 'vetinfo-backend',
    text: {
      pt: 'API em Node.js, Express 5, Prisma 7 e PostgreSQL 18.',
      en: 'API with Node.js, Express 5, Prisma 7 and PostgreSQL 18.',
    },
    href: 'https://github.com/Cunhaww-dev/vetinfo-backend',
  },
  {
    name: 'vetinfo-frontend',
    text: {
      pt: 'App em React 19, Vite e TanStack Router e Query.',
      en: 'App with React 19, Vite and TanStack Router and Query.',
    },
    href: 'https://github.com/Cunhaww-dev/vetinfo-frontend',
  },
  {
    name: 'vetinfo-ia',
    text: {
      pt: 'Serviço de IA em Python, com arquitetura hexagonal.',
      en: 'AI service in Python, with hexagonal architecture.',
    },
    href: 'https://github.com/Cunhaww-dev/vetinfo-ia',
  },
  {
    name: 'Vetinfo-LP',
    text: {
      pt: 'Landing page em Next.js 16, no Cloudflare Workers.',
      en: 'Landing page with Next.js 16, on Cloudflare Workers.',
    },
    href: 'https://github.com/Cunhaww-dev/Vetinfo-LP',
  },
]

export const status: { label: Text; text: Text; tone: 'ok' | 'next' }[] = [
  {
    label: { pt: 'No ar', en: 'Live' },
    text: {
      pt: 'A landing page, com lista de espera e e-mail de confirmação.',
      en: 'The landing page, with a waitlist and a confirmation email.',
    },
    tone: 'ok',
  },
  {
    label: { pt: 'Pronto no código', en: 'Done in code' },
    text: {
      pt: 'O MVP do back-end e do front-end, que roda completo na minha máquina.',
      en: 'The back-end and front-end MVP, which runs end to end on my machine.',
    },
    tone: 'ok',
  },
  {
    label: { pt: 'Antes de abrir', en: 'Before launch' },
    text: {
      pt: '2FA, LGPD, auditoria de segurança OWASP e o deploy na VPS.',
      en: '2FA, LGPD (Brazilian data law), an OWASP security audit and the deploy to the VPS.',
    },
    tone: 'next',
  },
]

export const differentials: { title: Text; text: Text }[] = [
  {
    title: {
      pt: 'Feito para o veterinário, não para a clínica',
      en: 'Made for the vet, not for the clinic',
    },
    text: {
      pt: 'Só o prontuário. Sem agenda, estoque ou faturamento no caminho de quem atende em vários lugares.',
      en: 'Only the medical record. No calendar, stock or billing in the way of a vet who works in many places.',
    },
  },
  {
    title: {
      pt: 'O histórico acompanha o pet',
      en: 'The history follows the pet',
    },
    text: {
      pt: 'O tutor libera o acesso com um QR code. O veterinário novo vê o que o anterior registrou, só para leitura.',
      en: 'The owner gives access with a QR code. The new vet sees what the last one wrote, read only.',
    },
  },
  {
    title: {
      pt: 'Estudante e veterinário na mesma conta',
      en: 'Student and vet in the same account',
    },
    text: {
      pt: 'O estudante usa as mesmas telas. Quando recebe o CRMV, a conta vira profissional, e o que ele registrou antes continua marcado como de estudante.',
      en: 'Students use the same screens. When they get their vet license, the account becomes professional, and what they wrote before stays marked as a student record.',
    },
  },
  {
    title: {
      pt: 'Caso clínico para estudo, com consentimento',
      en: 'Clinical cases for study, with consent',
    },
    text: {
      pt: 'O compartilhamento é só para leitura, tem prazo, o tutor pode revogar e cada acesso fica registrado.',
      en: 'Sharing is read only and has an end date. The owner can revoke it, and every access is logged.',
    },
  },
]

export const facts: { label: Text; value: Text }[] = [
  {
    label: { pt: 'Módulos no back-end', en: 'Back-end modules' },
    value: { pt: '14', en: '14' },
  },
  {
    label: { pt: 'Casos de uso', en: 'Use cases' },
    value: { pt: '79', en: '79' },
  },
  {
    label: { pt: 'Domínio isolado', en: 'Isolated domain' },
    value: {
      pt: 'domain e application não importam Prisma, Express, Zod nem better-auth',
      en: 'domain and application do not import Prisma, Express, Zod or better-auth',
    },
  },
  {
    label: { pt: 'Testes no back-end', en: 'Back-end tests' },
    value: {
      pt: '38 arquivos: 26 unitários e 12 de integração',
      en: '38 files: 26 unit and 12 integration',
    },
  },
  {
    label: { pt: 'Pull requests', en: 'Pull requests' },
    value: {
      pt: '78 no back-end e 94 no front-end',
      en: '78 on the back-end and 94 on the front-end',
    },
  },
  {
    label: { pt: 'Decisões registradas', en: 'Recorded decisions' },
    value: {
      pt: '49 notas, com contexto, motivo e custo',
      en: '49 notes, with context, reason and cost',
    },
  },
]

export const decisions: {
  title: Text
  context: Text
  decision: Text
  cost: Text
}[] = [
  {
    title: {
      pt: 'Escopo por usuário no repositório, sem RLS',
      en: 'User scope in the repository, without RLS',
    },
    context: {
      pt: 'Um veterinário nunca pode ver o prontuário de outro. É a regra mais crítica do sistema.',
      en: "A vet can never see another vet's records. It is the most critical rule in the system.",
    },
    decision: {
      pt: 'A porta do repositório exige o userId em toda busca, e o TypeScript obriga a passar. Dado de outra pessoa responde 404, porque um 403 contaria que o paciente existe.',
      en: "The repository port asks for the userId in every query, and TypeScript forces you to pass it. Someone else's data returns 404, because a 403 would tell that the patient exists.",
    },
    cost: {
      pt: 'Sem Row-Level Security, o banco não barra uma consulta sem filtro. A garantia é o repositório e um teste de integração que prova que B não enxerga o dado de A.',
      en: "Without Row-Level Security, the database does not block a query with no filter. The guarantee is the repository, plus an integration test that proves B cannot see A's data.",
    },
  },
  {
    title: {
      pt: 'Either no lugar de exception',
      en: 'Either instead of exceptions',
    },
    context: {
      pt: 'Erro de regra de negócio não é excepcional, é um resultado previsto. Com throw, o tipo de retorno esconde o que pode dar errado.',
      en: 'A business rule error is not exceptional, it is an expected result. With throw, the return type hides what can go wrong.',
    },
    decision: {
      pt: 'O caso de uso devolve Either. O erro carrega uma palavra do negócio, como not_found ou conflict, e não um status HTTP. Um handler global traduz para 404, 409 ou 422.',
      en: 'The use case returns an Either. The error carries a business word, like not_found or conflict, not an HTTP status. A global handler maps it to 404, 409 or 422.',
    },
    cost: {
      pt: 'O controller ainda precisa checar o isLeft() em cada rota.',
      en: 'The controller still has to check isLeft() in every route.',
    },
  },
  {
    title: {
      pt: 'Sessão só em cookie httpOnly',
      en: 'Session only in an httpOnly cookie',
    },
    context: {
      pt: 'O primeiro login usava JWT feito à mão. Eu vi o token no corpo da resposta, no DevTools do front.',
      en: 'The first login used a hand-made JWT. I saw the token in the response body, in the front-end DevTools.',
    },
    decision: {
      pt: 'Troquei pelo better-auth, com a sessão no Postgres e cookie httpOnly. Ele fica atrás de uma porta: trocar de biblioteca é uma linha.',
      en: 'I moved to better-auth, with the session in Postgres and an httpOnly cookie. It sits behind a port, so changing the library is one line.',
    },
    cost: {
      pt: 'As tabelas de sessão seguem o formato da biblioteca, e um app mobile vai precisar de outra estratégia.',
      en: 'The session tables follow the library format, and a mobile app will need another approach.',
    },
  },
]

export const timeline: { month: string; text: Text }[] = [
  {
    month: '2026-02',
    text: {
      pt: 'Primeira versão, ainda com outro nome, em Express e MySQL. Ela serviu para eu entender o problema.',
      en: 'First version, still with another name, with Express and MySQL. It helped me understand the problem.',
    },
  },
  {
    month: '2026-06',
    text: {
      pt: 'Começo da landing page, com lista de espera.',
      en: 'Start of the landing page, with a waitlist.',
    },
  },
  {
    month: '2026-08',
    text: {
      pt: 'O projeto vira VetInfo. Troco o MVC por DDD e Clean Architecture e recomeço o back-end do zero.',
      en: 'The project becomes VetInfo. I replace MVC with DDD and Clean Architecture and restart the back-end from scratch.',
    },
  },
  {
    month: '2026-10',
    text: {
      pt: 'better-auth no lugar do login feito à mão. Começo o serviço de IA em Python.',
      en: 'better-auth replaces the hand-made login. I start the AI service in Python.',
    },
  },
  {
    month: '2026-11',
    text: {
      pt: 'Atendimento com SOAP, medicações, vacinas, anexos e consentimento. Front-end em React. CI com merge automático na staging.',
      en: 'Visits with SOAP notes, medications, vaccines, attachments and consent. React front-end. CI with automatic merge into staging.',
    },
  },
  {
    month: '2026-12',
    text: {
      pt: 'Conta do tutor com acesso por QR code. Landing page no Cloudflare Workers. VPS pronta para o deploy.',
      en: 'Owner accounts with QR code access. Landing page on Cloudflare Workers. VPS ready for the deploy.',
    },
  },
]

export const infra: Text[] = [
  {
    pt: 'VPS ARM64 na Oracle Cloud, em São Paulo',
    en: 'ARM64 VPS on Oracle Cloud, in São Paulo',
  },
  {
    pt: 'Cloudflare na frente, com SSL Full strict. A porta 443 só aceita conexões vindas do Cloudflare',
    en: 'Cloudflare in front, with Full strict SSL. Port 443 only accepts connections from Cloudflare',
  },
  {
    pt: 'Nginx com HTTPS e cabeçalhos de segurança',
    en: 'Nginx with HTTPS and security headers',
  },
  {
    pt: 'PostgreSQL isolado, sem porta aberta e com um usuário sem permissão de administrador',
    en: 'Isolated PostgreSQL, with no open port and a user without admin rights',
  },
  {
    pt: 'Backup diário criptografado no Cloudflare R2, guardado por 30 dias, com restauração testada',
    en: 'Daily encrypted backup on Cloudflare R2, kept for 30 days, with a tested restore',
  },
  {
    pt: 'fail2ban, SSH para um usuário só e atualização automática',
    en: 'fail2ban, SSH for a single user and automatic updates',
  },
]

export const iaRules: Text[] = [
  {
    pt: 'Resposta sem fonte não existe.',
    en: 'There is no answer without a source.',
  },
  {
    pt: 'A IA nunca inventa dose: o número vem do código.',
    en: 'The AI never makes up a dose: the number comes from code.',
  },
  {
    pt: 'Quem decide é o veterinário.',
    en: 'The vet makes the decision.',
  },
]

export const codeBackend = {
  file: 'src/modules/visits/application/register-visit.usecase.ts',
  href: 'https://github.com/Cunhaww-dev/vetinfo-backend/blob/main/src/modules/visits/application/register-visit.usecase.ts#L20-L49',
  code: `
export class RegisterVisit {
  constructor(
    private readonly visits: VisitRepository,
    private readonly users: UserRepository,
  ) {}

  async execute(
    input: RegisterVisitInput,
  ): Promise<Either<DomainError, Visit>> {
    const patient = await this.visits.findPatient(input.patientId, input.userId)
    if (!patient) return left(new PatientNotFound(input.patientId))

    // O snapshot: lê o tipo do autor no banco, agora, e copia para o atendimento.
    // Se o estudante virar profissional amanhã, este atendimento continua "student".
    const author = await this.users.findById(input.userId)
    if (!author) return left(new UserNotFound(input.userId))

    const result = Visit.create({
      ...input,
      authorType: author.type,
      patientBirthDate: patient.birthDate,
      bodyConditionScale: patient.bodyConditionScale,
    })
    if (result.isLeft()) return left(result.value)

    await this.visits.create(result.value)

    return right(result.value)
  }
}`,
}

export const codeIa = {
  file: 'src/vetinfo_ia/application/answer_question.py',
  href: 'https://github.com/Cunhaww-dev/vetinfo-ia/blob/master/src/vetinfo_ia/application/answer_question.py',
  code: `
from vetinfo_ia.application.ports import AnswerModel, ChunkSearch
from vetinfo_ia.domain.answer import Answer
from vetinfo_ia.domain.source import Source


class AnswerQuestion:
    def __init__(self, search: ChunkSearch, model: AnswerModel) -> None:
        self._search = search
        self._model = model

    def execute(self, question: str) -> Answer | None:
        chunks = self._search.search(question)
        if not chunks:
            return None
        text = self._model.generate(question, chunks)
        sources = tuple(
            Source(document=c.document, page=c.page, excerpt=c.text) for c in chunks
        )
        return Answer(text=text, sources=sources)`,
}

export const moduleTree: Text = {
  pt: `visits/
├── domain/
│   ├── visit-entity.ts
│   ├── visit-repository.ts   a porta
│   ├── soap.ts
│   ├── vital-signs.ts
│   └── errors/               7 erros do negócio
├── application/
│   ├── register-visit.usecase.ts
│   ├── finish-visit.usecase.ts
│   └── ...                   8 casos de uso
└── infra/
    ├── prisma-visit.repository.ts
    ├── visit.controller.ts
    └── visit.routes.ts`,
  en: `visits/
├── domain/
│   ├── visit-entity.ts
│   ├── visit-repository.ts   the port
│   ├── soap.ts
│   ├── vital-signs.ts
│   └── errors/               7 business errors
├── application/
│   ├── register-visit.usecase.ts
│   ├── finish-visit.usecase.ts
│   └── ...                   8 use cases
└── infra/
    ├── prisma-visit.repository.ts
    ├── visit.controller.ts
    └── visit.routes.ts`,
}
