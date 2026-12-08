# CLAUDE.md

Leia antes: `docs/decisoes.md` (D-001 a D-025) e `docs/requisitos.md`. Next.js 16: as APIs diferem do que você conhece; consulte `node_modules/next/dist/docs/` (middleware se chama `proxy.ts`, `PageProps`/`LayoutProps` são globais gerados por `next typegen`).

## Regras

- Código, identificadores e commits em inglês; textos para o visitante em português, inglês e espanhol (tuplas `[pt, en, es]` em `src/lib/texts.ts` e `src/lib/content.ts`). Espanhol com "usted".
- Sem emojis e sem travessões nos textos.
- Ética OAB: nome e OAB sempre visíveis; sem preço, promessa de resultado, depoimento, comparação ou "especialista". Parceiros nunca aparecem (D-004).
- Nenhum valor solto de cor, espaço ou sombra fora de `src/styles/tokens.css`. Cores de tema sempre com `light-dark()`.
- Todo endereço sai de `src/lib/routes.ts`; nunca escreva caminhos à mão.
- Nada de terceiros no navegador (CSP só do próprio domínio). Fontes e ícones empacotados.
- Segredos só em `.env.local` (ignorado); `.env.example` com valores fictícios.
- Commit e push só quando o autor pedir.
- Antes de entregar: `npm run typecheck`, `npm test`, `npm run build`.
