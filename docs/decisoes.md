# Decisões

Cada decisão tem número, data, o quê e o porquê. Decisão registrada não se reabre sem o autor pedir.
Toda decisão que muda comportamento também atualiza `docs/requisitos.md`. O histórico da conversa que levou a
elas está em `docs/brainstorm.md`.

| # | Data | Decisão | Por quê |
|---|---|---|---|
| D-001 | 07/12/2026 | Página pessoal de advogado de Rodney Rinaldi em `advogado.rodneyrinaldi.com.br`: generalista que sabe fazer, centrada na pessoa e no problema dela | Diferenciar do "faz tudo" genérico; o herdei segue como porta do inventário |
| D-002 | 07/12/2026 | Site autossuficiente: sem CMS externo e sem fluxo de postagens. Poucos textos estratégicos, escritos e mantidos no próprio repositório | O site é uma apresentação, não um blog |
| D-003 | 07/12/2026 | Persuasão plena e equilibrada, no limite do aceitável pela OAB (Provimento 205/2021): convence pela clareza e pela qualidade, nunca pelo apelo | Fugir do convencional sem infringir a ética |
| D-004 | 07/12/2026 | Parceiros não aparecem. O autor responde por tudo; o site mostra que há recursos externos à disposição, sem nomeá-los | O cliente trata com uma pessoa só |
| D-005 | 07/12/2026 | Vídeos, retrato e imagens finais só depois de ensaios e testes; até lá, espaços reservados e ilustração em SVG | Decidir vendo |
| D-006 | 07/12/2026 | A home organiza as áreas pelas situações que a pessoa vive (9 situações, cível primeiro), não por ramo do Direito | Coloca a pessoa no centro e deixa o generalismo natural |
| D-007 | 07/12/2026 | Situações, leituras, quem sou, como posso ajudar e privacidade abrem em painéis por cima da página, com trilha, Voltar e Fechar no topo e Anterior/Próxima embaixo. Cada painel tem endereço próprio, que abre como página completa para quem chega de fora | Sem saltos de tela; mesmo modelo aprovado no herdei |
| D-008 | 07/12/2026 | Abertura com cena em camadas que se move com o mouse e a rolagem e um ponto que percorre o caminho. A luz que segue o mouse clareia no tema escuro e escurece no claro | Aprovado no protótipo; experiência memorável |
| D-009 | 07/12/2026 | Dois temas, escuro e claro. O padrão segue o sistema do visitante; a escolha feita no botão fica lembrada no navegador | Pedido do autor; respeita o aparelho de cada um |
| D-010 | 07/12/2026 | Três idiomas: português (`/`), inglês (`/en`) e espanhol (`/es`), cada página com endereço próprio em cada idioma. A troca de idioma leva à mesma página no outro idioma. Espanhol com "usted". Em inglês e espanhol, aviso de que a atuação é segundo a lei brasileira | Busca e compartilhamento por idioma; clareza para o estrangeiro |
| D-011 | 07/12/2026 | Bio, contato e rodapé seguem os dados e o modelo do herdei; o contato se chama "Como posso ajudar?" | Consistência entre os sites do autor |
| D-012 | 07/12/2026 | Stack: Next.js (App Router) + TypeScript na Vercel, CSS próprio com CSS Modules e um arquivo de tokens; sem Tailwind | Os dois temas são trocas de variáveis CSS, o que o CSS próprio faz melhor e mais simples; mesma organização do herdei, com reuso direto de código e manutenção conhecida |
| D-013 | 07/12/2026 | Tipografia Manrope (títulos) + Nunito Sans (texto), servidas pelo próprio domínio | Aprovada no protótipo; privacidade e desempenho |
| D-014 | 07/12/2026 | O protótipo v4 (`prototipo/v4.html`) é a referência visual e de navegação aprovada | Aprovação do autor |
| D-015 | 07/12/2026 | Formulário de contato só envia e-mail (Resend), nada é guardado; anti-spam sem terceiros | Mesmo modelo do herdei |
| D-016 | 07/12/2026 | Cada cor de tema é um só token com `light-dark(claro, escuro)`. Sem escolha salva, o `color-scheme` do sistema decide; o botão fixa `data-mode` no `<html>` e um script no `<head>` aplica a escolha salva antes de desenhar a página | Uma definição por cor, sem flash do tema errado, funciona sem JavaScript |
| D-017 | 07/12/2026 | Português sem prefixo é servido internamente de `app/[lang]` pelo `src/proxy.ts` (rewrite); `/pt/...` redireciona (308) para o endereço sem prefixo. Todas as páginas são estáticas | Endereços limpos em português com um único conjunto de páginas |
| D-018 | 07/12/2026 | Marca do autor: o selo "rr" (`docs/logo.png`) no cabeçalho e nos ícones (favicon de `docs/logo.ico`); o logo com texto, "rodney rinaldi / ADVOGADO", no rodapé e como assinatura no fim da bio. O logo com texto é recriado em texto na fonte do site e na cor do tema, no mesmo arranjo do SVG original | O SVG original usa fontes do Windows (Segoe UI, Calisto MT) e texto preto: mudaria de fonte fora do Windows e sumiria no tema escuro |
| D-019 | 07/12/2026 | Foto do autor (`docs/perfil.png`) no quadro "Sou Rodney Rinaldi" da home (retrato 4:5), no avatar redondo da bio e nos dados estruturados. Recortes otimizados em `public/brand`. Vídeo curto segue em aberto (D-005) | O autor escolheu aparecer com a própria foto |
| D-020 | 07/12/2026 | Figuras geométricas em todos os cards, clicáveis ou só informativos, inclusive os canais de contato. São quase transparentes (2,5% a 6% de opacidade). Paradas em repouso; enquanto o mouse está sobre o card, cada forma se desloca, gira e muda de tamanho no seu próprio ritmo, de forma bem visível: duas ou três formas variadas (orgânica, círculo, quadrado arredondado, triângulo, anel) sobrepostas em parte. Cada card tem a sua composição, gerada a partir do id do card, e ela não muda entre visitas | Pedido do autor: dar uma leve significância sem pesar |
| D-021 | 07/12/2026 | No rodapé, a OAB fica na coluna de contato, depois de cidade e estado | Pedido do autor |
