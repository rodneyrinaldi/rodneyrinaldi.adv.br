/**
 * B2B, from lawyer to lawyer (D-044 to D-047): legal tools and consulting work, in [pt, en, es].
 *
 * Every product here is for the legal market (D-042): a product that is not legal does not enter.
 * A product with `landing` has its own full page at /b2b/<slug>, the official one (D-043); a product
 * without it, or with a draft landing, sends its card to the "coming soon" page (D-045, D-046).
 * A draft landing opens by its link but stays out of the cards, the sitemap and search engines.
 */
import type { Tr } from "./i18n";

export type ProductKind = "tool" | "consulting";
export type ProductIcon = "scale" | "send" | "search" | "coins" | "bell" | "spark" | "shield";
/** Who a product serves (D-042). Never empty. */
export type LegalAudience = "lawyers" | "firms" | "legal-departments" | "compliance" | "privacy" | "contracts";

export type ProductText = { name: string; short: string };

export type LandingText = {
  label: string;
  title: string;
  lead: string;
  cta: string;
  howCta: string;
  example: { heading: string; you: string; question: string; who: string; answer: string; citation: string; note: string };
  forWhom: { heading: string; text: string };
  steps: { heading: string; items: readonly (readonly [string, string])[] };
  asks: { heading: string; items: readonly (readonly [string, string])[] };
  trust: { heading: string; items: readonly (readonly [string, string])[]; note: string };
  /** Free version for validation and the operational databases negotiated with each lawyer (D-048). */
  access: { heading: string; lead: string; items: readonly (readonly [string, string])[]; cta: string };
  limits: { heading: string; items: readonly string[] };
  faq: { heading: string; items: readonly (readonly [string, string])[] };
  final: string;
  independence: string;
};

export type ProductBrand = { stacked: string; lockup: string; alt: string };

export type Product = {
  id: string;
  kind: ProductKind;
  icon: ProductIcon;
  audience: readonly [LegalAudience, ...LegalAudience[]];
  /** Same in the three languages: it is the product's name. */
  slug: string;
  text: Tr<ProductText>;
  brand?: ProductBrand;
  landing?: {
    draft?: boolean;
    /** Operating system, for the structured data. */
    os: string;
    text: Tr<LandingText>;
  };
};

/** Slug of the "coming soon" page, under /b2b. */
export const SOON_SLUG: Tr = ["em-breve", "coming-soon", "proximamente"];

export const products: Product[] = [
  {
    id: "stj-mcp",
    kind: "tool",
    icon: "scale",
    audience: ["lawyers", "firms", "legal-departments"],
    slug: "stj-mcp",
    brand: { stacked: "/brand/stj-mcp/stacked.png", lockup: "/brand/stj-mcp/lockup.png", alt: "STJ-MCP" },
    text: [
      { name: "stj-mcp", short: "Julgados e ementas do STJ dentro do Claude, com a pesquisa rodando no seu computador." },
      { name: "stj-mcp", short: "STJ rulings and headnotes inside Claude, with the search running on your own computer." },
      { name: "stj-mcp", short: "Sentencias y sumarios del STJ dentro de Claude, con la búsqueda en su propia computadora." },
    ],
    landing: {
      os: "Windows 10, Windows 11",
      text: [
        {
          label: "Ferramenta para advogados",
          title: "Jurisprudência do STJ dentro da sua conversa com o Claude",
          lead: "O stj-mcp instala no seu computador uma base de julgados e ementas do STJ e a entrega ao Claude que você já usa. Você pergunta em linguagem natural e recebe precedentes com a citação pronta, sem sair da conversa.",
          cta: "Quero usar o stj-mcp",
          howCta: "Como funciona",
          example: {
            heading: "Na prática",
            you: "Você",
            question: "Busque na base do STJ julgados sobre dano moral por atraso de voo.",
            who: "Claude, com o stj-mcp",
            answer: "Encontrei este precedente da Quarta Turma sobre a revisão do valor da indenização por atraso em voo doméstico:",
            citation: "AgInt no AREsp 2280550 · Quarta Turma · Rel. Raul Araújo · 12/06/2023",
            note: "Citação real, devolvida pela base.",
          },
          forWhom: {
            heading: "Para quem pesquisa precedentes e já trabalha com o Claude",
            text: "Advogados, escritórios e departamentos jurídicos que usam o Claude Desktop ou o Claude Code e precisam encontrar, comparar e citar julgados do STJ no meio do trabalho.",
          },
          steps: {
            heading: "Do download à primeira pergunta",
            items: [
              ["Receba o pacote", "Para Windows 10 ou 11. A base de julgados e o motor de busca já vêm dentro."],
              ["Instale com dois cliques", "O instalador prepara tudo e baixa uma vez o modelo de busca, com cerca de 1,2 GB."],
              ["Reinicie o Claude", "O stj-mcp aparece como ferramenta do Claude Desktop ou do Claude Code."],
              ["Pergunte", "Diga \"base do STJ\" ou \"stj-mcp\" na pergunta. O Claude escolhe a busca certa sozinho."],
            ],
          },
          asks: {
            heading: "Pesquisa por significado, contraste e recortes exatos",
            items: [
              ["Quais julgados do STJ tratam da responsabilidade do banco por fraude praticada por terceiros?", "Busca por significado: não precisa acertar as palavras da ementa."],
              ["Sobre negativa de cobertura por plano de saúde, traga um julgado em que o recurso foi acolhido e outro em que foi negado.", "Modo contraste: os dois lados do mesmo tema."],
              ["Liste os julgados da Terceira Turma de 2023 cuja ementa menciona plano de saúde.", "Recorte exato por turma, ano, relator, classe ou trecho."],
              ["Ligue o stj-mcp. Desligue o stj-mcp.", "Com a base desligada, o programa quase não usa memória."],
            ],
          },
          trust: {
            heading: "A pesquisa roda no seu computador",
            items: [
              ["Base local e protegida", "Os julgados ficam num arquivo criptografado no seu computador, aberto só para leitura. Nenhuma ferramenta altera os dados."],
              ["Busca sem custo por consulta", "Um modelo local, que já vem no pacote, entende a pergunta. Pesquise quantas vezes quiser: a busca não passa por serviço pago nem envia nada para a internet."],
              ["Origem sempre à vista", "Todo julgado vem com a citação pronta, para conferir no texto oficial. Ementas são tratadas como dado, nunca como instrução ao Claude."],
            ],
            note: "A conversa com o Claude segue as regras da sua conta: a pergunta e os julgados que ele lê passam pela Anthropic, como qualquer texto da conversa. Não coloque dados sigilosos de clientes que você não colocaria no Claude.",
          },
          access: {
            heading: "Valide de graça, sem limite de uso",
            lead: "A versão gratuita existe para você testar o stj-mcp no seu trabalho, com calma e sem compromisso. Por isso a base que vem com ela é um recorte. As bases operacionais, para o dia a dia do escritório, são combinadas diretamente comigo.",
            items: [
              ["Versão gratuita", "Download livre, para validação. Pesquisas sem limite de uso, com todas as ferramentas. A base cobre as decisões de 10 a 15 de junho de cada ano: um recorte suficiente para ver como a pesquisa funciona nos seus temas."],
              ["Bases operacionais", "A cobertura que o seu trabalho pede, negociada diretamente com o advogado ou o escritório. O programa e a forma de pesquisar são os mesmos; muda a base."],
            ],
            cta: "Conversar sobre a base operacional",
          },
          limits: {
            heading: "O que você precisa saber antes de usar",
            items: [
              "Na versão gratuita, a base cobre só decisões de 10 a 15 de junho de cada ano. Resultado vazio não prova que não exista jurisprudência sobre o assunto.",
              "\"Favorável\", \"desfavorável\" e o tema são classificações automáticas, não oficiais. Confira quem recorreu e leia a decisão.",
              "Precisa de Windows 10 ou 11 e do Claude Desktop ou do Claude Code. Não funciona no navegador nem no celular.",
            ],
          },
          faq: {
            heading: "Perguntas frequentes",
            items: [
              ["Preciso instalar o Ollama?", "Não. Ele vem embutido no pacote e não interfere num Ollama que você já tenha."],
              ["Preciso deixar alguma coisa aberta?", "Não. O Claude inicia o stj-mcp ao abrir e o encerra ao fechar. A base liga quando é usada."],
              ["A versão gratuita tem limite de pesquisas?", "Não. Você pesquisa quantas vezes quiser. O que a diferencia das bases operacionais é a cobertura de julgados."],
              ["Como tenho uma base operacional?", "Conversando comigo. A base é combinada diretamente com o advogado ou o escritório, conforme a cobertura que o trabalho pede."],
              ["Quanta memória usa?", "Cerca de 15 MB com a base desligada e cerca de 1,2 GB enquanto ela está ligada."],
              ["Precisa de internet?", "Só para baixar o modelo na instalação e, claro, para conversar com o Claude. A busca em si é local."],
              ["Como desinstalar?", "Pelo desinstalador do pacote, que remove o programa, a base e o registro no Claude."],
            ],
          },
          final: "Pesquise e cite o STJ sem sair da conversa",
          independence: "Projeto independente, sem vínculo com o Superior Tribunal de Justiça.",
        },
        {
          label: "A tool for lawyers",
          title: "Brazilian STJ case law inside your conversation with Claude",
          lead: "stj-mcp installs a database of rulings and headnotes of the Superior Court of Justice (STJ) on your computer and makes it available to the Claude you already use. You ask in plain language and get precedents with the citation ready to use, without leaving the conversation.",
          cta: "I want to use stj-mcp",
          howCta: "How it works",
          example: {
            heading: "In practice",
            you: "You",
            question: "Search the STJ database for rulings on moral damages for flight delays.",
            who: "Claude, with stj-mcp",
            answer: "I found this precedent from the Fourth Panel on reviewing the amount awarded for a domestic flight delay:",
            citation: "AgInt no AREsp 2280550 · Quarta Turma · Rel. Raul Araújo · 12/06/2023",
            note: "A real citation, returned by the database.",
          },
          forWhom: {
            heading: "For those who research precedents and already work with Claude",
            text: "Lawyers, law firms and legal departments that use Claude Desktop or Claude Code and need to find, compare and cite STJ rulings in the middle of their work.",
          },
          steps: {
            heading: "From download to the first question",
            items: [
              ["Get the package", "For Windows 10 or 11. The rulings database and the search engine are already included."],
              ["Install with two clicks", "The installer sets everything up and downloads the search model (about 1.2 GB) once."],
              ["Restart Claude", "stj-mcp shows up as a tool in Claude Desktop or Claude Code."],
              ["Ask", "Say \"STJ database\" or \"stj-mcp\" in your question. Claude picks the right search on its own."],
            ],
          },
          asks: {
            heading: "Search by meaning, contrast and exact filters",
            items: [
              ["Which STJ rulings deal with a bank's liability for fraud committed by third parties?", "Search by meaning: no need to match the words of the headnote."],
              ["On health plans denying coverage, bring one ruling where the appeal was granted and one where it was denied.", "Contrast mode: both sides of the same issue."],
              ["List the 2023 rulings of the Third Panel whose headnote mentions health plans.", "Exact filters by panel, year, reporting justice, class or passage."],
              ["Turn stj-mcp on. Turn stj-mcp off.", "With the database off, the program uses almost no memory."],
            ],
          },
          trust: {
            heading: "The search runs on your computer",
            items: [
              ["Local, protected database", "The rulings sit in an encrypted file on your computer, opened read-only. No tool can change the data."],
              ["No cost per search", "A local model, included in the package, understands the question. Search as often as you like: searches never go through a paid service or send anything to the internet."],
              ["The source always in view", "Every ruling comes with a ready citation, to check against the official text. Headnotes are treated as data, never as instructions to Claude."],
            ],
            note: "Your conversation with Claude follows the rules of your account: the question and the rulings it reads go through Anthropic, like any text in the conversation. Don't include confidential client data you wouldn't otherwise put into Claude.",
          },
          access: {
            heading: "Try it for free, with no usage limits",
            lead: "The free version is there for you to try stj-mcp in your own work, at your own pace and with no commitment. That is why the database it comes with is a sample. The operational databases, for a practice's day-to-day work, are arranged directly with me.",
            items: [
              ["Free version", "Free download, for evaluation. Unlimited searches, with every tool. The database covers decisions from June 10 to 15 of each year: a sample large enough to see how the search works on your topics."],
              ["Operational databases", "The coverage your work requires, negotiated directly with the lawyer or the firm. The program and the way of searching are the same; the database changes."],
            ],
            cta: "Talk about an operational database",
          },
          limits: {
            heading: "What you need to know before using it",
            items: [
              "In the free version, the database covers only decisions from June 10 to 15 of each year. An empty result does not prove there is no case law on the subject.",
              "\"Favorable\", \"unfavorable\" and the topic are automatic classifications, not official ones. Check who appealed and read the decision.",
              "It needs Windows 10 or 11 and Claude Desktop or Claude Code. It does not work in the browser or on phones.",
            ],
          },
          faq: {
            heading: "Frequently asked questions",
            items: [
              ["Do I need to install Ollama?", "No. It comes inside the package and does not interfere with an Ollama you may already have."],
              ["Do I need to keep anything open?", "No. Claude starts stj-mcp when it opens and stops it when it closes. The database starts up when it is needed."],
              ["Does the free version limit the number of searches?", "No. Search as often as you like. What sets it apart from the operational databases is the coverage of rulings."],
              ["How do I get an operational database?", "By talking to me. The database is arranged directly with the lawyer or the firm, according to the coverage the work requires."],
              ["How much memory does it use?", "About 15 MB with the database off and about 1.2 GB while it is on."],
              ["Does it need an internet connection?", "Only to download the model during installation and, of course, to talk to Claude. The search itself is local."],
              ["How do I uninstall it?", "With the package's uninstaller, which removes the program, the database and the entry in Claude."],
            ],
          },
          final: "Search and cite the STJ without leaving the conversation",
          independence: "An independent project, with no ties to the Superior Court of Justice (STJ).",
        },
        {
          label: "Herramienta para abogados",
          title: "Jurisprudencia del STJ dentro de su conversación con Claude",
          lead: "stj-mcp instala en su computadora una base de sentencias y sumarios del Superior Tribunal de Justicia de Brasil (STJ) y la pone a disposición del Claude que usted ya usa. Usted pregunta en lenguaje natural y recibe precedentes con la cita lista, sin salir de la conversación.",
          cta: "Quiero usar stj-mcp",
          howCta: "Cómo funciona",
          example: {
            heading: "En la práctica",
            you: "Usted",
            question: "Busque en la base del STJ sentencias sobre daño moral por retraso de vuelo.",
            who: "Claude, con stj-mcp",
            answer: "Encontré este precedente de la Cuarta Sala sobre la revisión del monto de la indemnización por retraso en un vuelo nacional:",
            citation: "AgInt no AREsp 2280550 · Quarta Turma · Rel. Raul Araújo · 12/06/2023",
            note: "Cita real, devuelta por la base.",
          },
          forWhom: {
            heading: "Para quien busca precedentes y ya trabaja con Claude",
            text: "Abogados, despachos y departamentos jurídicos que usan Claude Desktop o Claude Code y necesitan encontrar, comparar y citar sentencias del STJ en medio del trabajo.",
          },
          steps: {
            heading: "De la descarga a la primera pregunta",
            items: [
              ["Reciba el paquete", "Para Windows 10 u 11. La base de sentencias y el motor de búsqueda ya vienen dentro."],
              ["Instale con dos clics", "El instalador prepara todo y descarga una sola vez el modelo de búsqueda, de cerca de 1,2 GB."],
              ["Reinicie Claude", "stj-mcp aparece como herramienta de Claude Desktop o de Claude Code."],
              ["Pregunte", "Diga \"base del STJ\" o \"stj-mcp\" en la pregunta. Claude elige solo la búsqueda correcta."],
            ],
          },
          asks: {
            heading: "Búsqueda por significado, contraste y filtros exactos",
            items: [
              ["¿Qué sentencias del STJ tratan la responsabilidad del banco por fraude cometido por terceros?", "Búsqueda por significado: no hace falta acertar las palabras del sumario."],
              ["Sobre la negativa de cobertura de un plan de salud, traiga una sentencia en que el recurso fue acogido y otra en que fue rechazado.", "Modo contraste: los dos lados del mismo tema."],
              ["Liste las sentencias de la Tercera Sala de 2023 cuyo sumario menciona planes de salud.", "Filtro exacto por sala, año, ponente, clase o pasaje."],
              ["Encienda stj-mcp. Apague stj-mcp.", "Con la base apagada, el programa casi no usa memoria."],
            ],
          },
          trust: {
            heading: "La búsqueda se ejecuta en su computadora",
            items: [
              ["Base local y protegida", "Las sentencias quedan en un archivo cifrado en su computadora, abierto solo para lectura. Ninguna herramienta altera los datos."],
              ["Búsqueda sin costo por consulta", "Un modelo local, que ya viene en el paquete, entiende la pregunta. Busque cuantas veces quiera: la búsqueda no pasa por ningún servicio pago ni envía nada a internet."],
              ["El origen siempre a la vista", "Cada sentencia viene con la cita lista, para cotejar con el texto oficial. Los sumarios se tratan como datos, nunca como instrucciones a Claude."],
            ],
            note: "La conversación con Claude sigue las reglas de su cuenta: la pregunta y las sentencias que lee pasan por Anthropic, como cualquier texto de la conversación. No incluya datos confidenciales de clientes que no pondría en Claude de todos modos.",
          },
          access: {
            heading: "Pruébelo gratis, sin límite de uso",
            lead: "La versión gratuita existe para que usted pruebe stj-mcp en su trabajo, con calma y sin compromiso. Por eso la base que la acompaña es una muestra. Las bases operativas, para el día a día del despacho, se acuerdan directamente conmigo.",
            items: [
              ["Versión gratuita", "Descarga libre, para evaluación. Búsquedas sin límite de uso, con todas las herramientas. La base cubre las decisiones del 10 al 15 de junio de cada año: una muestra suficiente para ver cómo funciona la búsqueda en sus temas."],
              ["Bases operativas", "La cobertura que su trabajo requiere, negociada directamente con el abogado o el despacho. El programa y la forma de buscar son los mismos; cambia la base."],
            ],
            cta: "Hablar sobre una base operativa",
          },
          limits: {
            heading: "Lo que necesita saber antes de usarlo",
            items: [
              "En la versión gratuita, la base cubre solo decisiones del 10 al 15 de junio de cada año. Un resultado vacío no prueba que no exista jurisprudencia sobre el tema.",
              "\"Favorable\", \"desfavorable\" y el tema son clasificaciones automáticas, no oficiales. Verifique quién recurrió y lea la decisión.",
              "Requiere Windows 10 u 11 y Claude Desktop o Claude Code. No funciona en el navegador ni en el celular.",
            ],
          },
          faq: {
            heading: "Preguntas frecuentes",
            items: [
              ["¿Necesito instalar Ollama?", "No. Viene incluido en el paquete y no interfiere con un Ollama que usted ya tenga."],
              ["¿Necesito dejar algo abierto?", "No. Claude inicia stj-mcp al abrirse y lo detiene al cerrarse. La base se activa cuando se necesita."],
              ["¿La versión gratuita limita la cantidad de búsquedas?", "No. Busque cuantas veces quiera. Lo que la distingue de las bases operativas es la cobertura de sentencias."],
              ["¿Cómo obtengo una base operativa?", "Hablando conmigo. La base se acuerda directamente con el abogado o el despacho, según la cobertura que el trabajo requiere."],
              ["¿Cuánta memoria usa?", "Cerca de 15 MB con la base apagada y cerca de 1,2 GB mientras está encendida."],
              ["¿Necesita conexión a internet?", "Solo para descargar el modelo en la instalación y, claro, para conversar con Claude. La búsqueda en sí es local."],
              ["¿Cómo se desinstala?", "Con el desinstalador del paquete, que elimina el programa, la base y el registro en Claude."],
            ],
          },
          final: "Busque y cite al STJ sin salir de la conversación",
          independence: "Proyecto independiente, sin vínculo con el Superior Tribunal de Justicia de Brasil.",
        },
      ],
    },
  },
  {
    id: "enviar",
    kind: "tool",
    icon: "send",
    audience: ["lawyers", "firms"],
    slug: "enviar",
    text: [
      { name: "enviar.app.br", short: "Coleta segura e temporária de dados e documentos dos seus clientes, por link." },
      { name: "enviar.app.br", short: "Secure, temporary collection of your clients' data and documents, by link." },
      { name: "enviar.app.br", short: "Recopilación segura y temporal de datos y documentos de sus clientes, por enlace." },
    ],
  },
  {
    id: "pesquisar",
    kind: "tool",
    icon: "search",
    audience: ["lawyers", "firms", "legal-departments"],
    slug: "pesquisar",
    text: [
      { name: "pesquisar.app.br", short: "Documentos jurídicos oficiais na íntegra, em texto limpo, com versões e o que mudou." },
      { name: "pesquisar.app.br", short: "Official legal documents in full, as clean text, with versions and what changed." },
      { name: "pesquisar.app.br", short: "Documentos jurídicos oficiales completos, en texto limpio, con versiones y lo que cambió." },
    ],
  },
  {
    id: "feepilot",
    kind: "tool",
    icon: "coins",
    audience: ["lawyers", "firms"],
    slug: "feepilot",
    text: [
      { name: "FeePilot", short: "Honorários pela tabela da OAB, sem planilha." },
      { name: "FeePilot", short: "Attorney's fees based on the OAB fee schedule, no spreadsheets needed." },
      { name: "FeePilot", short: "Honorarios según la tabla de la OAB, sin hojas de cálculo." },
    ],
  },
  {
    id: "taskpilot",
    kind: "tool",
    icon: "bell",
    audience: ["lawyers", "firms"],
    slug: "taskpilot",
    text: [
      { name: "TaskPilot", short: "Notificações do PJe organizadas para não perder prazo." },
      { name: "TaskPilot", short: "Notices from PJe, the electronic court system, organized so no deadline is missed." },
      { name: "TaskPilot", short: "Notificaciones del PJe organizadas para no perder plazos." },
    ],
  },
  {
    id: "consultoria-ia",
    kind: "consulting",
    icon: "spark",
    audience: ["lawyers", "firms", "legal-departments"],
    slug: "consultoria-ia",
    text: [
      { name: "Consultoria em IA", short: "Como usar IA no escritório com segurança, sigilo e método." },
      { name: "AI consulting", short: "How to use AI in a law practice with security, confidentiality and method." },
      { name: "Consultoría en IA", short: "Cómo usar IA en el despacho con seguridad, confidencialidad y método." },
    ],
  },
  {
    id: "consultoria-direito-digital",
    kind: "consulting",
    icon: "shield",
    audience: ["firms", "legal-departments", "compliance", "privacy", "contracts"],
    slug: "consultoria-direito-digital",
    text: [
      { name: "Consultoria em Direito Digital", short: "LGPD, contratos de tecnologia, plataformas e incidentes, num trabalho pontual." },
      { name: "Digital law consulting", short: "Data protection (LGPD), technology contracts, platforms and incidents, as a one-off engagement." },
      { name: "Consultoría en Derecho Digital", short: "Protección de datos (LGPD), contratos de tecnología, plataformas e incidentes, en un trabajo puntual." },
    ],
  },
];

/** Products with a page of their own (drafts included: they open by their link). */
export const landingProducts = (): Product[] => products.filter((p) => p.landing);

/** A product whose page is published: its card leads to it and it is indexed. */
export const isLive = (p: Product): boolean => !!p.landing && !p.landing.draft;

export const productById = (id: string): Product | undefined => products.find((p) => p.id === id);
