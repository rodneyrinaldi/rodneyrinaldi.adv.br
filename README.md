# rodneyrinaldi.adv.br

Página pessoal de advogado de Rodney Rinaldi. Next.js 16 (App Router) + TypeScript, CSS Modules e tokens, três idiomas (pt, en, es), dois temas.

Decisões em `docs/decisoes.md`, requisitos em `docs/requisitos.md`, conversa de criação em `docs/brainstorm.md`. Referência visual: `prototipo/v4.html`.

## Rotinas

| O quê | Comando |
|---|---|
| Instalar | `npm install` |
| Desenvolver | `npm run dev` (http://localhost:3000; parar com Ctrl+C) |
| Checar tipos | `npm run typecheck` |
| Testes | `npm test` |
| Build de produção | `npm run build` |
| Rodar o build | `npm start` (parar com Ctrl+C) |

## Variáveis de ambiente

Copie `.env.example` para `.env.local` com os valores reais (cópia guardada fora do repositório). Sem `RESEND_API_KEY` e `CONTACT_FROM` o formulário responde "não enviado" e os outros canais seguem funcionando.

| Variável | Para quê |
|---|---|
| `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` | E-mail do formulário de contato (Resend) |
| `FORMS_TO` | E-mail de controle dos questionários das páginas de produto (D-055); vazio: vai para `CONTACT_TO` |
| `SUPABASE_URL` | Endereço do projeto no Supabase (contagem anônima de acessos, D-024) |
| `SUPABASE_SECRET_KEY` | Chave secreta do Supabase, só no servidor |
| `SUPABASE_SCHEMA` | Schema do projeto no banco: `advogadorodneyrinaldi` |

Sem as variáveis do Supabase o site não conta nada e `/status` avisa que a contagem está desligada.

## Contagem de acessos e /status (D-024)

Mesmo modelo do herdei. O navegador avisa `/api/acesso` do próprio site a cada página ou painel aberto e a cada
parte da home que chega ao meio da tela; o servidor grava no Supabase. Nada de IP, cookie ou identificador; robôs
e o modo de desenvolvimento não contam. Os números ficam em `/status` (só em português, fora do menu, do sitemap
e do Google).

Para ligar: rodar `supabase/migracoes/001_acessos.sql` no SQL Editor do Supabase, acrescentar `advogadorodneyrinaldi` em
Settings > API > Exposed schemas e cadastrar as três variáveis na Vercel.

## Páginas de produto (B2B) e questionários

Cada produto do B2B com página própria (D-044) abre pelo endereço sem parâmetro. Com `?form=<slug>` de um
questionário ativo e permitido naquela página, a mesma página mostra a dobra do questionário no fim, antes do
rodapé (D-055 a D-057). Um questionário desligado (`"active": false`) ou de outra página não aparece: a página
fica como se o link não tivesse parâmetro. `npm test` confere que esta lista acompanha os produtos e os
questionários.

| Produto | Página (sem formulário) | Com formulário |
|---|---|---|
| stj-mcp | [pt](https://rodneyrinaldi.adv.br/b2b/stj-mcp) · [en](https://rodneyrinaldi.adv.br/en/b2b/stj-mcp) · [es](https://rodneyrinaldi.adv.br/es/b2b/stj-mcp) | [stj-mcp-pioneers](https://rodneyrinaldi.adv.br/b2b/stj-mcp?form=stj-mcp-pioneers) (pt, ativo) |

Questionários desligados, guardados como modelo:

| Questionário | Página permitida | Link, quando for ligado |
|---|---|---|
| `participacao-evento` | stj-mcp | https://rodneyrinaldi.adv.br/b2b/stj-mcp?form=participacao-evento |

Em desenvolvimento, troque `https://rodneyrinaldi.adv.br` por `http://localhost:3000`.

### Representação: páginas de serviço (D-064, D-065)

No menu, "Serviços" abre Assessoria, Representação e B2B para advogados. O painel Representação
(`/representacao`, `/en/representation`, `/es/representacion`) mostra um cartão por serviço publicado, e cada
cartão abre a página do serviço, como no B2B. Um rascunho (`draft: true` em `src/lib/services.ts`) abre pelo
link, mas fica fora do painel, do sitemap, do Google e do painel da situação. O questionário de primeira análise
tem um arquivo por idioma; os botões da página já levam ao do idioma dela.

| Serviço | Página (sem formulário) | Com formulário | Situação |
|---|---|---|---|
| Herança no Brasil, família no exterior | [pt](https://rodneyrinaldi.adv.br/representacao/heranca-no-brasil) · [en](https://rodneyrinaldi.adv.br/en/representation/inheritance-in-brazil) · [es](https://rodneyrinaldi.adv.br/es/representacion/herencia-en-brasil) | [pt](https://rodneyrinaldi.adv.br/representacao/heranca-no-brasil?form=heranca-no-brasil) · [en](https://rodneyrinaldi.adv.br/en/representation/inheritance-in-brazil?form=inheritance-in-brazil) · [es](https://rodneyrinaldi.adv.br/es/representacion/herencia-en-brasil?form=herencia-en-brasil) (ativos) | publicada |

Páginas próprias de instalação, fora deste site, para onde a página do produto leva (D-063). Os endereços
ficam em `install` do produto, em `src/lib/products.ts`; são só em português.

| Produto | Download e instalação | Guia de instalação |
|---|---|---|
| stj-mcp | https://rodneyrinaldi.github.io/stj-mcp-install | https://rodneyrinaldi.github.io/stj-mcp-install/guia.html |

## Onde fica cada coisa

- `src/lib/texts.ts`: todos os textos da interface, em `[pt, en, es]`.
- `src/lib/content.ts`: as 9 situações e as leituras.
- `src/content/forms/`: os questionários das páginas de produto e de serviço (D-055, D-064), um JSON por formulário, abertos por `?form=<slug>`.
- `src/lib/products.ts`: o B2B (ferramentas e consultorias para advogados) e o texto da página de cada produto.
- `src/lib/services.ts`: os serviços para clientes e o texto da página de cada um (D-064); textos de origem em `docs/textos/`.
- `public/brand/stj-mcp/`: logos do stj-mcp recortados de `docs/ficha-tecnica-logo-stj-mcp.jpeg` e recoloridos na paleta do site (D-049).
- `src/lib/routes.ts`: todos os endereços nos três idiomas (fonte única de links, sitemap e hreflang).
- `src/styles/tokens.css`: cores dos dois temas, tipos, espaços, sombras.
- `src/components/panel`: painéis com endereço próprio (modelo do herdei).
- `src/proxy.ts`: português sem prefixo.
- `src/lib/analytics.ts`, `src/app/api/acesso`, `src/app/[lang]/status`: contagem de acessos e `/status`.
- `supabase/migracoes/`: SQL do banco da contagem (rodar no SQL Editor do Supabase).
