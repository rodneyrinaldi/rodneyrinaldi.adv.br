# Brainstorm: advogado.rodneyrinaldi.com.br

Elo de trabalho entre o autor e o Claude enquanto o projeto toma forma. Aqui ficam as diretivas, o que já foi
decidido, o que está pendente e o histórico da conversa. Quando o brainstorm fechar, o que estiver decidido
vira `docs/requisitos.md` e decisões numeradas em `docs/decisoes.md` (ver `sources/bootstrap-from-herdei.md`,
seção 10).

Legenda: **Decidido** (não se reabre sem o autor pedir) · **Rascunho** (em discussão) · **Pendente** (falta
resposta ou teste).

---

## 1. Diretivas do autor (07/12/2026)

- Página pessoal de advogado de Rodney Rinaldi, em **advogado.rodneyrinaldi.com.br**.
- Funcional e de bom gosto, no padrão do herdei.adv.br.
- **Site único e autossuficiente:** sem módulo externo (sem booster-post), sem previsão de postagens. Pode ter
  alguns artigos estratégicos, como no herdei, mas escritos e mantidos neste mesmo projeto.
- **Generalista sem parecer generalista:** não o "faz tudo e não sabe nada", e sim quem sabe fazer tudo,
  mostra que sabe e mostra como lida com as pessoas.
- **Centrado na pessoa:** a pessoa e o problema dela são o que importa, e devem parecer atendidos com
  competência.
- Áreas: cível como núcleo (sucessões, família, imobiliário, consumidor, contratos etc.); também penal,
  trabalho e previdenciário.
- Design em composições com camadas, imagens de alta qualidade com movimento, interação com elementos da
  página, vídeos curtos e técnicas atuais de apresentação profissional. Experiência memorável.
- Fugir do convencional, no limite do aceitável pelo Estatuto e pelo Código de Ética da OAB.
- Ponto de partida visual: temas escuros, sóbrios, minimalistas e persuasivos.

---

## 2. Decidido

| # | Data | Decisão | Por quê |
|---|---|---|---|
| B-01 | 07/12/2026 | Domínio: `advogado.rodneyrinaldi.com.br` | Página pessoal do advogado |
| B-02 | 07/12/2026 | Site autossuficiente: sem CMS externo, sem fluxo de postagens; artigos poucos e estratégicos, mantidos no próprio repositório | Simplicidade; o site é uma apresentação, não um blog |
| B-03 | 07/12/2026 | Posicionamento generalista competente, centrado na pessoa e no problema dela | Diferenciar do "faz tudo" genérico |
| B-04 | 07/12/2026 | Persuasão plena, mas equilibrada, no limite do aceitável pela OAB | Experiência que convence pela qualidade, não pelo apelo |
| B-05 | 07/12/2026 | Parceiros não aparecem. O autor responde por tudo; o site transmite confiança e acesso a recursos externos, sem nomeá-los | O cliente trata com uma pessoa só |
| B-06 | 07/12/2026 | Vídeos e imagens (realistas ou abstratos, geométricos, com ou sem o autor) só se decidem depois de ensaios e testes | Decidir vendo, como no herdei |
| B-07 | 07/12/2026 | Slogans e textos serão explorados mais adiante, sem pressa | Primeiro a estrutura, depois a palavra |

Os números B-xx são provisórios; na passagem para `docs/decisoes.md` viram D-001 em diante.

---

## 3. Seção 9.1: a que este site se presta (Rascunho v2)

- **O que é:** a página profissional de Rodney Rinaldi, advogado (OAB/SP 417.198). Uma experiência marcante
  que mostra quem sou, como entendo o problema de cada pessoa e como conduzo a solução, em todas as frentes
  em que atuo.
- **Para quem:** a pessoa com um problema jurídico, sobretudo cível (herança, família, imóvel, contrato,
  consumo), que chega por indicação, busca ou pelo herdei e quer decidir com calma se confia em mim antes de
  escrever. Celular primeiro; experiência completa também no computador.
- **Por quê:** sites de advocacia são iguais entre si e falam do advogado, não da pessoa. Este fala do
  problema dela e mostra competência em como ele é tratado. O herdei segue como porta do inventário.
- **Critério de tudo (proposta):** *"A pessoa que chega aqui sente que o problema dela foi entendido e que
  está diante de alguém capaz de resolvê-lo?"*
- **Slogan:** pendente (ver B-07). Ideias soltas até agora: "Eu explico. Você decide." · "Direito com
  clareza." · "Advocacia sem juridiquês."

---

## 4. Pendências

| # | Assunto | O que falta | Próximo passo |
|---|---|---|---|
| P-01 | Critério de tudo | Autor aprovar ou reescrever a proposta da seção 3 | Resposta do autor |
| P-02 | Slogan e textos | Exploração | Rodada própria, depois da estrutura |
| P-03 | Vídeos e imagens | Linguagem (realista, abstrata, geométrica), presença do autor | Ensaios e testes visuais |
| P-04 | Paleta escura | Derivar da paleta do herdei ou começar do zero | Amostras lado a lado |
| P-05 | Como mostrar penal, trabalho e previdenciário | Forma de apresentar sem parceiros e sem parecer área secundária mal resolvida | Discutir na 9.3 |
| P-06 | Mídia pesada e desempenho | Estratégia de carregamento em camadas (só carrega o que o aparelho e a rede aguentam; sem JS ou com movimento reduzido, página completa e bonita) | Validar nos ensaios |
| P-07 | Relação com o herdei e o blog | Links cruzados, porta de entrada por assunto | Seção 9.2 |

---

## 5. Pontos de atenção (ética da OAB)

- **Provimento 205/2021:** permite vídeo, imagem e conteúdo informativo; proíbe ostentação, menção a casos ou
  resultados, depoimentos, preço, promessa de resultado, captação e chamada insistente. A persuasão vem da
  clareza, da qualidade e do cuidado visível com a pessoa.
- **"Especialista":** continua proibido sem título correspondente.
- **Atuação com colegas (B-05):** o autor responde por tudo. Se em algum caso outro advogado atuar
  (substabelecimento), isso se resolve com o cliente no atendimento, com sua ciência; o site não precisa
  detalhar, mas também não deve afirmar que o autor executa pessoalmente cada ato.
- **Generalista (B-03):** mostrar amplitude sem listar áreas como vitrine; foco em problemas da pessoa, não em
  catálogo de serviços.

---

## 6. Próximas seções do brainstorm

Respostas já sugeridas pelas diretivas entre colchetes.

- **9.2 Relação com outros sites:** herdei, blog, rodneyrinaldi.com.br raiz. Quem é porta de quê?
- **9.3 Conteúdo:** como organizar as áreas (por área do Direito ou por problema da pessoa?); quais artigos
  estratégicos; textos institucionais. [Artigos no próprio repositório, poucos.]
- **9.4 Navegação:** a home conta uma história em rolagem? Painéis como no herdei? O que tem endereço próprio?
- **9.5 Identidade:** [tema escuro, sóbrio, minimalista]; marca, logo, tipografia, proibições de imagem.
- **9.6 Funcionalidades:** formulário (mesmo modelo do herdei?), ferramentas interativas, contagem de acessos.
- **9.7 Ética e privacidade:** dados coletados; política de privacidade.
- **9.8 Técnica e operação:** [mesmo stack?] vídeo e hospedagem de mídia; DNS do subdomínio; primeira versão.

---

## 7. Histórico

- **07/12/2026:** leitura do bootstrap do herdei; diretivas fundamentais do autor; decisões B-01 a B-07;
  rascunho v2 da 9.1; arquivo de brainstorm criado.
- **07/12/2026:** protótipo v1 em `prototipo/index.html` (também publicado como página privada para ver no
  celular: https://claude.ai/artifact/LAjovm3nfpQy3hUConJs3B). Propõe: home organizada por situação da
  pessoa (9 situações, cível primeiro), cena de abertura em camadas com movimento, método em 4 etapas, "uma
  pessoa responde por tudo" com recursos de apoio, quem sou, leituras e contato. Paleta escura derivada do
  herdei (P-04) e tipografia Manrope + Nunito Sans, ambas em teste. Aguardando a avaliação do autor.
- **07/12/2026:** avaliação da v1 pelo autor. Gostou: movimentos, animação, efeito do mouse. Pediu: sem saltos
  de tela (conteúdo em painéis, como no herdei); menu mais luminoso na posição inicial, com ícones; bio com os
  dados reais do herdei; contato e rodapé no modelo do herdei; "Como posso ajudar?" no lugar de "Conversar";
  sombras no cabeçalho e rodapé para separar do corpo.
- **07/12/2026:** protótipo v2 em `prototipo/v2.html` (https://claude.ai/artifact/R7tWktiJQNJZrkJL9xfCAd).
  Situações, leituras, quem sou, como posso ajudar e privacidade abrem em painéis com endereço (#), trilha,
  Voltar e Fechar no topo, Anterior/Próxima embaixo; fechar devolve ao mesmo ponto. Bio com formação real e
  apresentação em rascunho. A v1 fica guardada para comparação.
- **07/12/2026:** ajustes na v2 aprovados: cabeçalho na mesma área útil do corpo e do rodapé; cartões de
  apoio no mesmo padrão dos de situações (hover igual, ponteiro comum por não serem clicáveis).
- **07/12/2026:** protótipo v3 em `prototipo/v3.html` (https://claude.ai/artifact/VCeg97mozdY2zin1SJDB11):
  a v2 em tema claro, com a cena virando um amanhecer. Decisão entre tema escuro e claro em aberto (P-04).
- **07/12/2026:** protótipo v4 em `prototipo/v4.html`: junta v2 e v3 com escolha de tema (escuro ou claro) e
  de idioma (português, inglês, espanhol), lembrados no navegador. Primeira visita segue o tema e o idioma do
  aparelho. Traduções em rascunho; espanhol com tratamento "usted"; em inglês e espanhol o rodapé avisa que a
  atuação é segundo a lei brasileira. Pendente (P-08): o autor atende em inglês e espanhol? Se não, os idiomas
  servem só para leitura e o site deve dizer isso.
