# advogado.rodneyrinaldi.com.br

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

## Onde fica cada coisa

- `src/lib/texts.ts`: todos os textos da interface, em `[pt, en, es]`.
- `src/lib/content.ts`: as 9 situações e as leituras.
- `src/lib/routes.ts`: todos os endereços nos três idiomas (fonte única de links, sitemap e hreflang).
- `src/styles/tokens.css`: cores dos dois temas, tipos, espaços, sombras.
- `src/components/panel`: painéis com endereço próprio (modelo do herdei).
- `src/proxy.ts`: português sem prefixo.
