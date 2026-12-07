/**
 * The nine situations (D-006) and the strategic readings (D-002), in [pt, en, es].
 * Written here, in the repository: there is no external CMS. Order = order on the home page.
 */
import type { Tr } from "./i18n";

export type SituationIcon = "leaf" | "heart" | "home" | "doc" | "bag" | "tree" | "shield" | "work" | "sun";

export type SituationText = {
  title: string;
  group: string;
  headline: string;
  atStake: string[];
  howI: string;
  bring: string[];
};

export type Situation = {
  id: string;
  icon: SituationIcon;
  slug: Tr;
  /** Links to herdei.adv.br (inheritance). */
  herdei?: boolean;
  text: Tr<SituationText>;
};

export const situations: Situation[] = [
  {
    id: "heranca",
    icon: "leaf",
    herdei: true,
    slug: ["alguem-da-familia-faleceu", "a-family-member-passed-away", "fallecio-alguien-de-la-familia"],
    text: [
      {
        title: "Alguém da família faleceu",
        group: "Sucessões",
        headline: "Quando alguém da família falece, sobram a saudade e uma lista de providências.",
        atStake: ["Inventário em cartório ou na Justiça", "Prazo de 60 dias e o imposto (ITCMD)", "Bens, dívidas, contas e veículos", "Acordo entre os herdeiros"],
        howI: "Explico qual caminho é possível no seu caso, organizo os documentos e cuido de cada etapa até a partilha, para que você não precise resolver tudo sozinho num momento difícil.",
        bring: ["Certidão de óbito", "Documentos dos herdeiros", "O que se sabe sobre os bens"],
      },
      {
        title: "A family member has passed away",
        group: "Inheritance",
        headline: "When someone in the family passes away, what remains is the longing and a list of things to do.",
        atStake: ["Probate at a notary office or in court", "The 60-day deadline and the inheritance tax (ITCMD)", "Assets, debts, accounts and vehicles", "Agreement among the heirs"],
        howI: "I explain which path is possible in your case, organize the documents and take care of each step until the estate is divided, so you do not have to handle everything alone at a difficult time.",
        bring: ["Death certificate", "Documents of the heirs", "What is known about the assets"],
      },
      {
        title: "Falleció alguien de la familia",
        group: "Sucesiones",
        headline: "Cuando fallece alguien de la familia, quedan la nostalgia y una lista de trámites.",
        atStake: ["Inventario en notaría o en el juzgado", "El plazo de 60 días y el impuesto (ITCMD)", "Bienes, deudas, cuentas y vehículos", "Acuerdo entre los herederos"],
        howI: "Le explico qué camino es posible en su caso, organizo los documentos y me ocupo de cada etapa hasta la partición, para que no tenga que resolverlo todo solo en un momento difícil.",
        bring: ["Certificado de defunción", "Documentos de los herederos", "Lo que se sabe sobre los bienes"],
      },
    ],
  },
  {
    id: "familia",
    icon: "heart",
    slug: ["minha-relacao-chegou-ao-fim", "my-relationship-has-ended", "mi-relacion-termino"],
    text: [
      {
        title: "Minha relação chegou ao fim",
        group: "Família",
        headline: "Uma separação mexe com tudo: casa, filhos, dinheiro e rotina.",
        atStake: ["Divórcio ou dissolução de união estável", "Guarda e convivência com os filhos", "Pensão alimentícia", "Divisão dos bens"],
        howI: "Procuro primeiro o caminho com menos desgaste. Quando o acordo é possível, ele costuma ser o melhor para todos, sobretudo para os filhos. Quando não é, conduzo o processo com firmeza.",
        bring: ["Certidão de casamento ou prova da união", "Documentos dos filhos", "Lista de bens e dívidas do casal"],
      },
      {
        title: "My relationship has ended",
        group: "Family",
        headline: "A separation affects everything: home, children, money and routine.",
        atStake: ["Divorce or ending a stable union", "Custody and time with the children", "Child or spousal support", "Division of assets"],
        howI: "I first look for the path with the least strain. When an agreement is possible, it is usually best for everyone, especially the children. When it is not, I conduct the case firmly.",
        bring: ["Marriage certificate or proof of the union", "Children's documents", "List of the couple's assets and debts"],
      },
      {
        title: "Mi relación terminó",
        group: "Familia",
        headline: "Una separación lo afecta todo: casa, hijos, dinero y rutina.",
        atStake: ["Divorcio o disolución de unión estable", "Custodia y convivencia con los hijos", "Pensión alimenticia", "División de bienes"],
        howI: "Busco primero el camino con menos desgaste. Cuando el acuerdo es posible, suele ser lo mejor para todos, sobre todo para los hijos. Cuando no lo es, conduzco el proceso con firmeza.",
        bring: ["Certificado de matrimonio o prueba de la unión", "Documentos de los hijos", "Lista de bienes y deudas de la pareja"],
      },
    ],
  },
  {
    id: "imovel",
    icon: "home",
    slug: ["problema-com-imovel", "problem-with-a-property", "problema-con-un-inmueble"],
    text: [
      {
        title: "Tenho um problema com um imóvel",
        group: "Imobiliário",
        headline: "Imóvel costuma ser o maior patrimônio da família. Um problema nele pesa muito.",
        atStake: ["Compra e venda, financiamento e distrato", "Atraso na entrega da obra", "Regularização e usucapião", "Locação, despejo e condomínio"],
        howI: "Leio cada contrato e cada matrícula com atenção, explico os riscos reais e busco a solução mais segura, seja negociando, seja indo à Justiça.",
        bring: ["Contrato e comprovantes de pagamento", "Matrícula do imóvel", "Mensagens e notificações trocadas"],
      },
      {
        title: "I have a problem with a property",
        group: "Real estate",
        headline: "A home is often a family's biggest asset. A problem with it weighs heavily.",
        atStake: ["Purchase, sale, financing and cancellation", "Delays in construction delivery", "Regularization and adverse possession", "Leases, eviction and condominiums"],
        howI: "I read every contract and property record carefully, explain the real risks and seek the safest solution, whether by negotiating or going to court.",
        bring: ["Contract and proof of payment", "Property registration record", "Messages and notices exchanged"],
      },
      {
        title: "Tengo un problema con un inmueble",
        group: "Inmobiliario",
        headline: "El inmueble suele ser el mayor patrimonio de la familia. Un problema con él pesa mucho.",
        atStake: ["Compraventa, financiación y rescisión", "Retraso en la entrega de la obra", "Regularización y usucapión", "Alquiler, desalojo y condominio"],
        howI: "Leo cada contrato y cada registro con atención, explico los riesgos reales y busco la solución más segura, negociando o acudiendo a la justicia.",
        bring: ["Contrato y comprobantes de pago", "Registro del inmueble", "Mensajes y notificaciones intercambiados"],
      },
    ],
  },
  {
    id: "contrato",
    icon: "doc",
    slug: ["contrato-nao-cumprido", "contract-not-honored", "contrato-incumplido"],
    text: [
      {
        title: "Um contrato não está sendo cumprido",
        group: "Contratos",
        headline: "Quem assina um contrato espera que ele seja cumprido. Quando não é, é preciso agir com método.",
        atStake: ["O que o contrato realmente garante", "Multas, prazos e rescisão", "Notificação e tentativa de acordo", "Cobrança ou ação judicial"],
        howI: "Analiso o contrato, mostro onde você está protegido e onde há risco, e escolhemos juntos entre negociar, notificar ou ir à Justiça.",
        bring: ["O contrato e seus aditivos", "Comprovantes de pagamento", "Conversas e e-mails sobre o problema"],
      },
      {
        title: "A contract is not being honored",
        group: "Contracts",
        headline: "When you sign a contract, you expect it to be honored. When it is not, you need to act methodically.",
        atStake: ["What the contract really guarantees", "Penalties, deadlines and termination", "Formal notice and attempts to settle", "Collection or a lawsuit"],
        howI: "I review the contract, show you where you are protected and where there is risk, and together we choose between negotiating, sending notice or going to court.",
        bring: ["The contract and its amendments", "Proof of payment", "Conversations and e-mails about the problem"],
      },
      {
        title: "Un contrato no se está cumpliendo",
        group: "Contratos",
        headline: "Quien firma un contrato espera que se cumpla. Cuando no es así, hay que actuar con método.",
        atStake: ["Lo que el contrato realmente garantiza", "Multas, plazos y rescisión", "Notificación e intento de acuerdo", "Cobro o acción judicial"],
        howI: "Analizo el contrato, le muestro dónde está protegido y dónde hay riesgo, y elegimos juntos entre negociar, notificar o ir a la justicia.",
        bring: ["El contrato y sus anexos", "Comprobantes de pago", "Conversaciones y correos sobre el problema"],
      },
    ],
  },
  {
    id: "consumo",
    icon: "bag",
    slug: ["empresa-me-prejudicou", "a-company-wronged-me", "una-empresa-me-perjudico"],
    text: [
      {
        title: "Uma empresa me prejudicou",
        group: "Consumidor",
        headline: "Cobrança indevida, produto com defeito, serviço que não veio. Você não precisa aceitar.",
        atStake: ["Cobranças e negativação indevidas", "Produtos e serviços com defeito", "Planos de saúde, bancos e companhias aéreas", "Reparação de danos"],
        howI: "Avalio se vale a pena seguir, explico o que é razoável esperar e conduzo a reclamação pelo caminho mais eficiente.",
        bring: ["Notas, contratos e faturas", "Protocolos de atendimento", "Prints e mensagens"],
      },
      {
        title: "A company has wronged me",
        group: "Consumer",
        headline: "Improper charges, a defective product, a service that never came. You do not have to accept it.",
        atStake: ["Improper charges and credit blacklisting", "Defective products and services", "Health plans, banks and airlines", "Compensation for damages"],
        howI: "I assess whether it is worth pursuing, explain what is reasonable to expect and handle the claim in the most efficient way.",
        bring: ["Invoices, contracts and bills", "Customer service protocol numbers", "Screenshots and messages"],
      },
      {
        title: "Una empresa me perjudicó",
        group: "Consumo",
        headline: "Cobros indebidos, un producto defectuoso, un servicio que nunca llegó. No tiene por qué aceptarlo.",
        atStake: ["Cobros e inclusión indebida en listas de morosos", "Productos y servicios defectuosos", "Seguros de salud, bancos y aerolíneas", "Reparación de daños"],
        howI: "Evalúo si vale la pena seguir, explico qué es razonable esperar y conduzco el reclamo por el camino más eficiente.",
        bring: ["Facturas, contratos y recibos", "Números de atención", "Capturas de pantalla y mensajes"],
      },
    ],
  },
  {
    id: "futuro",
    icon: "tree",
    slug: ["organizar-meu-patrimonio", "organize-my-assets", "organizar-mi-patrimonio"],
    text: [
      {
        title: "Quero organizar meu patrimônio",
        group: "Planejamento",
        headline: "Pensar no futuro da família agora evita conflitos e custos depois.",
        atStake: ["Testamento", "Doação em vida, com ou sem reserva", "Planejamento sucessório", "Pacto antenupcial e regime de bens"],
        howI: "Entendo a sua família e os seus objetivos antes de qualquer documento, e desenho uma solução simples, segura e dentro da lei.",
        bring: ["Lista de bens", "Composição da família", "O que você deseja garantir"],
      },
      {
        title: "I want to organize my assets",
        group: "Planning",
        headline: "Thinking about your family's future now avoids conflicts and costs later.",
        atStake: ["Wills", "Lifetime gifts, with or without reserved rights", "Estate planning", "Prenuptial agreement and property regime"],
        howI: "I get to know your family and your goals before drafting any document, and design a solution that is simple, secure and within the law.",
        bring: ["List of assets", "Family composition", "What you want to secure"],
      },
      {
        title: "Quiero organizar mi patrimonio",
        group: "Planificación",
        headline: "Pensar ahora en el futuro de la familia evita conflictos y costos después.",
        atStake: ["Testamento", "Donación en vida, con o sin reserva de usufructo", "Planificación sucesoria", "Capitulaciones matrimoniales y régimen de bienes"],
        howI: "Entiendo a su familia y sus objetivos antes de cualquier documento, y diseño una solución sencilla, segura y dentro de la ley.",
        bring: ["Lista de bienes", "Composición de la familia", "Lo que desea garantizar"],
      },
    ],
  },
  {
    id: "penal",
    icon: "shield",
    slug: ["questao-criminal", "criminal-matter", "asunto-penal"],
    text: [
      {
        title: "Estou envolvido em uma questão criminal",
        group: "Criminal",
        headline: "Uma acusação ou uma intimação assusta. O primeiro passo é não agir sozinho.",
        atStake: ["Intimações e depoimentos", "Inquérito e processo criminal", "Defesa em todas as fases", "Vítima que precisa ser ouvida"],
        howI: "Oriento desde o primeiro contato com a polícia ou a Justiça, explico seus direitos e preparo cada passo com cuidado.",
        bring: ["Intimação ou documento recebido", "Boletim de ocorrência, se houver", "Sua versão dos fatos, por escrito"],
      },
      {
        title: "I am involved in a criminal matter",
        group: "Criminal",
        headline: "An accusation or a summons is frightening. The first step is not to act alone.",
        atStake: ["Summons and statements", "Police investigation and criminal proceedings", "Defense at every stage", "Victims who need to be heard"],
        howI: "I advise you from the first contact with the police or the courts, explain your rights and prepare each step carefully.",
        bring: ["Summons or document received", "Police report, if any", "Your account of the facts, in writing"],
      },
      {
        title: "Estoy involucrado en un asunto penal",
        group: "Penal",
        headline: "Una acusación o una citación asusta. El primer paso es no actuar solo.",
        atStake: ["Citaciones y declaraciones", "Investigación y proceso penal", "Defensa en todas las etapas", "Víctimas que necesitan ser escuchadas"],
        howI: "Le oriento desde el primer contacto con la policía o la justicia, le explico sus derechos y preparo cada paso con cuidado.",
        bring: ["Citación o documento recibido", "Denuncia policial, si la hay", "Su versión de los hechos, por escrito"],
      },
    ],
  },
  {
    id: "trabalho",
    icon: "work",
    slug: ["questao-no-trabalho", "issue-at-work", "problema-en-el-trabajo"],
    text: [
      {
        title: "Tenho uma questão no trabalho",
        group: "Trabalhista",
        headline: "Demissão, verbas não pagas ou uma situação difícil no ambiente de trabalho.",
        atStake: ["Verbas rescisórias e horas extras", "Demissão e acordos", "Assédio e condições de trabalho", "Acidente e afastamento"],
        howI: "Calculo o que está em jogo de forma realista e explico as chances e os custos de cada caminho antes de qualquer decisão.",
        bring: ["Carteira de trabalho e contracheques", "Termo de rescisão", "Mensagens e registros de jornada"],
      },
      {
        title: "I have an issue at work",
        group: "Labor",
        headline: "Dismissal, unpaid amounts or a difficult situation in the workplace.",
        atStake: ["Severance pay and overtime", "Dismissal and settlements", "Harassment and working conditions", "Accidents and leave"],
        howI: "I calculate what is at stake realistically and explain the chances and costs of each path before any decision.",
        bring: ["Work booklet and pay slips", "Termination statement", "Messages and records of working hours"],
      },
      {
        title: "Tengo un problema en el trabajo",
        group: "Laboral",
        headline: "Despido, pagos pendientes o una situación difícil en el ambiente laboral.",
        atStake: ["Liquidación y horas extras", "Despido y acuerdos", "Acoso y condiciones de trabajo", "Accidente y licencia médica"],
        howI: "Calculo lo que está en juego de forma realista y le explico las posibilidades y los costos de cada camino antes de cualquier decisión.",
        bring: ["Libreta de trabajo y recibos de sueldo", "Documento de rescisión", "Mensajes y registros de jornada"],
      },
    ],
  },
  {
    id: "previdencia",
    icon: "sun",
    slug: ["aposentadoria-e-beneficios", "pension-and-benefits", "jubilacion-y-beneficios"],
    text: [
      {
        title: "Preciso de aposentadoria ou benefício",
        group: "Previdenciário",
        headline: "Anos de contribuição merecem ser contados do jeito certo.",
        atStake: ["Aposentadoria e revisão", "Auxílios por doença e acidente", "Pensão por morte", "Benefício negado pelo INSS"],
        howI: "Reviso o seu histórico, procuro o melhor benefício possível pelas regras atuais e acompanho o pedido até a resposta final.",
        bring: ["CNIS e carteiras de trabalho", "Laudos médicos, se for o caso", "Carta de indeferimento, se houver"],
      },
      {
        title: "I need a pension or benefit",
        group: "Social security",
        headline: "Years of contributions deserve to be counted the right way.",
        atStake: ["Retirement and benefit review", "Sickness and accident benefits", "Survivor's pension", "Benefit denied by the INSS"],
        howI: "I review your record, look for the best benefit available under current rules and follow the request through to the final answer.",
        bring: ["CNIS statement and work booklets", "Medical reports, if applicable", "Denial letter, if any"],
      },
      {
        title: "Necesito jubilación o un beneficio",
        group: "Previsional",
        headline: "Años de aportes merecen ser contados de la forma correcta.",
        atStake: ["Jubilación y revisión", "Subsidios por enfermedad y accidente", "Pensión por fallecimiento", "Beneficio denegado por el INSS"],
        howI: "Reviso su historial, busco el mejor beneficio posible según las reglas actuales y acompaño el pedido hasta la respuesta final.",
        bring: ["Extracto CNIS y libretas de trabajo", "Informes médicos, si corresponde", "Carta de denegación, si la hay"],
      },
    ],
  },
];

export type ReadingText = { title: string; summary: string; paragraphs: string[] };

export type Reading = {
  id: string;
  /** Situation it belongs to (its group is shown as the reading's label). */
  situation: string;
  slug: Tr;
  /** Sample text pending the author's review. */
  draft: boolean;
  text: Tr<ReadingText>;
};

export const readings: Reading[] = [
  {
    id: "guarda",
    situation: "familia",
    draft: true,
    slug: ["guarda-compartilhada", "shared-custody", "custodia-compartida"],
    text: [
      {
        title: "Guarda compartilhada não é dividir a semana ao meio",
        summary: "O que a lei pede de verdade e como isso funciona na rotina dos filhos.",
        paragraphs: [
          "Desde 2014, a guarda compartilhada é a regra quando pai e mãe têm condições de cuidar dos filhos. Muita gente entende que isso significa metade do tempo com cada um. Não é bem assim.",
          "Compartilhar a guarda é dividir as decisões importantes: escola, saúde, viagens, religião. Os dois continuam responsáveis por tudo, mesmo que a criança more mais tempo com um deles.",
          "O tempo de convivência é combinado de acordo com a rotina da criança, a distância entre as casas e a vida de cada um. Pode ser equilibrado, mas não precisa ser matemático.",
          "A pensão alimentícia também continua existindo na guarda compartilhada. Ela leva em conta as necessidades dos filhos e as possibilidades de quem paga.",
        ],
      },
      {
        title: "Shared custody does not mean splitting the week in half",
        summary: "What the law really requires and how it works in the children's routine.",
        paragraphs: [
          "Since 2014, shared custody has been the rule in Brazil when both parents are able to care for the children. Many people think this means half the time with each parent. That is not quite it.",
          "Sharing custody means sharing the important decisions: school, health, travel, religion. Both parents remain responsible for everything, even if the child lives more with one of them.",
          "Time with each parent is arranged according to the child's routine, the distance between homes and each parent's life. It can be balanced, but it does not have to be mathematical.",
          "Child support also continues under shared custody. It takes into account the children's needs and the means of the parent who pays.",
        ],
      },
      {
        title: "Custodia compartida no es dividir la semana por la mitad",
        summary: "Lo que la ley pide de verdad y cómo funciona en la rutina de los hijos.",
        paragraphs: [
          "Desde 2014, en Brasil la custodia compartida es la regla cuando el padre y la madre pueden cuidar de los hijos. Mucha gente entiende que eso significa la mitad del tiempo con cada uno. No es exactamente así.",
          "Compartir la custodia es dividir las decisiones importantes: escuela, salud, viajes, religión. Ambos siguen siendo responsables de todo, aunque el niño viva más tiempo con uno de ellos.",
          "El tiempo de convivencia se acuerda según la rutina del niño, la distancia entre las casas y la vida de cada uno. Puede ser equilibrado, pero no tiene que ser matemático.",
          "La pensión alimenticia también sigue existiendo en la custodia compartida. Tiene en cuenta las necesidades de los hijos y las posibilidades de quien paga.",
        ],
      },
    ],
  },
  {
    id: "obra",
    situation: "imovel",
    draft: true,
    slug: ["atraso-de-obra", "construction-delays", "retraso-de-obra"],
    text: [
      {
        title: "A obra atrasou. O que dá para exigir da construtora?",
        summary: "Prazo de tolerância, multas e quando vale desistir da compra.",
        paragraphs: [
          "Contratos de imóvel na planta costumam ter um prazo de tolerância de até 180 dias depois da data prometida. Dentro dele, o atraso é permitido pela lei, desde que esteja escrito no contrato.",
          "Passado esse prazo, você pode escolher. Se quiser desistir, tem direito à devolução de tudo o que pagou, corrigido, além da multa prevista no contrato.",
          "Se preferir esperar o imóvel, pode receber uma indenização por mês de atraso, que a lei fixa em 1% do valor já pago.",
          "Antes de decidir, vale ler o contrato com atenção e guardar todas as comunicações da construtora. Cada caso tem detalhes que mudam a melhor escolha.",
        ],
      },
      {
        title: "The construction is late. What can you demand from the developer?",
        summary: "Grace period, penalties and when it is worth canceling the purchase.",
        paragraphs: [
          "Off-plan property contracts in Brazil usually include a grace period of up to 180 days after the promised date. Within it, the delay is allowed by law, as long as it is written in the contract.",
          "After that period, you can choose. If you want to cancel, you are entitled to a refund of everything you paid, adjusted for inflation, plus the penalty set in the contract.",
          "If you prefer to wait for the property, you can receive compensation for each month of delay, which the law sets at 1% of the amount already paid.",
          "Before deciding, read the contract carefully and keep all communications from the developer. Each case has details that change the best choice.",
        ],
      },
      {
        title: "La obra se retrasó. ¿Qué se le puede exigir a la constructora?",
        summary: "Plazo de tolerancia, multas y cuándo conviene desistir de la compra.",
        paragraphs: [
          "En Brasil, los contratos de inmuebles en construcción suelen tener un plazo de tolerancia de hasta 180 días después de la fecha prometida. Dentro de ese plazo, el retraso está permitido por la ley, siempre que figure en el contrato.",
          "Pasado ese plazo, usted puede elegir. Si quiere desistir, tiene derecho a la devolución de todo lo pagado, actualizado, más la multa prevista en el contrato.",
          "Si prefiere esperar el inmueble, puede recibir una indemnización por cada mes de retraso, que la ley fija en el 1% del valor ya pagado.",
          "Antes de decidir, conviene leer el contrato con atención y guardar todas las comunicaciones de la constructora. Cada caso tiene detalles que cambian la mejor elección.",
        ],
      },
    ],
  },
  {
    id: "testamento",
    situation: "futuro",
    draft: true,
    slug: ["testamento", "wills", "testamento"],
    text: [
      {
        title: "Testamento não é coisa de rico",
        summary: "Quando ele ajuda, quanto da herança pode ser decidido e como fazer.",
        paragraphs: [
          "Muita gente acha que testamento é para grandes fortunas. Na prática, ele ajuda qualquer família que queira evitar dúvidas e conflitos depois.",
          "Quem tem filhos, pais ou cônjuge precisa reservar metade dos bens para esses herdeiros. A outra metade pode ser deixada para quem você quiser, inclusive para um deles em especial.",
          "O testamento também serve para outras coisas: reconhecer um filho, nomear um tutor, deixar orientações sobre bens específicos.",
          "A forma mais segura é o testamento público, feito em cartório, com duas testemunhas. Ele pode ser mudado a qualquer momento enquanto a pessoa viver.",
        ],
      },
      {
        title: "A will is not just for the wealthy",
        summary: "When it helps, how much of the estate you can decide on and how to make one.",
        paragraphs: [
          "Many people think wills are for large fortunes. In practice, a will helps any family that wants to avoid doubts and conflicts later.",
          "Under Brazilian law, anyone with children, parents or a spouse must reserve half of their assets for these heirs. The other half can be left to whomever you wish, including one of them in particular.",
          "A will also serves other purposes: acknowledging a child, naming a guardian, leaving instructions about specific assets.",
          "The safest form is the public will, made at a notary office with two witnesses. It can be changed at any time during the person's life.",
        ],
      },
      {
        title: "El testamento no es cosa de ricos",
        summary: "Cuándo ayuda, qué parte de la herencia se puede decidir y cómo hacerlo.",
        paragraphs: [
          "Mucha gente cree que el testamento es para grandes fortunas. En la práctica, ayuda a cualquier familia que quiera evitar dudas y conflictos después.",
          "Según la ley brasileña, quien tiene hijos, padres o cónyuge debe reservar la mitad de sus bienes para esos herederos. La otra mitad puede dejarse a quien usted quiera, incluso a uno de ellos en especial.",
          "El testamento también sirve para otras cosas: reconocer a un hijo, nombrar un tutor, dejar indicaciones sobre bienes específicos.",
          "La forma más segura es el testamento público, hecho ante notario con dos testigos. Puede modificarse en cualquier momento mientras la persona viva.",
        ],
      },
    ],
  },
];

export function situationById(id: string): Situation | undefined {
  return situations.find((s) => s.id === id);
}
