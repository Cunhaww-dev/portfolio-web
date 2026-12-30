# Lucas Fabri | Portfólio

O meu portfólio, no ar em [lucasfabri.com.br](https://www.lucasfabri.com.br).

Ele tem três páginas:

- **Início:** quem eu sou, o VetInfo, os sites que eu fiz, outros projetos e a minha trajetória desenhada como um `git log --graph`.
- **/vetinfo:** o case do VetInfo, com arquitetura, decisões, testes, IA e infra.
- **/sites:** os sites para pequenos negócios, com o site inteiro rolando dentro de um celular.

## Stack

- React 19, TypeScript e Vite
- TanStack Router (rotas por arquivo)
- Tailwind CSS v4
- GSAP com ScrollTrigger e SplitText, e Lenis para a rolagem suave no computador
- React Hook Form e Zod no formulário de contato (Formspree)
- Shiki para os trechos de código
- Prettier para formatar e Biome para o lint

## Como rodar

```bash
pnpm install
pnpm dev            # http://localhost:5173
pnpm build          # tipos + build de produção em dist/
pnpm preview        # serve o build
pnpm format         # formata com o Prettier
pnpm format:check   # confere a formatação
pnpm lint           # lint com o Biome
```

## Onde mudar cada coisa

| O que                       | Onde                                |
| --------------------------- | ----------------------------------- |
| Textos, links e contatos    | `src/data/profile.ts`               |
| Sites e outros projetos     | `src/data/projects.ts`              |
| Trajetória (git log)        | `src/data/timeline.ts`              |
| Conteúdo do case do VetInfo | `src/data/vetinfo.ts`               |
| Cores, fontes e tamanhos    | `@theme` em `src/index.css`         |
| Endpoint do formulário      | `src/components/contact-dialog.tsx` |

## Prints dos sites

Os prints ficam em `public/images/sites/`. Para tirar de novo:

```bash
pnpm dev                                   # precisa estar rodando para os sites conceito
CHROME_PATH=/caminho/do/chrome pnpm shots  # todos
CHROME_PATH=/caminho/do/chrome pnpm shots lins
```

## Sites conceito

Os sites conceito (negócios fictícios) moram em repositórios próprios. O build de cada um vai para `public/conceitos/<nome>/`, com o comando `pnpm build:portfolio` rodado dentro do repositório do site.

## Deploy

Vercel. O `vercel.json` manda toda rota para o `index.html`, menos as pastas `conceitos/`, `images/` e `assets/`, que são arquivos estáticos.

## Animações e acessibilidade

Toda animação passa por `gsap.matchMedia()` e só roda quando a pessoa não pediu menos movimento no sistema. Sem animação, o conteúdo aparece completo e o celular da página `/sites` vira uma tela que dá para rolar com o dedo.
