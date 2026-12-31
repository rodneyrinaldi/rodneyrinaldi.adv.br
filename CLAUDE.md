# CLAUDE.md

Leia antes: `docs/decisoes.md` (D-001 a D-067) e `docs/requisitos.md`. Next.js 16: as APIs diferem do que você conhece; consulte `node_modules/next/dist/docs/` (middleware se chama `proxy.ts`, `PageProps`/`LayoutProps` são globais gerados por `next typegen`).

## Foco do site (D-041 a D-047)

Este site representa a marca do advogado. Objetivo: demonstrar autoridade jurídica; atrair clientes, parceiros e oportunidades na área do Direito; apresentar conteúdos, artigos, serviços e ferramentas para advogados, escritórios e departamentos jurídicos. Tudo dentro das regras de ética abaixo.

- Priorize temas jurídicos, regulatórios, processuais, empresariais, contratuais, LGPD e Direito Digital.
- Produtos (D-042): toda ferramenta, aplicativo, SaaS ou solução para advogados, escritórios, departamentos jurídicos, compliance, LGPD, contratos ou atividades jurídicas tem a sua landing page no B2B (D-044). Todo produto jurídico novo entra lá; sempre sugira isso. Nunca crie landing page para produto não jurídico.
- Exclusividade (D-043): cada produto tem uma só landing page oficial. Jurídica mora aqui; tecnológica mora no rodneyrinaldi.dev.br; o rodneyrinaldi.com.br só referencia. Aqui, produto tecnológico aparece no máximo como link para a landing dele no .dev.br, nunca com página própria.
- Não é portfólio de desenvolvimento: aspecto técnico só aparece quando agrega valor à solução jurídica.
- B2B (D-044): menu "B2B", painel `/b2b` de advogado para advogado, no modelo da assessoria, com serviços e ferramentas em cartões. Cada ferramenta tem página inteira própria e única em `/b2b/<produto>` (nunca painel), com miniatura própria, aberta pelo cartão e por link direto nas redes sociais. Rascunho abre pelo link mas fica fora do cartão, do sitemap e do Google.
- Questionários (D-055): só nas páginas de produto do B2B, abertos por `?form=<slug>`. Formulário novo é um arquivo `src/content/forms/<slug>.json` (modelo: `participacao-evento.json`, com os quatro tipos de campo); `npm test` confere o arquivo. Pergunta de pesquisa com valor fica só nesses formulários fechados, nunca no texto aberto da página.
- Serviços (D-064, D-065): no menu, "Serviços" abre Assessoria, Representação e B2B para advogados. Representação funciona como o B2B: painel `/representacao` com um cartão por serviço publicado e página inteira em `/representacao/<slug>` (`src/lib/services.ts`), falando com o próprio cliente.
- Primeira versão (D-045, D-046): só a página do stj-mcp. Os cartões dos outros itens, ferramentas e serviços, levam à página "Em breve" (`/b2b/em-breve`), que apresenta as novidades. Os serviços do B2B são produtos com landing própria no futuro: trabalhos pontuais, diferentes da assessoria mensal (D-032).

## Regras

- Código, identificadores e commits em inglês; textos para o visitante em português, inglês e espanhol (tuplas `[pt, en, es]` em `src/lib/texts.ts`, `src/lib/content.ts` e `src/lib/products.ts`). Espanhol com "usted".
- Sem emojis e sem travessões nos textos.
- Ética OAB: nome e OAB sempre visíveis; sem preço, promessa de resultado, depoimento, comparação ou "especialista". Parceiros nunca aparecem (D-004).
- Nenhum valor solto de cor, espaço ou sombra fora de `src/styles/tokens.css`. Cores de tema sempre com `light-dark()`.
- Todo endereço sai de `src/lib/routes.ts`; nunca escreva caminhos à mão.
- Nada de terceiros no navegador (CSP só do próprio domínio). Fontes e ícones empacotados.
- Segredos só em `.env.local` (ignorado); `.env.example` com valores fictícios.
- Commit e push só quando o autor pedir.
- Antes de entregar: `npm run typecheck`, `npm test`, `npm run build`.
