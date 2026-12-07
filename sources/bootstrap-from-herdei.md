# Bootstrap a partir do herdei.adv.br

Documento de partida para um projeto novo, independente, que deriva do site **herdei.adv.br**. Reúne os
conceitos, as regras, as técnicas e as lições do projeto de origem, para que o desenvolvimento aqui comece
por um brainstorm do que muda, e não do zero.

Escrito em 07/12/2026, com o herdei.adv.br no ar (Next.js na Vercel, 20 artigos, 28 decisões registradas).
Repositório de origem: `rodneyrinaldi/herdei.adv.br` (privado). Nada aqui contém segredos: só nomes de
variáveis e caminhos de exemplo.

---

## 0. Como usar este arquivo

1. Leia as seções 1 a 3 para lembrar o que o herdei é e como foi construído.
2. Comece o trabalho pela **seção 9 (brainstorm)**, respondendo primeiro "a que este projeto se presta".
3. Com o brainstorm fechado, use a **seção 8** para separar o que se reaproveita do que muda, e a **seção 10**
   como roteiro de bootstrap.
4. Registre cada escolha nova como decisão numerada (D-001, D-002...) no projeto novo, desde o primeiro dia.

---

## 1. O que é o herdei.adv.br

- **Propósito:** explicar inventário e herança, em linguagem simples, para quem acabou de perder alguém da
  família. Slogan: "Meu familiar faleceu. E agora? Eu explico."
- **Autor:** Rodney Rinaldi, advogado, OAB/SP 417.198. Site informativo, não comercial no tom.
- **Público:** herdeiro leigo, de classe média, que nunca contratou advogado, em luto e cansado. Acessa
  sobretudo pelo celular.
- **Critério de tudo:** "Isso ajuda uma pessoa comum que acabou de perder um familiar e precisa resolver um
  inventário?". Toda decisão de conteúdo, visual e técnica passou por essa pergunta.
- **O que o site oferece:**
  - **Home como jornada:** rolagem contínua contando o inventário em cinco partes (E agora? · Primeiros
    passos · O inventário · A partilha · Resolvido), com uma linha do caminho desde o topo e um ponto
    vermelho que acompanha a leitura.
  - **Guia de dúvidas:** perguntas por parte, com resposta curta e link para o artigo completo; busca.
  - **Artigos:** um artigo, uma pergunta do herdeiro; página própria, limpa para leitura.
  - **Além do inventário:** temas vizinhos (divórcio, testamento, planejamento sucessório).
  - **Simulador de partilha provável:** estimativa da divisão sem testamento, calculada no navegador.
  - **Quem sou** e **Como posso ajudar** (WhatsApp, e-mail, formulário que só envia e-mail).
  - **/status:** estatísticas anônimas de uso, fora do menu.

---

## 2. Princípios e regras que governaram o projeto

### 2.1 Conteúdo e CMS
- **O site não é CMS.** Sem painel, login, banco de conteúdo ou IA. Só lê arquivos e mostra.
- O conteúdo (artigos) é escrito e aprovado numa ferramenta separada do autor, o **booster-post**, que
  exporta um **pacote** para a pasta `conteudo/artigos/` do site. O site nunca edita esse pacote.
- Um **contrato versionado** (`.specs/contrato-artigos-site.md`) define o formato do pacote. Se código e
  contrato discordam, vale o contrato. Campo novo sobe a versão; o site aceita as versões que conhece.
- O build **falha** se o pacote não bater com o esquema: nada chega ao público pela metade.
- Textos institucionais (bio, temas, textos da home, simulador) ficam no próprio repositório, em
  `src/lib/*.ts`, revisados pelo autor.

### 2.2 Ética da advocacia (Código de Ética e Provimento 205/2021)
- Nome e OAB sempre visíveis.
- Proibido: preço, honorários, promessa de resultado, depoimento, captação, comparação com outros
  profissionais e a palavra "especialista" (o autor não tem título de especialista em sucessões).
- Tom informativo; chamadas para contato discretas e nunca insistentes.
- Simulador apresentado como estimativa ("partilha provável"), nunca como promessa.

### 2.3 Voz
- Primeira pessoa, falando com "você". Acolhedor, didático, sereno, leve.
- Frases curtas; termo técnico sempre explicado na primeira vez ("extrajudicial, que é no cartório").
- Nunca alarmista, vendedor ou com juridiquês.
- **Sem emojis. Sem o caractere travessão.** Usar vírgula, ponto ou dois-pontos.

### 2.4 Privacidade e segurança
- Sem rastreadores, pixels ou analytics de terceiros. Fontes e ícones servidos pelo próprio domínio.
- Política de conteúdo (CSP) restrita ao próprio domínio (`default-src 'self'`, `frame-ancestors 'none'` etc.).
- Formulário só envia e-mail ao escritório; nada guardado; nada do conteúdo em logs.
- Simulador roda no navegador; nada do que a pessoa digita sai do aparelho.
- Contagem de acessos anônima: sem IP, sem cookie, sem identificador; gravada só pelo servidor.
- Política de privacidade em linguagem simples (LGPD), atualizada a cada mudança de coleta.

### 2.5 Identidade visual
- **Cores:** petróleo `#1F5C6B`, sálvia `#8FA98F`, terracota `#D4956A`, areia `#E9D8C4`, fundos
  `#FFFFFF`/`#F7F8F8`, cinza `#EEF1F1`, texto `#1C2A30`/`#4E5D63`, artes em degradê `#0E2C35`→`#1E5361`
  com `#C88A55`.
- **Vermelho `#FF2A2A`** só em detalhe com função (o ponto do caminho). Nunca em texto, alerta ou marca.
- **Fonte:** Nunito Sans (400, 600, 700, 800), servida localmente. **Ícones:** Lucide.
- **Formas:** canto 12px nos elementos pequenos (botões, campos, menu, chips) e 18px nos grandes (cartões,
  painéis, imagens). Círculo só para o que é ponto (marcador, selo, número, foto). Nada de pílula.
- **Cartões clicáveis** levam um motivo geométrico no canto direito, sempre no mesmo lugar, variando motivo
  e cor, sem repetir entre vizinhos.
- **Imagens:** ilustração abstrata em camadas; proibido martelo, balança, tribunal, livros jurídicos,
  pessoas identificáveis e documentos reais.
- **Marca Herdei:** círculo petróleo com "h" branco + "herdei.adv.br" em `#1C2A30`, peso 600 (cor e peso
  do texto do menu). Texto convertido em contornos. Logo compacto no cabeçalho, completo com "inventário e
  herança" para outros usos.

### 2.6 Navegação (modelo aprovado)
- A home conta a jornada em **rolagem contínua**. Nada prende o scroll.
- Guia, Além do inventário, Simulador, Quem sou e Como posso ajudar abrem como **painéis translúcidos por
  cima da página**, com trilha, Voltar e Fechar juntos no topo e Anterior/Próxima embaixo. Fechar devolve
  ao mesmo ponto.
- Cada painel tem **endereço próprio**, que abre como página completa para quem chega de fora (SEO,
  compartilhamento).
- Só o artigo é página separada, com o mesmo topo e rodapé e "Voltar para onde eu estava".
- Menu enxuto, com ícone em cada item; no celular, ícone sobre rótulo curto. "Quem sou" fica fora do menu.

### 2.7 Código e CSS
- Next.js (App Router) + TypeScript. **Sem Tailwind** nem outro framework de CSS.
- **CSS Modules** ao lado de cada componente (`Componente.tsx` + `Componente.module.css`).
- **Um único arquivo de tokens** (`src/styles/tokens.css`) com todas as cores, cantos, sombras,
  espaçamentos, fontes, durações e camadas. Valor solto fora dos tokens não entra.
- Classes em inglês, descritivas; comentário curto no topo de cada arquivo de estilo dizendo o que ele cuida.
- Código, identificadores e commits em inglês; textos do visitante em português.

### 2.8 Movimento e desempenho
- O texto nunca depende de animação. Sem JavaScript, tudo aparece inteiro; `prefers-reduced-motion` desliga
  o movimento.
- Movimento só na home; artigo limpo para leitura.
- Leve em 4G e celular simples: sem vídeo, sem WebGL, imagens otimizadas, JavaScript mínimo.

---

## 3. Arquitetura e técnicas

### 3.1 Stack e versões (dezembro de 2026)
- Next.js 16.4 (App Router, Turbopack), React 19.3, TypeScript 5.9, Node 20 ou mais novo (testado no 24).
- Dependências: `ajv` (validação do esquema), `yaml`, `mdast-util-from-markdown` + `micromark-extension-directive`
  + `mdast-util-directive` (Markdown com blocos `:::`), `sharp` e `image-size` (imagens), `lucide-react`,
  `server-only`.
- Dev: `tsx` (scripts e testes com `node:test`), `@fontsource/nunito-sans` (fonte para as miniaturas).
- Hospedagem: Vercel, publicação automática a cada push no `main`.

### 3.2 Estrutura de pastas

```text
.
├── src/
│   ├── app/                 rotas: home, [id] (artigo), painéis como página, api/contato, api/acesso,
│   │                        status, privacidade, sitemap.ts, robots.ts, opengraph-image por rota
│   ├── components/          layout (cabeçalho, rodapé, dados estruturados, contador), home (movimento,
│   │                        cenas), panel (provider, moldura, views, cartões, simulador, formulário),
│   │                        article (corpo, progresso de leitura, voltar)
│   ├── lib/                 site.ts (autor, contato, menu, URLs), journey.ts (as partes), guide.ts,
│   │                        institutional.ts (textos), simulator.ts, contact.ts, titles.ts, og.tsx,
│   │                        analytics.ts, site-paths.ts, content/ (leitura e validação do pacote)
│   ├── styles/tokens.css    todos os valores visuais
│   └── proxy.ts             artigos retirados respondem 410
├── conteudo/artigos/        pacote do CMS (só o CMS escreve)
├── scripts/                 validate-content.ts, sync-content-images.ts, check-config.ts
├── tests/                   node:test + fixtures/ (cópia fixa de um pacote de exemplo)
├── supabase/migracoes/      SQL do banco da contagem de acessos
├── .specs/                  contrato com o CMS e specs por área
├── docs/                    requisitos.md, decisoes.md, publicacao.md, integracoes.md, marca/, historico/
├── prototipo/               protótipo HTML aprovado (referência visual e de navegação)
└── .claude/skills/          skills do projeto
```

### 3.3 Pacote de conteúdo e contrato
- Pacote: `indice.json` (lista na ordem da jornada, pilares, retirados), `esquema.json` (JSON Schema dos
  metadados) e, por artigo, `artigo.md` (YAML + Markdown restrito) com `capa` obrigatória e imagens de
  seção opcionais.
- Markdown restrito: só `##` (seções, iguais em ordem a `secoes`), `###`, parágrafos, listas, negrito,
  itálico e três blocos `:::passos`, `:::alerta`, `:::destaque`. Sem HTML, link ou imagem no texto.
- Validação em `src/lib/content/package.ts`: versão do contrato, esquema (Ajv 2020), id igual à pasta,
  assunto existente, campos do índice iguais aos do artigo, `##` ↔ `secoes`, proporção, tamanho e texto
  alternativo das imagens. Cada problema diz onde corrigir (CMS ou site).
- Contrato v2 (aceito junto com v1): `temas` no índice e `destaque` no artigo.
- `npm run validate:content` lista os problemas em português; o build quebra se houver qualquer um.
- `scripts/sync-content-images.ts` gera as versões otimizadas das imagens em `public/artigos/` (fora do git)
  antes do `dev` e do `build`.

### 3.4 Painéis com endereço real
- Links para painéis são interceptados no clique e viram `history.pushState` (integrado ao roteador do
  Next), com a profundidade do painel no estado. Fechar e Esc voltam essa profundidade; o Voltar do
  navegador percorre os passos.
- Uma única função (`resolveView`) transforma endereço em conteúdo, usada tanto pelo painel sobreposto quanto
  pela página completa (quem chega de fora). Na página completa o título é `h1`; no painel, `h2`.
- "Voltar para onde eu estava" usa uma marcação de navegação interna (`in-app-history.ts`), porque
  `document.referrer` não muda em navegação no cliente.

### 3.5 Home com movimento ligado à rolagem
- `JourneyMotion.tsx` calcula uma variável CSS `--p` (0 a 1) por cena. A abertura usa a própria rolagem;
  cada parte usa a posição do **próprio desenho** na tela (começa quando ele entra embaixo e termina um pouco
  acima do meio), com suavização (smoothstep).
- Os desenhos são SVG em `scenes.ts`; o CSS (`journey-scenes.css`) traduz `--p` em deslocamento, escala,
  rotação e opacidade, multiplicados por um token de amplitude (`--scene-amp`).
- Linha do caminho em SVG gerada no cliente, com marcos e ponto que acompanha a leitura.
- Sem JavaScript ou com movimento reduzido, `--p` vale 1 e tudo aparece no estado final.
- Seta de rolagem: três chevrons em cascata, no pé da primeira tela, que somem ao rolar.

### 3.6 Simulador
- Regras simplificadas do Código Civil para sucessão sem testamento (regime de bens, filhos comuns ou não,
  pais vivos), em `src/lib/simulator.ts`, com testes. Tudo no navegador.

### 3.7 Formulário de contato
- Uma rota de servidor valida e envia **um** e-mail via Resend, com "responder para" o e-mail da pessoa.
- Anti-spam sem terceiros: campo-armadilha, tempo mínimo de preenchimento, limite por endereço de rede.
- Funciona sem JavaScript (envio normal e página de confirmação).
- Em falha, registra só o código e o tipo do erro do serviço, nunca o conteúdo.

### 3.8 SEO e compartilhamento
- Título por página perto de 60 caracteres ("<página> · Herdei · Rodney Rinaldi"); versão curta na aba do
  celular; descrição própria; canonical absoluto; `og:site_name` em todas as páginas.
- Dados estruturados JSON-LD: `WebSite`, `Person` (com OAB, assuntos e `sameAs`), `LegalService`, e no artigo
  `Article` + `BreadcrumbList`.
- `sitemap.xml` e `robots.txt` gerados pelo código (`sitemap.ts`, `robots.ts`), não como arquivos.
- Miniaturas 1200 × 630 geradas no build (`next/og`) e **convertidas para JPEG** (o WhatsApp ignora imagens
  acima de uns 300 KB); a da home é uma arte fixa aprovada.
- Artigo retirado responde **410** com página amigável (`proxy.ts`).
- Domínio principal sem www; www redireciona com 308. Sitemap enviado ao Search Console e ao Bing.

### 3.9 Contagem de acessos e /status
- O navegador avisa `/api/acesso` do próprio site (`sendBeacon`) a cada página ou painel aberto, cada dúvida
  aberta no guia e cada parte da home que aparece na tela (`IntersectionObserver`).
- O servidor descarta robôs e endereços desconhecidos, conta só em build de produção e grava no **Supabase**
  pela API REST com a chave secreta, num **schema próprio do projeto** (`herdei`), exposto na Data API.
- Tabela `acessos` + visões `resumo`, `por_dia`, `origens`; RLS ligada e permissões só para `service_role`.
- `/status` lê as visões e mostra totais, gráfico por dia, até onde a home é lida, mais e menos acessados,
  dúvidas mais abertas e origens. Fora do menu, do sitemap e do Google (`noindex`), sem chave.

### 3.10 Outros detalhes técnicos
- Indicador flutuante do Next desligado (`devIndicators: false`), conferido por `scripts/check-config.ts`
  antes de todo build.
- Ícones da aba gerados a partir do SVG da marca (`favicon.ico` com 16, 32 e 48 px, `icon.svg`,
  `apple-icon.png` 180 px).
- Testes com `node:test` via `tsx`; os testes do pacote usam uma **cópia fixa** em `tests/fixtures/`, nunca o
  pacote real.

---

## 4. Processo de trabalho

- **Fontes de verdade, nesta ordem:** contrato com o CMS → `docs/requisitos.md` → `docs/decisoes.md` →
  `.specs/*.md` → `prototipo/`.
- **Decisões numeradas** (D-001...) com data, o quê e o porquê, nas palavras do autor. Decisão registrada não
  se reabre sem o autor pedir. Toda mudança de comportamento atualiza `requisitos.md`.
- **O autor decide vendo:** mudança visual ou de navegação relevante passa por amostra (captura no computador
  e no celular) antes de virar código.
- **Skills do projeto** (em `.claude/skills/`, onde o Claude Code as carrega): `registrar-decisao`,
  `checar-pagina` (checklist de entrega), `revisar-texto` (voz e ética), `validar-pacote`.
- **Protótipo primeiro:** o visual e a navegação foram aprovados num protótipo HTML estático antes do código.
- **Textos do autor** entram sem mudar palavras; resumos ou ajustes só quando pedidos.
- **Commits** em inglês, pequenos e por assunto; commit e push só quando o autor pede.
- **Convenções gerais do autor:** e-mail de commit noreply do GitHub; todo `.env` com cópia em
  `D:\Sincronizado\tecnologia\envs\<projeto>\`, conferida após cada mudança; repositório tratado como
  possivelmente público (dado real só em arquivo ignorado); README sempre com as rotinas de iniciar,
  executar, parar e buildar; histórico de integrações em `docs/integracoes.md`.
- **Respostas curtas, dev para dev**, sem excesso de engenharia.

---

## 5. Decisões do herdei (para consulta)

| # | Decisão |
|---|---|
| D-001 | O site só mostra; o CMS (booster-post) escreve. Ajustada pela D-028 (banco só para contagem) |
| D-002 | O contrato é a lei entre site e CMS |
| D-003 | A home conta a jornada do herdeiro em rolagem contínua |
| D-004 | Nada prende o scroll; movimento opcional |
| D-005 | Navegação por painéis por cima da página |
| D-006 | Painéis também têm endereço próprio |
| D-007 | Um artigo, uma pergunta; só a capa é obrigatória |
| D-008 | Dúvidas principais: as primeiras da ordem, depois o campo `destaque` |
| D-009 | "Além do inventário" separado das dúvidas |
| D-010 | Simulador de partilha no navegador |
| D-011 | Formulário que só envia e-mail |
| D-012 | Contato direto e visível |
| D-013 | Identidade de formas: cantos suaves, sem pílulas |
| D-014 | Controles do painel unificados |
| D-015 | "Quem sou" fora do menu superior |
| D-016 | Logo no tom do menu |
| D-017 | Stack: Next.js + TypeScript na Vercel, CSS próprio, sem Tailwind |
| D-018 | CSS organizado: Modules por componente e um arquivo de tokens |
| D-019 | Painéis com endereço real via `pushState`, sem trocar de página |
| D-020 | Envio do formulário por e-mail transacional (Resend) |
| D-021 | Miniaturas geradas no build com a Nunito Sans |
| D-022 | Título da aba longo no computador, curto no celular |
| D-023 | Marca nos títulos, perto de 60 caracteres |
| D-024 | Marca: círculo petróleo com "h" e o domínio em Nunito Sans |
| D-025 | Miniatura da home é uma arte fixa |
| D-026 | Contrato v2: temas e destaque |
| D-027 | Link discreto para o artigo do blog sobre o projeto |
| D-028 | Contagem anônima de acessos (Supabase) e página /status |

---

## 6. Integrações usadas

| Serviço | Para quê | Onde se configura |
|---|---|---|
| GitHub | Repositório privado, ramo `main` | GitHub |
| Vercel | Build e hospedagem; publica a cada push | Projeto na Vercel + variáveis de ambiente |
| Registro.br (DNS) | Domínio `.adv.br`: `A @` e `CNAME www` para a Vercel; TXT do Search Console | Painel do Registro.br |
| Resend | E-mail do formulário (domínio verificado com DKIM e SPF) | Conta do autor no Resend |
| Supabase | Contagem de acessos, schema próprio do projeto | Projeto do autor no Supabase |
| Google Search Console e Bing | Indexação e sitemap | Contas do autor |
| booster-post (CMS local) | Escreve e exporta os artigos | Projeto do booster-post |

Variáveis de ambiente (nomes): `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`, `SUPABASE_URL`,
`SUPABASE_SECRET_KEY`, `SUPABASE_SCHEMA`.

---

## 7. Lições aprendidas e armadilhas

- **Resend:** o remetente precisa ser de um domínio verificado; o destino pode ser qualquer um. Erro comum:
  verificar um domínio e usar remetente de outro.
- **Domínio:** escolher um endereço principal (com ou sem www) e fazer o outro redirecionar com 308. Canonical,
  sitemap e redirecionamento precisam apontar para o mesmo.
- **Search Console:** usar propriedade do tipo Domínio (TXT no DNS). "Não foi possível buscar" logo após
  enviar o sitemap costuma ser só a fila de leitura.
- **Miniaturas:** WhatsApp ignora imagens grandes; manter JPEG e abaixo de 300 KB. O LinkedIn guarda a
  prévia: forçar com o Post Inspector.
- **Favicon:** navegadores guardam o ícone antigo; testar em janela anônima.
- **Supabase:** schema novo precisa ser criado por SQL e acrescentado em *Exposed schemas* da Data API; a
  chave do servidor não cria tabelas pela API.
- **Next.js:** `useSearchParams` no layout precisa de `Suspense` para não tornar as páginas dinâmicas;
  `history.pushState` integra com o roteador e atualiza `usePathname`.
- **Movimento:** progresso medido pela seção inteira termina cedo demais em seções longas; medir pelo próprio
  elemento animado.
- **Testes:** nunca testar contra o pacote real do CMS; usar cópia fixa.
- **Ambiente Windows:** quebras de linha CRLF atrapalham substituições por script; servidores temporários
  iniciados via `npx` podem deixar o processo do Node vivo; o Edge sem janela não emula larguras de celular
  (usar o protocolo de depuração com emulação).
- **sharp:** a ampliação (`extend`) é aplicada depois do redimensionamento; separar em duas etapas.
- **Textos longos na home:** ficam pesados no celular; o autor pediu resumo de cerca de 40%.

---

## 8. O que reaproveitar e o que muda

**Reaproveitável quase sem mudança**
- Stack, estrutura de pastas, tokens e organização do CSS.
- Processo: decisões numeradas, requisitos, specs, skills, protótipo antes do código, capturas para aprovação.
- Mecânica de painéis com endereço real e página completa para quem chega de fora.
- Leitura e validação de pacote de conteúdo com contrato versionado (se houver CMS externo).
- Formulário de contato com Resend e anti-spam sem terceiros.
- SEO: títulos, canonical, JSON-LD, sitemap e robots por código, miniaturas em JPEG, 410 para retirados.
- Contagem anônima de acessos com schema próprio no Supabase e página /status.
- Checagem de configuração antes do build, ícones a partir do SVG da marca.

**Depende do propósito do novo projeto (decidir no brainstorm)**
- Propósito, público, critério de tudo e slogan.
- Jornada da home (existe? quantas partes? qual história?).
- Painéis: quais existem e o que cada um mostra.
- Conteúdo: de onde vem (booster-post, outro pacote, textos no repositório) e com qual contrato.
- Identidade visual: manter a paleta e a marca do herdei, derivar ou criar outra.
- Simulador ou ferramenta própria, se houver.
- Ética: as regras da OAB continuam valendo se o site for do advogado.
- Domínio, e-mail remetente, schema do banco e variáveis de ambiente.

---

## 9. Brainstorm inicial (começar por aqui)

### 9.1 A nova descrição: a que este projeto se presta
Escrever em três a cinco linhas, antes de qualquer outra coisa:
- **O que é:** que site é este e o que ele faz pela pessoa que chega.
- **Para quem:** quem é o visitante principal, em que momento da vida ele chega, por qual aparelho.
- **Por quê:** que problema resolve que hoje não está resolvido (inclusive em relação ao herdei.adv.br e ao
  site de advocacia).
- **Critério de tudo:** uma pergunta, no estilo do herdei, que vai servir de filtro para todas as decisões.
- **Slogan:** uma frase curta, se fizer sentido.

### 9.2 Relação com o herdei.adv.br e com os outros sites do autor
- O novo site substitui, complementa ou aponta para o herdei.adv.br?
- Qual a relação com o site de advocacia atual e com o blog?
- Haverá links cruzados? Qual site é a "porta de entrada" para cada assunto?

### 9.3 Conteúdo
- Quais assuntos entram e quais ficam de fora (como "Além do inventário" ficou separado no herdei)?
- O conteúdo continua vindo do booster-post? Precisa de um contrato novo ou de uma versão do atual?
- Quais textos institucionais são necessários (bio, áreas, como funciona o atendimento)?

### 9.4 Navegação e estrutura
- A home conta uma história em rolagem (como a jornada) ou é mais direta?
- Quais painéis ou páginas existem? Quais ficam no menu?
- O que precisa de endereço próprio para busca e compartilhamento?

### 9.5 Identidade
- Mesma paleta e mesma marca, variação ou identidade nova?
- O logo segue o padrão "círculo + domínio"? Qual letra ou símbolo?
- Que tipo de ilustração e o que fica proibido nas imagens?

### 9.6 Funcionalidades
- Formulário de contato: mesmo modelo (só e-mail, nada guardado)?
- Ferramentas próprias (simulador, calculadora, checklist)?
- Contagem de acessos: mesmo modelo, com schema próprio no Supabase?

### 9.7 Ética e privacidade
- As regras da OAB se aplicam (site do advogado)? Algo novo a observar?
- Que dados serão coletados? A política de privacidade muda em quê?

### 9.8 Técnica e operação
- Domínio e DNS; remetente de e-mail verificado; schema do banco com o nome do projeto.
- Mesmo stack? Alguma razão para mudar?
- O que entra na primeira versão e o que fica para depois?

---

## 10. Roteiro de bootstrap sugerido

1. Fechar o brainstorm (seção 9) e escrever `docs/requisitos.md` com a nova descrição e o escopo.
2. Registrar as primeiras decisões (D-001 em diante), começando por propósito, stack e o que se herda do herdei.
3. Criar `CLAUDE.md` do projeto novo com: critério de tudo, fontes de verdade, regras que não se negociam
   (adaptadas da seção 2), comandos e estrutura.
4. Criar `.specs/` (contrato de conteúdo, se houver; rotas e SEO; formulário) e as skills do projeto.
5. Fazer o protótipo HTML da home e dos painéis principais e aprová-lo com capturas no computador e no celular.
6. Criar o projeto Next.js com a mesma organização (tokens, CSS Modules, `src/lib/site.ts` como fonte única de
   dados do autor e do menu).
7. Trazer do herdei, adaptando: painéis, leitura de conteúdo, formulário, SEO, contagem de acessos e /status,
   checagem de configuração.
8. Configurar `.env.local` (com cópia em `D:\Sincronizado\tecnologia\envs\<projeto>\`), `.env.example` com
   valores fictícios, Vercel, DNS, Resend e o schema próprio no Supabase.
9. README com as rotinas de iniciar, executar, parar e buildar; `docs/integracoes.md` desde o início.
10. Antes de publicar: checklist de entrega (fidelidade ao protótipo, acessibilidade, sem JavaScript,
    movimento reduzido, desempenho, privacidade, ética), build sem erro, Search Console e prévias de link.
