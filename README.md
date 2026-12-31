# Lucas Fabri | Portfólio

O meu portfólio, no ar em [lucasfabri.com.br](https://www.lucasfabri.com.br).

Ele tem três páginas, em português e em inglês:

- **Início:** quem eu sou, o VetInfo, os sites que eu fiz, outros projetos, ferramentas, formação e a minha trajetória desenhada como um `git log --graph`.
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

| O que                                   | Onde                                |
| --------------------------------------- | ----------------------------------- |
| Links, contatos, ferramentas e formação | `src/data/profile.ts`               |
| Sites e outros projetos                 | `src/data/projects.ts`              |
| Trajetória (git log)                    | `src/data/timeline.ts`              |
| Conteúdo do case do VetInfo             | `src/data/vetinfo.ts`               |
| Título e descrição de cada página (SEO) | `src/data/seo.ts`                   |
| Cores, fontes e tamanhos                | `@theme` em `src/index.css`         |
| Endpoint do formulário                  | `src/components/contact-dialog.tsx` |

## Português e inglês

O botão PT/EN fica no header. A escolha fica salva no navegador.

- O português é o padrão, inclusive para o Google.
- O link com `?lang=en` abre o site em inglês. É o link para mandar a recrutador de fora.
- Nos arquivos de `src/data/`, cada texto tem as duas línguas: `{ pt: '...', en: '...' }`.
- Nos componentes, os textos soltos usam `t('português', 'English')`, do `src/i18n/locale.tsx`.

## Currículo

O botão "Currículo" abre uma janela com a prévia e os botões de baixar e abrir o PDF.

- PDF: `public/curriculo/lucas-fabri-curriculo.pdf`
- Prévia: `public/images/curriculo-preview.webp`

Esta cópia não tem o meu telefone nem o nome dos clientes da Dopster. Ao trocar o currículo, gere os dois arquivos de novo a partir do HTML do currículo, com as mesmas mudanças.

## Prints dos sites

Os prints ficam em `public/images/sites/`. Para tirar de novo:

```bash
pnpm dev                                   # precisa estar rodando para os sites conceito
CHROME_PATH=/caminho/do/chrome pnpm shots  # todos
CHROME_PATH=/caminho/do/chrome pnpm shots lins
```

## Sites conceito

Os sites conceito são negócios fictícios. Cada um mora no seu próprio repositório:

- [conceito-padaria](https://github.com/Cunhaww-dev/conceito-padaria): Padaria Sabiá
- [conceito-contabil](https://github.com/Cunhaww-dev/conceito-contabil): Duas Vias Contabilidade

O build de cada um vai para `public/conceitos/<nome>/` com o comando `pnpm build:portfolio`, rodado dentro do repositório do site. Os dois repositórios precisam estar clonados lado a lado com este, na mesma pasta.

## SEO

O app roda no navegador, então sem ajuda toda rota entregaria o mesmo HTML, com o título da home. Para o Google e as prévias de link (WhatsApp, LinkedIn) lerem o texto certo sem rodar JavaScript, o plugin `seoPages` do `vite.config.ts` grava no build um HTML por página (`index.html`, `vetinfo.html` e `sites.html`), com título, descrição, link canônico e Open Graph em português. Os textos ficam em `src/data/seo.ts`, e as rotas usam o mesmo arquivo para trocar o título ao mudar de idioma.

- O `index.html` tem os dados estruturados (`WebSite` e `Person`), que dão o nome "Lucas Fabri" ao site nos resultados do Google. A página `/sites` ganha também um `Service`.
- Favicons: `favicon.ico` (16, 32 e 48 px), `favicon.svg`, `favicon-96x96.png` e os ícones do `site.webmanifest`. O Google pede um ícone com lado múltiplo de 48 px.
- Os sites conceito podem ser rastreados, mas saem do índice pelo cabeçalho `X-Robots-Tag: noindex` (no `vercel.json`).

## Deploy

Vercel. O `vercel.json` entrega `/vetinfo` e `/sites` pelos seus HTMLs e manda o resto das rotas para o `index.html`, menos as pastas `conceitos/`, `images/` e `assets/`, que são arquivos estáticos. Os links antigos `/about` e `/contact` redirecionam para a home.

## Animações e acessibilidade

Toda animação passa por `gsap.matchMedia()` e só roda quando a pessoa não pediu menos movimento no sistema. Sem animação, o conteúdo aparece completo e o celular da página `/sites` vira uma tela que dá para rolar com o dedo.
