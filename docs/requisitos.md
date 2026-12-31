# Requisitos

O que o site faz e como. Toda mudança de comportamento atualiza este arquivo. O porquê de cada escolha está em
`docs/decisoes.md`; a referência visual aprovada é `prototipo/v4.html`.

## Propósito

Página profissional de Rodney Rinaldi, advogado (OAB/SP 417.198). Mostra quem ele é, como entende o problema
de cada pessoa e como conduz a solução, em todas as frentes em que atua: cível como núcleo (sucessões, família,
imobiliário, contratos, consumidor, planejamento) e também criminal, trabalhista e previdenciário.

**Para quem:** a pessoa com um problema jurídico que chega por indicação, busca ou pelo herdei e quer decidir
com calma se confia nele antes de escrever. Celular primeiro.

**Critério de tudo (proposta, P-01):** "A pessoa que chega aqui sente que o problema dela foi entendido e que
está diante de alguém capaz de resolvê-lo?"

**Foco (D-041):** a marca do advogado. Além da pessoa com um problema jurídico, o site fala com advogados,
escritórios e departamentos jurídicos (conteúdos, serviços e ferramentas) e com parceiros e oportunidades na
área do Direito. Temas prioritários: jurídicos, regulatórios, processuais, empresariais, contratuais, LGPD e
Direito Digital. Não é portfólio de desenvolvimento.

## B2B: de advogado para advogado (D-041 a D-047)

Amostra aprovada: `prototipo/b2b.html`. Produtos e textos em `src/lib/products.ts`.

- **Menu "B2B"** (mesmo rótulo nos três idiomas), entre Assessoria e Leituras; no celular, na linha do
  "Mais". Na home, só o menu por enquanto (link discreto a decidir).
- **Endereços:** `/b2b` (painel); `/b2b/em-breve`, `/en/b2b/coming-soon`, `/es/b2b/proximamente`; e
  `/b2b/<produto>` com o mesmo slug nos três idiomas.
- **Painel `/b2b`** no modelo da assessoria, com dois grupos de cartões, cada um com o selo "Disponível" ou
  "Em breve":
  - **Ferramentas:** stj-mcp (julgados do STJ para o Claude); enviar.app.br (coleta segura de documentos
    para escritórios); pesquisar.app.br (documentos jurídicos oficiais na íntegra); FeePilot
    (servicos.adv.br/feepilot, honorários pela tabela da OAB); TaskPilot (servicos.adv.br/taskpilot,
    notificações do PJe).
  - **Consultorias (D-046):** consultoria em IA; consultoria em Direito Digital. Trabalhos pontuais,
    diferentes da assessoria mensal (D-032), tratados como produtos: página própria no futuro.
- **Página de cada produto** em `/b2b/<produto>`: página inteira, própria e única (nunca painel), aberta pelo
  cartão e por link direto nas redes sociais. É a landing oficial do produto (D-043). Miniatura própria
  1200 x 630 (como as outras do site), título, descrição e canonical próprios.
- **Páginas inteiras do B2B** (Em breve e cada produto): a barra superior fica só com o autor, "Voltar ao
  B2B" e as preferências; rodapé do site (D-047). "Voltar ao B2B" só aparece quando a página foi aberta
  a partir do B2B na mesma aba e volta pelo histórico ao B2B como estava (painel com a página ao fundo), sem
  recarregar: os cartões do B2B levam ao produto por navegação interna. Aberta direto pelo endereço, como num
  post de rede social, a página não tem opção de voltar (D-050 a D-054).
- **Painel ou página inteira (D-051 a D-053):** qualquer painel abre inteiro só quando o endereço é digitado,
  aberto direto ou recarregado no navegador. Nenhum carregamento de página navega sozinho.
- **Situação por produto:** rascunho (abre pelo link, fora do cartão, do sitemap e do Google) ou publicada.
- **Primeira versão (D-045, D-046):** só a página do stj-mcp. Os cartões de enviar.app.br, pesquisar.app.br,
  FeePilot, TaskPilot, consultoria em IA e consultoria em Direito Digital levam à página "Em breve", que os
  lista; cada um ganha página própria quando for feita.
- **stj-mcp (fonte: README do projeto `stj-agent-mcp`):** produto instalável no computador do advogado
  (Windows 10/11) que dá ao Claude que ele já usa (Desktop ou Code) uma base local de julgados e ementas do
  STJ. A busca por significado usa um modelo local (bge-m3 num Ollama embutido, só para entender a
  pergunta); a base é criptografada e aberta só para leitura; o servidor não envia nada para a internet;
  todo resultado traz a citação pronta. A busca em si não tem limite nem custo por consulta; os julgados que
  o Claude lê entram na conversa como qualquer texto. Limites que aparecem: a versão gratuita traz um recorte
  reduzido, sem período fixo no texto (D-062); classificações automáticas não são oficiais; projeto independente, sem vínculo com
  o Superior Tribunal de Justiça.
- **Acesso ao stj-mcp (D-048):** versão gratuita, de download livre para validação, com pesquisas sem limite
  de uso e base recortada (recorte reduzido, sem período fixo; D-062), que explica a cobertura limitada; bases
  operacionais com a cobertura que o trabalho pede, negociadas diretamente com o advogado ou o escritório.
  Sem preço na página.
- **Seção "No seu Claude" do stj-mcp (D-061):** telas reais recortadas, com a parte importante erguida sobre
  a tela; citações e pontos principais também em texto, nos três idiomas. Componente `src/components/b2b/InClaude.tsx`,
  textos em `inClaude` e imagens em `screens`, no `src/lib/products.ts`.
- **Página do stj-mcp (D-047, D-049):** logos do produto na paleta do site (terracota e areia claro) sobre
  o petróleo profundo, nos dois temas: logo com texto abaixo na abertura e na miniatura, logo com texto ao lado no exemplo de conversa e
  no fechamento. Seções: abertura, para quem e exemplo real, como funciona, o que dá para pedir, segurança e
  procedência, versão gratuita e bases operacionais, limites, perguntas frequentes, fechamento com a nota de independência. Dados estruturados
  `SoftwareApplication`. A chamada principal leva ao Como posso ajudar até haver link de download.
- **Entra obrigatoriamente (D-042):** toda ferramenta, aplicativo, SaaS ou solução voltada para advogados,
  escritórios, departamentos jurídicos, compliance, LGPD, contratos ou atividades jurídicas. **Não entra:**
  produto não jurídico. **Uma só landing oficial por produto (D-043):** a jurídica mora aqui; a tecnológica,
  no rodneyrinaldi.dev.br; o rodneyrinaldi.com.br só referencia.
- Aspecto técnico só quando agrega valor à solução jurídica. Sem preço, promessa ou depoimento.
- **Questionários (D-055 a D-057):** dobra oculta ao fim das páginas de produto, antes do rodapé, em cartão de cores invertidas (o negativo da página), revelada só por `?form=<slug>` de um
  formulário ativo e permitido naquela página; em qualquer outro caso a página fica como se a dobra não
  existisse. Arquivos em `src/content/forms/<slug>.json`; campos de texto (curto ou longo, opcionalmente
  e-mail), número, opções (uma ou várias) e data, com obrigatoriedade e descrição. Envio: um PDF gerado no
  servidor, anexado ao e-mail de controle (`FORMS_TO`, assunto igual ao título) e devolvido idêntico para o
  download; reenvio pelo e-mail do visitante se o envio falhar. Sem links na dobra além desse.
  Formulário ativo: `stj-mcp-pioneers` (`/b2b/stj-mcp?form=stj-mcp-pioneers`).

## Serviços e Representação (D-064, D-065)

- **Menu:** "Serviços" abre uma lista com Assessoria, Representação e B2B para advogados; no celular, os três
  ficam na linha do "Mais", antes de Leituras e Quem sou.
- **Representação:** serviços para clientes com uma necessidade particular, cada um numa página que fala com
  esse cliente. Não é produto do B2B (de advogado para advogado) nem a assessoria mensal (D-032). Dados e
  textos em `src/lib/services.ts`; textos de origem em `docs/textos/`.
- **Endereços:** painel `/representacao`, `/en/representation`, `/es/representacion`, com um cartão por
  serviço publicado; cada serviço em `/representacao/<slug>`, página inteira, nunca painel. Sem serviço
  publicado, o painel mostra só a abertura e "Contar o meu caso".
- **Barra do topo:** igual à do B2B: nome e OAB, "Voltar a Representação" (também no fim da página) só quando
  a página foi aberta pelo painel nesta aba, idioma e tema. Aberta direto, sem "Voltar".
- **Busca:** x-default em inglês, porque o público vive fora do Brasil. Rascunho (`draft: true`): abre pelo
  link, com `noindex`, fora do painel, do sitemap e sem a linha no painel da situação.
- **Miniatura:** o painel e cada serviço têm imagem de compartilhamento própria (`/og/<idioma>/...`), com o
  globo da página no quadro petróleo; um teste confere que todo serviço publicado tem a sua.
- **Questionário:** um por idioma (`forms` do serviço), aberto por `?form=<slug>`; os botões "Começar pela
  primeira análise" levam ao do idioma da página, já rolado até a dobra (`#formulario`).
- **Herança no Brasil para famílias que vivem no exterior:** inventário de bens no Brasil com herdeiros fora
  do país. Os textos falam com o próprio herdeiro que vive fora, nunca com um parente no Brasil. Seções: é o
  seu caso; quem herda, com a ilustração "Quem herda na sua família?"; o que dá para fazer de longe; os seis
  passos; por que olhar agora; o que ajuda a começar; palavras que você vai ouvir; perguntas frequentes; o
  que a página não faz. Situação: "Alguém da família faleceu", que tem uma linha para a página. Publicada em 31/12/2026, com os
  pontos de `docs/textos/heranca-no-brasil.md` confirmados pelo autor. No herdei.adv.br: faixa na
  home, tema "Mora fora do Brasil e tem herança aqui" e nota no Guia, levando à página no mesmo idioma.

## Páginas e painéis

| Página | pt | en | es |
|---|---|---|---|
| Início | `/` | `/en` | `/es` |
| Situações | `/situacoes` | `/en/situations` | `/es/situaciones` |
| Uma situação | `/situacoes/<slug>` | `/en/situations/<slug>` | `/es/situaciones/<slug>` |
| Simulador de partilha (D-028) | `/simulador-de-partilha` | `/en/division-simulator` | `/es/simulador-de-particion` |
| Assessoria (D-032) | `/assessoria` | `/en/advisory` | `/es/asesoria` |
| Um perfil da assessoria | `/assessoria/<slug>` | `/en/advisory/<slug>` | `/es/asesoria/<slug>` |
| Leituras | `/leituras` | `/en/readings` | `/es/lecturas` |
| Uma leitura | `/leituras/<slug>` | `/en/readings/<slug>` | `/es/lecturas/<slug>` |
| Quem sou | `/quem-sou` | `/en/about` | `/es/quien-soy` |
| Como posso ajudar? | `/como-posso-ajudar` | `/en/how-can-i-help` | `/es/como-puedo-ayudar` |
| Privacidade | `/privacidade` | `/en/privacy` | `/es/privacidad` |
| Mensagem enviada / não enviada (sem JavaScript) | `/mensagem-enviada`, `/mensagem-nao-enviada` | `/en/message-sent`, `/en/message-not-sent` | `/es/mensaje-enviado`, `/es/mensaje-no-enviado` |

A tabela de endereços fica em `src/lib/routes.ts` (fonte única). `/pt/...` redireciona para o endereço sem
prefixo.

- **Página não encontrada (D-025):** no idioma do endereço, com sugestões das páginas mais parecidas com o
  endereço digitado e atalhos para as seções; responde 404 e não é indexada.

- **Painéis (D-007):** dentro do site, os links para essas páginas abrem um painel por cima da página, com
  trilha, Voltar e Fechar no topo e Anterior/Próxima embaixo (situações e leituras). Fechar e Esc devolvem ao
  mesmo ponto; o Voltar do navegador percorre os passos. Quem chega de fora vê a página completa, com o mesmo
  conteúdo.
- **Início:** abertura com cena em camadas (D-008); "O que está acontecendo com você?" com as 12 situações (D-026, D-027);
  "Como eu trabalho" em 4 etapas com trilho que avança com a rolagem; "Uma pessoa responde por tudo" com os
  recursos de apoio e a órbita; "Sou Rodney Rinaldi"; leituras; "Como posso ajudar?" com os canais.
- **Cabeçalho:** marca, menu com ícones (Situações, Leituras, Quem sou, Como posso ajudar?), botão de tema e
  menu de idioma. Mesma área útil do corpo (até 1240 px). No celular, ícone sobre rótulo curto, e tema e idioma
  num controle flutuante no canto inferior direito.
- **Rodapé:** marca e atuação, contato, links do site, aviso "Conteúdo informativo...", link para o herdei.

## Tema e idioma

- **Tema (D-009):** sem escolha salva, segue `prefers-color-scheme` e acompanha a mudança do sistema. O botão
  alterna e salva em `localStorage` (`rr-mode`). Sem JavaScript, o CSS segue o sistema. Sem piscar: o tema é
  aplicado por um script curto no `<head>` antes de desenhar.
- **Idioma (D-010):** definido pelo endereço. O menu leva à mesma página no outro idioma. Cada página declara
  `hreflang` para os três idiomas e `x-default` para o português.

## Contato (D-015)

- Canais: WhatsApp com mensagem pronta no idioma da página, e-mail, ligar. Endereço e forma de atendimento.
- Formulário: nome, e-mail, telefone ou WhatsApp, mensagem, concordância com a política; campo-armadilha, tempo
  mínimo de preenchimento e limite por endereço de rede. Envia **um** e-mail via Resend com "responder para" o
  e-mail da pessoa. Nada é guardado; nada do conteúdo vai para os logs. Funciona sem JavaScript.

## Ética, voz e privacidade

- Nome e OAB sempre visíveis. Proibido: preço, promessa de resultado, depoimento, captação, comparação,
  "especialista". Parceiros não aparecem (D-004).
- Voz: primeira pessoa, falando com "você" (espanhol: "usted"). Sem emojis e sem o caractere travessão.
- Sem rastreadores nem analytics de terceiros; fontes pelo próprio domínio; CSP restrita ao próprio domínio.
- **Contagem anônima de acessos (D-024):** cada página ou painel aberto e cada parte da home que chega ao meio
  da tela gera uma linha no Supabase (schema `advogadorodneyrinaldi`): endereço, data, celular ou computador, domínio de
  origem. Sem IP, cookie ou identificador; robôs e desenvolvimento não contam. O navegador só fala com
  `/api/acesso` do próprio site. Números em `/status` (português, fora do menu, do sitemap e do Google), com
  cada página somando os três idiomas.

## Desempenho e acessibilidade

- O texto nunca depende de animação; sem JavaScript tudo aparece; `prefers-reduced-motion` desliga o movimento.
- Leve em 4G: ilustração em SVG, JavaScript só onde há interação (cena, trilho, painéis, tema, idioma,
  formulário).
- Alvos de toque de 44 px, foco visível, painel com foco no título e de volta a quem abriu.

## Pendências

- P-01 critério de tudo; P-02 slogan e textos; P-03 mídia (vídeo, retrato); P-08 atendimento em inglês e
  espanhol (confirmado pelo autor para o serviço de herança no exterior, D-067); bio definitiva;
  revisão das traduções; miniaturas de compartilhamento com arte aprovada.
- B2B (D-044 a D-047): link de download e condições de acesso do stj-mcp; link discreto na home; landings
  antigas de FeePilot e TaskPilot (redirecionar para cá quando tiverem página); revisão das traduções do B2B.
- Envio do formulário de contato: código pronto, aguardando o Resend reconhecer o DNS do domínio remetente.
  Fica aceito quando o domínio estiver verificado e um envio de teste chegar. Até lá o formulário responde
  "não enviado" e indica WhatsApp e e-mail.
- Serviço de herança no exterior (D-064): entradas no herdei.adv.br (faixa, tema e nota), pela janela daquele
  projeto.
