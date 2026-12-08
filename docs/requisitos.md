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
  espanhol; bio definitiva;
  revisão das traduções; miniaturas de compartilhamento com arte aprovada.
- Envio do formulário de contato: código pronto, aguardando o Resend reconhecer o DNS do domínio remetente.
  Fica aceito quando o domínio estiver verificado e um envio de teste chegar. Até lá o formulário responde
  "não enviado" e indica WhatsApp e e-mail.
