/*
  Conteúdo do case do VetInfo.
  Números conferidos no GitHub e nas notas do projeto em 30/12/2026.
*/

export const repos = [
  {
    name: 'vetinfo-backend',
    text: 'API em Node.js, Express 5, Prisma 7 e PostgreSQL 18.',
    href: 'https://github.com/Cunhaww-dev/vetinfo-backend',
  },
  {
    name: 'vetinfo-frontend',
    text: 'App em React 19, Vite e TanStack Router e Query.',
    href: 'https://github.com/Cunhaww-dev/vetinfo-frontend',
  },
  {
    name: 'vetinfo-ia',
    text: 'Serviço de IA em Python, com arquitetura hexagonal.',
    href: 'https://github.com/Cunhaww-dev/vetinfo-ia',
  },
  {
    name: 'Vetinfo-LP',
    text: 'Landing page em Next.js 16, no Cloudflare Workers.',
    href: 'https://github.com/Cunhaww-dev/Vetinfo-LP',
  },
] as const

export const status = [
  {
    label: 'No ar',
    text: 'A landing page, com lista de espera e e-mail de confirmação.',
    tone: 'ok',
  },
  {
    label: 'Pronto no código',
    text: 'O MVP do back-end e do front-end, que roda completo na minha máquina.',
    tone: 'ok',
  },
  {
    label: 'Antes de abrir',
    text: '2FA, LGPD, auditoria de segurança OWASP e o deploy na VPS.',
    tone: 'next',
  },
] as const

export const differentials = [
  {
    title: 'Feito para o veterinário, não para a clínica',
    text: 'Só o prontuário. Sem agenda, estoque ou faturamento no caminho de quem atende em vários lugares.',
  },
  {
    title: 'O histórico acompanha o pet',
    text: 'O tutor libera o acesso com um QR code. O veterinário novo vê o que o anterior registrou, só para leitura.',
  },
  {
    title: 'Estudante e veterinário na mesma conta',
    text: 'O estudante usa as mesmas telas. Quando recebe o CRMV, a conta vira profissional, e o que ele registrou antes continua marcado como de estudante.',
  },
  {
    title: 'Caso clínico para estudo, com consentimento',
    text: 'O compartilhamento é só para leitura, tem prazo, o tutor pode revogar e cada acesso fica registrado.',
  },
] as const

export const facts = [
  { label: 'Módulos no back-end', value: '14' },
  { label: 'Casos de uso', value: '79' },
  {
    label: 'Domínio isolado',
    value:
      'domain e application não importam Prisma, Express, Zod nem better-auth',
  },
  {
    label: 'Testes no back-end',
    value: '38 arquivos: 26 unitários e 12 de integração',
  },
  { label: 'Pull requests', value: '78 no back-end e 94 no front-end' },
  {
    label: 'Decisões registradas',
    value: '49 notas, com contexto, motivo e custo',
  },
] as const

export const decisions = [
  {
    title: 'Escopo por usuário no repositório, sem RLS',
    context:
      'Um veterinário nunca pode ver o prontuário de outro. É a regra mais crítica do sistema.',
    decision:
      'A porta do repositório exige o userId em toda busca, e o TypeScript obriga a passar. Dado de outra pessoa responde 404, porque um 403 contaria que o paciente existe.',
    cost: 'Sem Row-Level Security, o banco não barra uma consulta sem filtro. A garantia é o repositório e um teste de integração que prova que B não enxerga o dado de A.',
  },
  {
    title: 'Either no lugar de exception',
    context:
      'Erro de regra de negócio não é excepcional, é um resultado previsto. Com throw, o tipo de retorno esconde o que pode dar errado.',
    decision:
      'O caso de uso devolve Either. O erro carrega uma palavra do negócio, como not_found ou conflict, e não um status HTTP. Um handler global traduz para 404, 409 ou 422.',
    cost: 'O controller ainda precisa checar o isLeft() em cada rota.',
  },
  {
    title: 'Sessão só em cookie httpOnly',
    context:
      'O primeiro login usava JWT feito à mão. Eu vi o token no corpo da resposta, no DevTools do front.',
    decision:
      'Troquei pelo better-auth, com a sessão no Postgres e cookie httpOnly. Ele fica atrás de uma porta: trocar de biblioteca é uma linha.',
    cost: 'As tabelas de sessão seguem o formato da biblioteca, e um app mobile vai precisar de outra estratégia.',
  },
] as const

export const timeline = [
  {
    date: 'fev 2026',
    text: 'Primeira versão, ainda com outro nome, em Express e MySQL. Ela serviu para eu entender o problema.',
  },
  {
    date: 'jun 2026',
    text: 'Começo da landing page, com lista de espera.',
  },
  {
    date: 'ago 2026',
    text: 'O projeto vira VetInfo. Troco o MVC por DDD e Clean Architecture e recomeço o back-end do zero.',
  },
  {
    date: 'out 2026',
    text: 'better-auth no lugar do login feito à mão. Começo o serviço de IA em Python.',
  },
  {
    date: 'nov 2026',
    text: 'Atendimento com SOAP, medicações, vacinas, anexos e consentimento. Front-end em React. CI com merge automático na staging.',
  },
  {
    date: 'dez 2026',
    text: 'Conta do tutor com acesso por QR code. Landing page no Cloudflare Workers. VPS pronta para o deploy.',
  },
] as const

export const infra = [
  'VPS ARM64 na Oracle Cloud, em São Paulo',
  'Cloudflare na frente, com SSL Full strict. A porta 443 só aceita conexões vindas do Cloudflare',
  'Nginx com HTTPS e cabeçalhos de segurança',
  'PostgreSQL isolado, sem porta aberta e com um usuário sem permissão de administrador',
  'Backup diário criptografado no Cloudflare R2, guardado por 30 dias, com restauração testada',
  'fail2ban, SSH para um usuário só e atualização automática',
] as const

export const iaRules = [
  'Resposta sem fonte não existe.',
  'A IA nunca inventa dose: o número vem do código.',
  'Quem decide é o veterinário.',
] as const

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

export const moduleTree = `visits/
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
    └── visit.routes.ts`
