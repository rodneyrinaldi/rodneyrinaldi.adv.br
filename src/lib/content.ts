/**
 * The twelve situations (D-006) and the strategic readings (D-002), in [pt, en, es].
 * Written here, in the repository: there is no external CMS. Order = order on the home page.
 */
import type { Tr } from "./i18n";

export type SituationIcon = "leaf" | "heart" | "home" | "doc" | "bag" | "phone" | "paw" | "car" | "tree" | "shield" | "work" | "sun";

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
  /** Opens the division simulator (D-028). */
  simulator?: boolean;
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
        headline: "When someone in the family passes away, you are left missing them, and with a list of things to take care of.",
        atStake: ["Probate at a notary office or in court", "The 60-day deadline and the inheritance tax (ITCMD)", "Assets, debts, accounts and vehicles", "Agreement among the heirs"],
        howI: "I explain which path is possible in your case, organize the documents and take care of each step until the estate is divided, so you do not have to handle everything alone at a difficult time.",
        bring: ["Death certificate", "The heirs' documents", "What is known about the assets"],
      },
      {
        title: "Falleció alguien de la familia",
        group: "Sucesiones",
        headline: "Cuando fallece alguien de la familia, quedan la añoranza y una lista de trámites.",
        atStake: ["Inventario en notaría o en el juzgado", "El plazo de 60 días y el impuesto (ITCMD)", "Bienes, deudas, cuentas y vehículos", "Acuerdo entre los herederos"],
        howI: "Le explico qué camino es posible en su caso, organizo los documentos y me ocupo de cada etapa hasta la partición, para que no tenga que resolverlo todo solo en un momento difícil.",
        bring: ["Certificado de defunción", "Documentos de los herederos", "Lo que se sabe sobre los bienes"],
      },
    ],
  },
  {
    id: "familia",
    icon: "heart",
    simulator: true,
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
        howI: "I first look for the path with the least strain. When an agreement is possible, it is usually best for everyone, especially the children. When it is not, I handle the case firmly.",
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
        atStake: [
          "Compra e venda, financiamento e distrato",
          "Atraso na entrega da obra",
          "Regularização e usucapião",
          "Inquilino: reparos, multa, caução e devolução do imóvel",
          "Locador: aluguel atrasado, despejo e retomada",
          "Condomínio",
        ],
        howI: "Leio cada contrato e cada matrícula com atenção, explico os riscos reais e busco a solução mais segura, seja negociando, seja indo à Justiça.",
        bring: ["Contrato e comprovantes de pagamento", "Matrícula do imóvel", "Laudo de vistoria, se for locação", "Mensagens e notificações trocadas"],
      },
      {
        title: "I have a problem with a property",
        group: "Real estate",
        headline: "A home is often a family's biggest asset. A problem with it weighs heavily.",
        atStake: [
          "Purchase, sale, financing and cancellation",
          "Delays in construction delivery",
          "Regularization and adverse possession",
          "Tenants: repairs, penalties, deposits and returning the property",
          "Landlords: late rent, eviction and taking the property back",
          "Condominiums",
        ],
        howI: "I read every contract and property record carefully, explain the real risks and seek the safest solution, whether by negotiating or going to court.",
        bring: ["Contract and proof of payment", "Property registration record", "Inspection report, in the case of a lease", "Messages and notices exchanged"],
      },
      {
        title: "Tengo un problema con un inmueble",
        group: "Inmobiliario",
        headline: "El inmueble suele ser el mayor patrimonio de la familia. Un problema con él pesa mucho.",
        atStake: [
          "Compraventa, financiación y rescisión",
          "Retraso en la entrega de la obra",
          "Regularización y usucapión",
          "Inquilino: reparaciones, multa, depósito y devolución del inmueble",
          "Propietario: alquiler atrasado, desalojo y recuperación del inmueble",
          "Condominio",
        ],
        howI: "Leo cada contrato y cada certificado registral con atención, explico los riesgos reales y busco la solución más segura, negociando o acudiendo a la justicia.",
        bring: ["Contrato y comprobantes de pago", "Certificado registral del inmueble", "Acta de inspección, si es un alquiler", "Mensajes y notificaciones intercambiados"],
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
        bring: ["The contract and its amendments", "Proof of payment", "Conversations and emails about the problem"],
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
        headline: "Cobrança indevida, cobertura negada, serviço cortado. Você não precisa aceitar.",
        atStake: [
          "Cobranças e negativação indevidas",
          "Telefonia, internet, bancos e cartões",
          "Planos de saúde: negativa de cobertura e reajustes",
          "Escolas, faculdades e contratos de ensino",
          "Luz, água e gás: contas abusivas e cortes",
          "Produtos com defeito, companhias aéreas e reparação de danos",
        ],
        howI: "Avalio se vale a pena seguir, explico o que é razoável esperar e conduzo a reclamação pelo caminho mais eficiente.",
        bring: ["Notas, contratos e faturas", "Protocolos de atendimento", "Negativa ou resposta da empresa, por escrito", "Prints e mensagens"],
      },
      {
        title: "A company has wronged me",
        group: "Consumer",
        headline: "An improper charge, denied coverage, a service cut off. You do not have to accept it.",
        atStake: [
          "Improper charges and wrongful credit reporting",
          "Phone, internet, banks and cards",
          "Health plans: denied coverage and price increases",
          "Schools, colleges and education contracts",
          "Electricity, water and gas: abusive bills and cut-offs",
          "Defective products, airlines and compensation for damages",
        ],
        howI: "I assess whether it is worth pursuing, explain what is reasonable to expect and handle the claim in the most efficient way.",
        bring: ["Invoices, contracts and bills", "Customer service ticket numbers", "The company's denial or reply, in writing", "Screenshots and messages"],
      },
      {
        title: "Una empresa me perjudicó",
        group: "Consumo",
        headline: "Un cobro indebido, una cobertura negada, un servicio cortado. No tiene por qué aceptarlo.",
        atStake: [
          "Cobros e inclusión indebida en listas de morosos",
          "Telefonía, internet, bancos y tarjetas",
          "Seguros de salud: cobertura negada y aumentos",
          "Escuelas, universidades y contratos de enseñanza",
          "Luz, agua y gas: facturas abusivas y cortes",
          "Productos defectuosos, aerolíneas y reparación de daños",
        ],
        howI: "Evalúo si vale la pena seguir, explico qué es razonable esperar y conduzco el reclamo por el camino más eficiente.",
        bring: ["Facturas, contratos y recibos", "Números de reclamo", "La negativa o respuesta de la empresa, por escrito", "Capturas de pantalla y mensajes"],
      },
    ],
  },
  {
    id: "digital",
    icon: "phone",
    slug: ["problema-na-internet", "problem-online", "problema-en-internet"],
    text: [
      {
        title: "Fui prejudicado na internet",
        group: "Digital",
        headline: "Perfil invadido, ataque nas redes, golpe ou conteúdo que expõe você. A internet não é terra sem lei.",
        atStake: [
          "Ofensas, ataques e exposição nas redes",
          "Danos morais e remoção de conteúdo",
          "Recuperação de contas e perfis invadidos",
          "Golpes, Pix e fraudes bancárias",
          "Herança digital: contas e bens de quem faleceu",
        ],
        howI: "Ajudo a preservar as provas antes que sumam, aciono a plataforma, o banco ou quem for responsável e, quando preciso, vou à Justiça para remover o conteúdo, identificar o autor e buscar a reparação.",
        bring: ["Prints com a data, o endereço da página e o nome do perfil", "Protocolos de atendimento da plataforma ou do banco", "Boletim de ocorrência, se já houver"],
      },
      {
        title: "I was wronged online",
        group: "Digital",
        headline: "A hacked profile, an attack on social media, a scam or content that exposes you. The internet is not a lawless place.",
        atStake: [
          "Insults, attacks and exposure on social media",
          "Moral damages and content removal",
          "Recovering hacked accounts and profiles",
          "Scams, Pix and bank fraud",
          "Digital inheritance: accounts and assets of someone who has died",
        ],
        howI: "I help preserve the evidence before it disappears, contact the platform, the bank or whoever is responsible and, when needed, go to court to remove the content, identify the author and seek compensation.",
        bring: ["Screenshots showing the date, the page address and the profile name", "Ticket numbers from the platform or the bank", "Police report, if one has already been filed"],
      },
      {
        title: "Me perjudicaron en internet",
        group: "Digital",
        headline: "Un perfil hackeado, un ataque en las redes, una estafa o un contenido que le expone. Internet no es tierra sin ley.",
        atStake: [
          "Ofensas, ataques y exposición en las redes",
          "Daño moral y retiro de contenido",
          "Recuperación de cuentas y perfiles hackeados",
          "Estafas, Pix y fraudes bancarios",
          "Herencia digital: cuentas y bienes de quien falleció",
        ],
        howI: "Ayudo a preservar las pruebas antes de que desaparezcan, contacto a la plataforma, al banco o a quien sea responsable y, cuando hace falta, acudo a la justicia para retirar el contenido, identificar al autor y buscar la reparación.",
        bring: ["Capturas con la fecha, la dirección de la página y el nombre del perfil", "Números de reclamo de la plataforma o del banco", "Denuncia policial, si ya la hay"],
      },
    ],
  },
  {
    id: "animais",
    icon: "paw",
    slug: ["problema-com-animal", "problem-with-an-animal", "problema-con-un-animal"],
    text: [
      {
        title: "Tenho um problema com um animal",
        group: "Animais",
        headline: "Quem tem um animal de estimação sabe: ele é da família. Quando algo dá errado, a lei também protege.",
        atStake: [
          "Ataques e mordidas: quem responde pelos danos",
          "Maus-tratos: denúncia e responsabilização",
          "Pet shops, hotéis e banho e tosa",
          "Erro ou negligência de veterinários e clínicas",
          "Animais em condomínio",
          "Guarda do animal depois da separação",
        ],
        howI: "Ouço a história, reúno as provas, como laudos, fotos e testemunhas, e busco a reparação ou a responsabilização de quem causou o dano, por acordo ou na Justiça.",
        bring: ["Fotos, vídeos e mensagens", "Laudos, prontuário e notas do veterinário", "Boletim de ocorrência, se houver", "Contrato ou recibo do serviço contratado"],
      },
      {
        title: "I have a problem involving an animal",
        group: "Animals",
        headline: "Anyone with a pet knows they are part of the family. When something goes wrong, the law offers protection too.",
        atStake: [
          "Attacks and bites: who is liable for the damage",
          "Animal cruelty: reporting and accountability",
          "Pet shops, pet hotels and grooming",
          "Errors or negligence by vets and clinics",
          "Pets in condominiums",
          "Custody of the pet after a separation",
        ],
        howI: "I listen to the story, gather the evidence, such as reports, photos and witnesses, and seek compensation or accountability from whoever caused the harm, by agreement or in court.",
        bring: ["Photos, videos and messages", "Vet reports, records and invoices", "Police report, if any", "Contract or receipt for the service"],
      },
      {
        title: "Tengo un problema con un animal",
        group: "Animales",
        headline: "Quien tiene una mascota lo sabe: es parte de la familia. Cuando algo sale mal, la ley también la protege.",
        atStake: [
          "Ataques y mordeduras: quién responde por los daños",
          "Maltrato animal: denuncia y responsabilización",
          "Tiendas de mascotas, hoteles y peluquería",
          "Errores o negligencia de veterinarios y clínicas",
          "Animales en el condominio",
          "Custodia del animal después de la separación",
        ],
        howI: "Escucho la historia, reúno las pruebas, como informes, fotos y testigos, y busco la reparación o la responsabilización de quien causó el daño, por acuerdo o en la justicia.",
        bring: ["Fotos, videos y mensajes", "Informes, historia clínica y facturas del veterinario", "Denuncia policial, si la hay", "Contrato o recibo del servicio contratado"],
      },
    ],
  },
  {
    id: "transito",
    icon: "car",
    slug: ["problema-no-transito", "traffic-problem", "problema-de-transito"],
    text: [
      {
        title: "Tenho um problema no trânsito",
        group: "Trânsito",
        headline: "Uma batida, uma multa injusta ou a carteira em risco. Cada caso tem prazo, e ele costuma ser curto.",
        atStake: [
          "Colisões: quem paga o conserto e os prejuízos",
          "Acidentes com motos e o corredor entre as faixas",
          "Lesões, danos morais e dias sem trabalhar",
          "Defesa e recurso contra multas",
          "Suspensão e cassação da carteira",
          "Acidente com vítima e processo criminal",
        ],
        howI: "Analiso o boletim, as fotos e a notificação, explico o que é possível contestar e cuido dos prazos de cada recurso ou da cobrança dos danos.",
        bring: ["Boletim de ocorrência e fotos do local", "Orçamentos, notas e laudos médicos", "Notificação da multa ou do processo de suspensão", "Carteira de motorista e documento do veículo"],
      },
      {
        title: "I have a traffic problem",
        group: "Traffic",
        headline: "A collision, an unfair fine or your license at risk. Each case has a deadline, and it is usually short.",
        atStake: [
          "Collisions: who pays for repairs and losses",
          "Motorcycle accidents and lane splitting",
          "Injuries, moral damages and days off work",
          "Defense and appeals against fines",
          "Suspension and revocation of the license",
          "Accidents with victims and criminal proceedings",
        ],
        howI: "I review the police report, the photos and the notice, explain what can be challenged and take care of the deadlines for each appeal or for claiming damages.",
        bring: ["Police report and photos of the scene", "Repair estimates, invoices and medical reports", "Notice of the fine or of the suspension proceeding", "Driver's license and vehicle registration"],
      },
      {
        title: "Tengo un problema de tránsito",
        group: "Tránsito",
        headline: "Un choque, una multa injusta o la licencia en riesgo. Cada caso tiene un plazo, y suele ser corto.",
        atStake: [
          "Choques: quién paga la reparación y los perjuicios",
          "Accidentes con motos y la circulación entre carriles",
          "Lesiones, daño moral y días sin trabajar",
          "Defensa y recursos contra multas",
          "Suspensión y cancelación de la licencia",
          "Accidentes con víctimas y proceso penal",
        ],
        howI: "Analizo el parte policial, las fotos y la notificación, le explico qué se puede impugnar y me ocupo de los plazos de cada recurso o del cobro de los daños.",
        bring: ["Parte policial y fotos del lugar", "Presupuestos, facturas e informes médicos", "Notificación de la multa o del proceso de suspensión", "Licencia de conducir y documento del vehículo"],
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
        headline: "Uma prisão, uma acusação ou uma intimação assusta. O primeiro passo é não agir sozinho.",
        atStake: [
          "Prisão em flagrante e atendimento na delegacia",
          "Audiência de custódia em até 24 horas",
          "Intimações e depoimentos",
          "Inquérito e processo criminal",
          "Defesa em todas as fases",
          "Vítima que precisa ser ouvida",
        ],
        howI: "Oriento desde o primeiro contato com a polícia, inclusive no flagrante na delegacia e na audiência de custódia, explico seus direitos e preparo cada passo com cuidado.",
        bring: ["Intimação ou documento recebido", "Nome da delegacia e número do auto, em caso de prisão", "Boletim de ocorrência, se houver", "Sua versão dos fatos, por escrito"],
      },
      {
        title: "I am involved in a criminal matter",
        group: "Criminal",
        headline: "An arrest, an accusation or a summons is frightening. The first step is not to act alone.",
        atStake: [
          "Arrest in the act and assistance at the police station",
          "Custody hearing within 24 hours",
          "Summons and statements",
          "Police investigation and criminal proceedings",
          "Defense at every stage",
          "Victims who need to be heard",
        ],
        howI: "I advise you from the first contact with the police, including at the police station after an arrest and at the custody hearing, explain your rights and prepare each step carefully.",
        bring: ["Summons or document received", "Name of the police station and record number, in the event of an arrest", "Police report, if any", "Your account of the facts, in writing"],
      },
      {
        title: "Estoy involucrado en un asunto penal",
        group: "Penal",
        headline: "Una detención, una acusación o una citación asustan. El primer paso es no actuar solo.",
        atStake: [
          "Detención en flagrante y asistencia en la comisaría",
          "Audiencia de custodia dentro de las 24 horas",
          "Citaciones y declaraciones",
          "Investigación y proceso penal",
          "Defensa en todas las etapas",
          "Víctimas que necesitan ser escuchadas",
        ],
        howI: "Le oriento desde el primer contacto con la policía, incluso en una detención en flagrante en la comisaría y en la audiencia de custodia, le explico sus derechos y preparo cada paso con cuidado.",
        bring: ["Citación o documento recibido", "Nombre de la comisaría y número del acta, en caso de detención", "Denuncia policial, si la hay", "Su versión de los hechos, por escrito"],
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
        headline: "Demissão com ou sem justa causa, verbas não pagas ou uma situação difícil no ambiente de trabalho.",
        atStake: [
          "Demissão sem justa causa: o que deve ser pago",
          "Justa causa aplicada sem motivo grave",
          "Verbas rescisórias, FGTS e horas extras",
          "Pedido de demissão, acordo e rescisão indireta",
          "Assédio e condições de trabalho",
          "Acidente e afastamento",
        ],
        howI: "Calculo o que está em jogo de forma realista e explico as chances e os custos de cada caminho antes de qualquer decisão.",
        bring: ["Carteira de trabalho e contracheques", "Termo de rescisão", "Carta ou aviso de justa causa, se houver", "Mensagens e registros de jornada"],
      },
      {
        title: "I have an issue at work",
        group: "Labor",
        headline: "Dismissal with or without cause, unpaid amounts or a difficult situation in the workplace.",
        atStake: [
          "Dismissal without cause: what must be paid",
          "Dismissal for cause without a serious reason",
          "Severance, FGTS and overtime",
          "Resignation, mutual agreement and constructive dismissal",
          "Harassment and working conditions",
          "Accidents and leave",
        ],
        howI: "I calculate what is at stake realistically and explain the chances and costs of each path before any decision.",
        bring: ["Employment record booklet and pay slips", "Termination statement", "Letter or notice of dismissal for cause, if any", "Messages and records of working hours"],
      },
      {
        title: "Tengo un problema en el trabajo",
        group: "Laboral",
        headline: "Despido con o sin justa causa, pagos pendientes o una situación difícil en el ambiente laboral.",
        atStake: [
          "Despido sin justa causa: lo que se debe pagar",
          "Justa causa aplicada sin un motivo grave",
          "Liquidación, FGTS y horas extras",
          "Renuncia, acuerdo y despido indirecto",
          "Acoso y condiciones de trabajo",
          "Accidente y licencia médica",
        ],
        howI: "Calculo lo que está en juego de forma realista y le explico las posibilidades y los costos de cada camino antes de cualquier decisión.",
        bring: ["Libreta de trabajo y recibos de sueldo", "Documento de rescisión", "Carta o aviso de justa causa, si lo hay", "Mensajes y registros de jornada"],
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
        title: "I need a retirement pension or benefit",
        group: "Social security",
        headline: "Years of contributions deserve to be counted the right way.",
        atStake: ["Retirement and benefit review", "Sickness and accident benefits", "Survivor's pension", "Benefit denied by the INSS"],
        howI: "I review your record, look for the best benefit available under current rules and follow the request through to the final answer.",
        bring: ["CNIS statement and employment record booklets", "Medical reports, if applicable", "Denial letter, if any"],
      },
      {
        title: "Necesito jubilarme o solicitar un beneficio",
        group: "Previsional",
        headline: "Sus años de aportes merecen contarse de la forma correcta.",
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

/** Order = order in the readings panel; the home page shows the first HOME_READINGS. */
export const HOME_READINGS = 6;

export const readings: Reading[] = [
  {
    id: "servicos",
    situation: "consumo",
    draft: true,
    slug: ["cobranca-indevida-e-servicos", "improper-charges-and-services", "cobros-indebidos-y-servicios"],
    text: [
      {
        title: "Telefonia, banco, plano de saúde, escola, luz e água: quando o serviço falha",
        summary: "Os problemas mais comuns com quem presta serviços todo mês e o que fazer antes de ir à Justiça.",
        paragraphs: [
          "Quase todo mundo já passou por isso: uma cobrança que não reconhece, um serviço cancelado que continua sendo cobrado, um atendimento que não resolve. O Código de Defesa do Consumidor vale para todas essas empresas, inclusive bancos, planos de saúde, escolas e concessionárias de serviços públicos.",
          "Cobrança indevida que já foi paga pode ser devolvida em dobro, com correção, salvo quando a empresa demonstra um engano justificável. Negativação por dívida que não existe ou que já foi paga costuma gerar também indenização por dano moral.",
          "O plano de saúde não pode negar atendimento de urgência ou emergência depois de 24 horas da contratação e, quando pedido, deve informar por escrito o motivo de negar um tratamento indicado pelo médico. Com essa resposta em mãos, muitas vezes é possível pedir ao juiz uma decisão rápida.",
          "Bancos respondem por fraudes feitas em nome do cliente, como empréstimos e descontos que ele não contratou. Escolas não podem reter documentos nem impedir provas por causa de mensalidade atrasada. Na luz, na água e no gás, o corte exige aviso prévio e não pode ser usado para cobrar contas antigas.",
          "O caminho costuma começar pelo protocolo na própria empresa, pela ouvidoria e pelos canais oficiais, como o consumidor.gov.br, o Procon e a agência reguladora do setor. Guarde números de protocolo, faturas e prints. Se nada resolver, o Juizado Especial Cível julga causas de até 40 salários mínimos de forma mais simples.",
        ],
      },
      {
        title: "Phone, bank, health plan, school, power and water: when the service fails",
        summary: "The most common problems with companies you pay every month, and what to do before going to court.",
        paragraphs: [
          "Almost everyone has been through it: a charge you do not recognize, a canceled service that is still billed, customer service that solves nothing. Brazil's Consumer Protection Code applies to all these companies, including banks, health plans, schools and public utilities.",
          "An improper charge that has already been paid can be refunded at double the amount, adjusted for inflation, unless the company shows a justifiable mistake. Being reported to credit bureaus for a debt that does not exist or was already paid also tends to lead to compensation for moral damages.",
          "A health plan cannot refuse urgent or emergency care once 24 hours have passed since signing up and, when asked, it must state in writing why it denied a treatment prescribed by the doctor. With that answer in hand, it is often possible to ask a judge for a quick decision.",
          "Banks are liable for fraud committed in a customer's name, such as loans and deductions the customer never agreed to. Schools cannot withhold documents or bar students from exams because of late tuition. For electricity, water and gas, a cut-off requires prior notice and cannot be used to collect old bills.",
          "The path usually starts with a complaint to the company itself, its ombudsman and official channels such as consumidor.gov.br, Procon and the sector's regulatory agency. Keep ticket numbers, bills and screenshots. If nothing works, the Small Claims Court handles cases of up to 40 minimum wages in a simpler way.",
        ],
      },
      {
        title: "Telefonía, banco, seguro de salud, escuela, luz y agua: cuando el servicio falla",
        summary: "Los problemas más comunes con las empresas que usted paga cada mes y qué hacer antes de ir a la justicia.",
        paragraphs: [
          "Casi todo el mundo lo ha vivido: un cobro que no reconoce, un servicio cancelado que se sigue cobrando, una atención que no resuelve nada. En Brasil, el Código de Defensa del Consumidor se aplica a todas esas empresas, incluidos bancos, seguros de salud, escuelas y concesionarias de servicios públicos.",
          "Un cobro indebido que ya fue pagado puede devolverse por el doble, actualizado, salvo que la empresa demuestre un error justificable. La inclusión en listas de morosos por una deuda que no existe o que ya fue pagada suele generar también una indemnización por daño moral.",
          "El seguro de salud no puede negar atención de urgencia o emergencia pasadas 24 horas de la contratación y, cuando se le pide, debe informar por escrito el motivo por el que negó un tratamiento indicado por el médico. Con esa respuesta, muchas veces es posible pedir al juez una decisión rápida.",
          "Los bancos responden por fraudes hechos en nombre del cliente, como préstamos y descuentos que no contrató. Las escuelas no pueden retener documentos ni impedir exámenes por una cuota atrasada. En la luz, el agua y el gas, el corte exige aviso previo y no puede usarse para cobrar facturas antiguas.",
          "El camino suele empezar por el reclamo ante la propia empresa, su defensoría del cliente y los canales oficiales, como consumidor.gov.br, el Procon y la agencia reguladora del sector. Guarde los números de reclamo, las facturas y las capturas de pantalla. Si nada funciona, el Juzgado Especial Civil resuelve causas de hasta 40 salarios mínimos de forma más sencilla.",
        ],
      },
    ],
  },
  {
    id: "demissao",
    situation: "trabalho",
    draft: true,
    slug: ["demissao-com-ou-sem-justa-causa", "dismissal-with-or-without-cause", "despido-con-o-sin-justa-causa"],
    text: [
      {
        title: "Demissão com ou sem justa causa: o que você deve receber",
        summary: "O que muda em cada tipo de saída, os prazos de pagamento e quando a justa causa pode ser revista.",
        paragraphs: [
          "Na demissão sem justa causa, a empresa deve pagar o saldo de salário, o aviso prévio, as férias vencidas e proporcionais com um terço, o décimo terceiro proporcional e a multa de 40% sobre o FGTS, que pode ser sacado. Quem cumpre os requisitos também tem direito ao seguro-desemprego.",
          "A justa causa é a punição mais grave do contrato de trabalho e só cabe nos casos previstos em lei, como falta grave, desonestidade ou abandono do emprego. Com ela, o trabalhador recebe apenas o saldo de salário e as férias vencidas com um terço. Perde o aviso prévio, a multa do FGTS, o saque e o seguro-desemprego.",
          "Por isso, a justa causa precisa ser bem provada pela empresa. Ela pode ser revista na Justiça quando a falta não foi tão grave, quando a punição demorou a ser aplicada depois do fato ou quando o trabalhador já tinha sido punido pela mesma falta. Revertida, a demissão passa a valer como sem justa causa, com todas as verbas.",
          "Existem ainda outros caminhos. No pedido de demissão, o trabalhador não saca o FGTS nem recebe a multa. No acordo entre as partes, recebe metade do aviso e da multa e saca até 80% do FGTS, sem seguro-desemprego. E quando é a empresa que comete a falta grave, como deixar de pagar salários, o trabalhador pode pedir a rescisão indireta.",
          "As verbas devem ser pagas em até 10 dias depois do fim do contrato. Quem quiser discutir valores tem até dois anos depois da saída para entrar com a ação, cobrando os últimos cinco anos. Antes de assinar qualquer acordo, vale conferir os cálculos com calma.",
        ],
      },
      {
        title: "Dismissal with or without cause: what you should receive",
        summary: "What changes with each type of departure, the payment deadlines and when a dismissal for cause can be reviewed.",
        paragraphs: [
          "In a dismissal without cause in Brazil, the employer must pay the remaining salary, notice pay, accrued and proportional vacation plus one third, the proportional thirteenth salary and a 40% penalty on the FGTS fund, which can then be withdrawn. Those who meet the requirements are also entitled to unemployment insurance.",
          "Dismissal for cause is the harshest penalty in an employment contract and only applies in the cases set out in law, such as serious misconduct, dishonesty or job abandonment. In that case, the worker receives only the remaining salary and accrued vacation plus one third. Notice pay, the FGTS penalty, the withdrawal and unemployment insurance are lost.",
          "That is why the employer must provide solid proof of the cause. It can be reviewed in court when the misconduct was not that serious, when the penalty came long after the fact or when the worker had already been punished for the same act. Once overturned, the dismissal counts as one without cause, with all amounts due.",
          "There are other paths too. When the worker resigns, there is no FGTS withdrawal or penalty. In a mutual agreement, the worker receives half of the notice pay and of the penalty and can withdraw up to 80% of the FGTS, without unemployment insurance. And when it is the employer who commits serious misconduct, such as failing to pay wages, the worker can ask for constructive dismissal.",
          "Severance must be paid within 10 days after the contract ends. Anyone who wants to dispute amounts has up to two years after leaving to file a claim, covering the last five years. Before signing any agreement, it is worth checking the calculations calmly.",
        ],
      },
      {
        title: "Despido con o sin justa causa: lo que usted debe recibir",
        summary: "Qué cambia en cada tipo de salida, los plazos de pago y cuándo la justa causa puede revisarse.",
        paragraphs: [
          "En Brasil, en el despido sin justa causa la empresa debe pagar el saldo de salario, el preaviso, las vacaciones vencidas y proporcionales con un tercio adicional, el decimotercer sueldo proporcional y una multa del 40% sobre el FGTS, que puede retirarse. Quien cumple los requisitos también tiene derecho al seguro de desempleo.",
          "La justa causa es la sanción más grave del contrato de trabajo y solo procede en los casos previstos en la ley, como falta grave, deshonestidad o abandono del empleo. Con ella, el trabajador recibe solo el saldo de salario y las vacaciones vencidas con un tercio adicional. Pierde el preaviso, la multa del FGTS, el retiro y el seguro de desempleo.",
          "Por eso la empresa debe probar bien la justa causa. Puede revisarse en la justicia cuando la falta no fue tan grave, cuando la sanción tardó en aplicarse después del hecho o cuando el trabajador ya había sido sancionado por la misma falta. Si se revierte, el despido pasa a considerarse sin justa causa, con todos los pagos.",
          "Existen otros caminos. En la renuncia, el trabajador no retira el FGTS ni recibe la multa. En el acuerdo entre las partes, recibe la mitad del preaviso y de la multa y retira hasta el 80% del FGTS, sin seguro de desempleo. Y cuando es la empresa la que comete la falta grave, como dejar de pagar los salarios, el trabajador puede pedir el despido indirecto.",
          "Los pagos deben hacerse en un plazo de 10 días desde el fin del contrato. Quien quiera discutir valores tiene hasta dos años después de la salida para presentar la demanda, reclamando los últimos cinco años. Antes de firmar cualquier acuerdo, conviene revisar los cálculos con calma.",
        ],
      },
    ],
  },
  {
    id: "flagrante",
    situation: "penal",
    draft: true,
    slug: ["prisao-em-flagrante-e-audiencia-de-custodia", "arrest-and-custody-hearing", "detencion-en-flagrante-y-audiencia-de-custodia"],
    text: [
      {
        title: "Prisão em flagrante: da delegacia à audiência de custódia",
        summary: "Os direitos de quem é preso, o que acontece nas primeiras 24 horas e como a família pode ajudar.",
        paragraphs: [
          "Quando alguém é preso em flagrante, é levado à delegacia, onde o delegado ouve quem fez a prisão, as testemunhas e a pessoa presa, e decide se lavra o auto de prisão. É um momento decisivo, e o que for dito ali pode pesar em todo o processo.",
          "A pessoa presa tem direito de ficar em silêncio, sem que isso seja usado contra ela, de falar com um advogado e de ter a família avisada. O advogado pode acompanhar o depoimento na delegacia. Não é preciso assinar nada sem ler, nem dar uma versão dos fatos antes de receber orientação.",
          "A prisão deve ser comunicada imediatamente ao juiz, ao Ministério Público e à família, e em até 24 horas a pessoa recebe a nota de culpa, que diz por que está presa. Nos crimes com pena máxima de até quatro anos, o próprio delegado pode arbitrar fiança.",
          "Em até 24 horas, a pessoa deve ser apresentada a um juiz na audiência de custódia. Ali não se discute se ela é culpada. O juiz verifica se a prisão foi legal e se houve maus-tratos, e decide entre soltar, conceder liberdade provisória, com ou sem fiança e outras medidas, ou manter a prisão preventiva.",
          "É na custódia que a defesa mostra que a pessoa tem endereço fixo, trabalho e família, e que pode responder ao processo em liberdade. Por isso a família ajuda muito reunindo logo comprovante de residência, carteira de trabalho ou declaração do empregador e documentos de saúde, se for o caso.",
        ],
      },
      {
        title: "Arrest in the act: from the police station to the custody hearing",
        summary: "The rights of the person arrested, what happens in the first 24 hours and how the family can help.",
        paragraphs: [
          "When someone is arrested in the act in Brazil, they are taken to the police station, where the chief of police hears the arresting officer, the witnesses and the person arrested, and decides whether to formalize the arrest. It is a decisive moment, and what is said there can weigh on the entire case.",
          "The person arrested has the right to remain silent, without it being used against them, to speak with a lawyer and to have their family notified. The lawyer can attend the statement at the police station. There is no need to sign anything without reading it, or to give an account of the facts before receiving advice.",
          "The arrest must be reported immediately to the judge, the public prosecutor and the family, and within 24 hours the person receives a written note stating why they are being held. For crimes with a maximum sentence of up to four years, the chief of police can set bail.",
          "Within 24 hours, the person must be brought before a judge at the custody hearing. Guilt is not discussed there. The judge checks whether the arrest was lawful and whether there was any mistreatment, and decides whether to release the person, grant provisional release, with or without bail and other conditions, or order pretrial detention.",
          "At the custody hearing, the defense shows that the person has a fixed address, a job and a family, and can respond to the charges while at liberty. That is why the family helps a great deal by quickly gathering proof of address, the employment record booklet or a letter from the employer and health documents, if applicable.",
        ],
      },
      {
        title: "Detención en flagrante: de la comisaría a la audiencia de custodia",
        summary: "Los derechos de quien es detenido, qué pasa en las primeras 24 horas y cómo puede ayudar la familia.",
        paragraphs: [
          "Cuando alguien es detenido en flagrante en Brasil, lo llevan a la comisaría, donde el delegado escucha a quien hizo la detención, a los testigos y a la persona detenida, y decide si formaliza el acta de detención. Es un momento decisivo, y lo que se diga allí puede pesar en todo el proceso.",
          "La persona detenida tiene derecho a guardar silencio, sin que eso se use en su contra, a hablar con un abogado y a que se avise a su familia. El abogado puede acompañar la declaración en la comisaría. No es necesario firmar nada sin leerlo, ni dar una versión de los hechos antes de recibir orientación.",
          "La detención debe comunicarse de inmediato al juez, al Ministerio Público y a la familia, y dentro de las 24 horas la persona recibe la nota de culpa, que indica por qué está detenida. En los delitos con pena máxima de hasta cuatro años, el propio delegado puede fijar una fianza.",
          "Dentro de las 24 horas, la persona debe ser presentada ante un juez en la audiencia de custodia. Allí no se discute si es culpable. El juez verifica si la detención fue legal y si hubo malos tratos, y decide entre liberarla, conceder la libertad provisional, con o sin fianza y otras medidas, o mantener la prisión preventiva.",
          "En la audiencia de custodia la defensa muestra que la persona tiene domicilio fijo, trabajo y familia, y que puede responder al proceso en libertad. Por eso la familia ayuda mucho reuniendo cuanto antes un comprobante de domicilio, la libreta de trabajo o una constancia del empleador y documentos de salud, si corresponde.",
        ],
      },
    ],
  },
  {
    id: "redes",
    situation: "digital",
    draft: true,
    slug: ["ataques-golpes-e-contas-invadidas", "attacks-scams-and-hacked-accounts", "ataques-estafas-y-cuentas-invadidas"],
    text: [
      {
        title: "Ataque nas redes, conta invadida ou golpe: o que fazer primeiro",
        summary: "Como guardar as provas, pedir a remoção de conteúdo, recuperar o acesso e agir depois de um golpe.",
        paragraphs: [
          "O primeiro passo é preservar as provas, antes que o conteúdo seja apagado. Faça prints que mostrem a data, o endereço da página e o nome do perfil, e salve os links. Quando o caso é grave, a ata notarial, feita em cartório, dá às provas uma força maior.",
          "Ofensas, ameaças e exposição podem gerar indenização por danos morais e, em muitos casos, são crimes, como calúnia, difamação e injúria. Nesses crimes, a vítima tem seis meses, contados de quando descobre quem é o autor, para apresentar a queixa. Mesmo um perfil falso ou anônimo pode ser identificado: o juiz pode mandar a plataforma entregar os dados de acesso, e as plataformas só são obrigadas a guardá-los por seis meses, por isso vale agir cedo.",
          "Comece pelos canais de denúncia da própria plataforma. Se o conteúdo não sair, o juiz pode mandar retirá-lo, muitas vezes com urgência. Fotos e vídeos íntimos divulgados sem autorização devem ser retirados a partir do simples pedido da vítima.",
          "Para recuperar uma conta invadida, use primeiro os canais oficiais da plataforma e avise seus contatos de que a conta não está com você. Se a recuperação não vier e a conta for importante, para o trabalho ou para a renda, é possível pedir ao juiz que mande a plataforma devolver o acesso.",
          "Depois de um golpe com Pix, avise o seu banco imediatamente e peça a devolução pelo mecanismo especial do Banco Central, que permite bloquear o dinheiro na conta de quem recebeu. Registre o boletim de ocorrência. Quando a fraude acontece por uma falha de segurança do banco, ele pode ser obrigado a ressarcir o prejuízo.",
        ],
      },
      {
        title: "An online attack, a hacked account or a scam: what to do first",
        summary: "How to keep the evidence, have content removed, recover access and act after a scam.",
        paragraphs: [
          "The first step is to preserve the evidence before the content is deleted. Take screenshots that show the date, the page address and the profile name, and save the links. In serious cases, a notarial record made at a notary office gives the evidence greater weight.",
          "Insults, threats and exposure can lead to compensation for moral damages and are often crimes under Brazilian law, such as slander, defamation and insult. For these crimes, the victim has six months from discovering who the author is to file a complaint. Even a fake or anonymous profile can be identified: a judge can order the platform to hand over the access data, and platforms are only required to keep it for six months, so it is best to act early.",
          "Start with the platform's own reporting channels. If the content stays up, a judge can order its removal, often urgently. Intimate photos and videos shared without consent must be taken down upon the victim's request alone.",
          "To recover a hacked account, use the platform's official channels first and warn your contacts that the account is not in your hands. If recovery does not come and the account matters, for work or income, it is possible to ask a judge to order the platform to restore access.",
          "After a Pix scam, notify your bank immediately and request a refund through the Central Bank's special mechanism, which allows the money to be blocked in the recipient's account. File a police report. When the fraud happens because of a security failure by the bank, the bank may be required to cover the loss.",
        ],
      },
      {
        title: "Ataque en las redes, cuenta hackeada o estafa: qué hacer primero",
        summary: "Cómo guardar las pruebas, pedir que se retire el contenido, recuperar el acceso y actuar después de una estafa.",
        paragraphs: [
          "El primer paso es preservar las pruebas antes de que el contenido sea borrado. Haga capturas de pantalla que muestren la fecha, la dirección de la página y el nombre del perfil, y guarde los enlaces. En los casos graves, el acta notarial, hecha ante notario, da a las pruebas una fuerza mayor.",
          "Las ofensas, amenazas y exposiciones pueden generar una indemnización por daño moral y, en muchos casos, son delitos según la ley brasileña, como calumnia, difamación e injuria. En esos delitos, la víctima tiene seis meses, contados desde que descubre quién es el autor, para presentar la querella. Incluso un perfil falso o anónimo puede identificarse: el juez puede ordenar a la plataforma que entregue los datos de acceso, y las plataformas solo están obligadas a guardarlos durante seis meses, por lo que conviene actuar pronto.",
          "Empiece por los canales de denuncia de la propia plataforma. Si el contenido no se retira, el juez puede ordenar que se elimine, muchas veces con urgencia. Las fotos y videos íntimos divulgados sin autorización deben retirarse con la simple solicitud de la víctima.",
          "Para recuperar una cuenta hackeada, use primero los canales oficiales de la plataforma y avise a sus contactos de que la cuenta no está en sus manos. Si la recuperación no llega y la cuenta es importante, para el trabajo o los ingresos, se puede pedir al juez que ordene a la plataforma devolver el acceso.",
          "Después de una estafa con Pix, avise a su banco de inmediato y pida la devolución por el mecanismo especial del Banco Central, que permite bloquear el dinero en la cuenta de quien lo recibió. Haga la denuncia policial. Cuando el fraude ocurre por una falla de seguridad del banco, este puede estar obligado a cubrir el perjuicio.",
        ],
      },
    ],
  },
  {
    id: "inquilino",
    situation: "imovel",
    draft: true,
    slug: ["direitos-do-inquilino", "tenant-rights", "derechos-del-inquilino"],
    text: [
      {
        title: "Sou inquilino: o que é meu e o que é do dono do imóvel",
        summary: "Reparos, condomínio, garantia, multa para sair antes e como devolver o imóvel sem dor de cabeça.",
        paragraphs: [
          "A Lei do Inquilinato divide bem as responsabilidades. O dono entrega o imóvel em condições de uso e responde pelos problemas estruturais e pelos defeitos que já existiam. O inquilino cuida do desgaste do dia a dia e devolve o imóvel como recebeu, salvo o desgaste natural do uso.",
          "No condomínio, as despesas do dia a dia, como limpeza, portaria e consumo comum, ficam com o inquilino. As despesas extraordinárias, como obras na estrutura do prédio, pintura da fachada e fundo de reserva, são do proprietário.",
          "O contrato só pode exigir uma garantia: fiador, caução de até três aluguéis, seguro-fiança ou outra prevista em lei. Pedir duas ao mesmo tempo não é permitido. Quem sai antes do fim do prazo paga multa proporcional ao tempo que falta, e fica dispensado dela se for transferido pelo empregador para outra cidade, avisando com 30 dias.",
          "Se o imóvel for colocado à venda, o inquilino tem preferência para comprar nas mesmas condições oferecidas a terceiros. E o dono não pode trocar a fechadura, cortar água ou luz nem retirar os móveis para forçar a saída: a retomada só acontece por acordo ou por ordem do juiz.",
          "Na entrada e na saída, faça a vistoria por escrito e com fotos datadas. Ela é a melhor prova para receber a caução de volta e evitar cobranças por danos que você não causou.",
        ],
      },
      {
        title: "I'm a tenant: what falls to me and what falls to the landlord",
        summary: "Repairs, condominium fees, guarantees, the penalty for leaving early and how to return the property without trouble.",
        paragraphs: [
          "Brazil's Tenancy Law divides responsibilities clearly. The owner hands over the property fit for use and is responsible for structural problems and defects that already existed. The tenant takes care of everyday wear and returns the property as received, except for natural wear from use.",
          "In a condominium, everyday expenses such as cleaning, the front desk and shared utilities are paid by the tenant. Extraordinary expenses, such as structural work on the building, painting the facade and the reserve fund, are paid by the owner.",
          "The lease can require only one guarantee: a guarantor, a deposit of up to three months' rent, rental guarantee insurance or another form set out in law. Asking for two at the same time is not allowed. A tenant who leaves before the end of the term pays a penalty proportional to the time remaining, and is exempt if transferred by the employer to another city, with 30 days' notice.",
          "If the property is put up for sale, the tenant has the right of first refusal on the same terms offered to others. And the owner cannot change the locks, cut off water or power or remove furniture to force the tenant out: the property is taken back only by agreement or by court order.",
          "When moving in and moving out, record the inspection in writing with dated photos. It is the best evidence for getting the deposit back and avoiding charges for damage you did not cause.",
        ],
      },
      {
        title: "Soy inquilino: qué me toca a mí y qué le toca al propietario",
        summary: "Reparaciones, gastos de condominio, garantía, multa por salir antes y cómo devolver el inmueble sin problemas.",
        paragraphs: [
          "La Ley de Alquileres de Brasil divide bien las responsabilidades. El propietario entrega el inmueble en condiciones de uso y responde por los problemas estructurales y por los defectos que ya existían. El inquilino se ocupa del desgaste del día a día y devuelve el inmueble como lo recibió, salvo el desgaste natural del uso.",
          "En el condominio, los gastos del día a día, como limpieza, portería y consumos comunes, corren por cuenta del inquilino. Los gastos extraordinarios, como obras en la estructura del edificio, pintura de la fachada y fondo de reserva, son del propietario.",
          "El contrato solo puede exigir una garantía: fiador, depósito de hasta tres meses de alquiler, seguro de fianza u otra prevista en la ley. No se permite pedir dos al mismo tiempo. Quien sale antes del fin del plazo paga una multa proporcional al tiempo que falta, y queda exento si su empleador lo traslada a otra ciudad, avisando con 30 días de anticipación.",
          "Si el inmueble se pone a la venta, el inquilino tiene preferencia para comprarlo en las mismas condiciones ofrecidas a terceros. Y el propietario no puede cambiar la cerradura, cortar el agua o la luz ni retirar los muebles para forzar la salida: el inmueble solo se recupera por acuerdo o por orden judicial.",
          "Al entrar y al salir, haga la inspección por escrito y con fotos fechadas. Es la mejor prueba para recuperar el depósito y evitar cobros por daños que usted no causó.",
        ],
      },
    ],
  },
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
          "Since 2014, shared custody has been the rule in Brazil when both parents are able to care for the children. Many people think this means half the time with each parent. That's not quite right.",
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
    id: "transito",
    situation: "transito",
    draft: true,
    slug: ["batida-multa-e-carteira", "collisions-fines-and-licenses", "choques-multas-y-licencia"],
    text: [
      {
        title: "Batida, moto no corredor, multa e carteira suspensa: o que fazer",
        summary: "Como agir depois de uma colisão, o que a lei diz sobre o corredor e como se defender de multas, suspensão e cassação.",
        paragraphs: [
          "Depois de uma batida, se houver feridos, chame o socorro e não mexa nas vítimas. Fotografe a posição dos veículos, as placas, os danos e a sinalização, anote os dados de testemunhas e registre o boletim de ocorrência. Não assine confissão de culpa no local. Quem causou o acidente paga o conserto, os gastos médicos, os dias sem trabalhar e, em casos de lesão, os danos morais e estéticos.",
          "Em colisões na traseira, presume-se que a culpa é de quem bateu atrás, porque devia manter distância. Essa presunção pode ser afastada com provas, como uma freada brusca e sem motivo ou uma marcha à ré.",
          "O corredor entre as faixas não existe na lei. O Código de Trânsito chegou a ter um artigo proibindo a moto de passar entre os carros, mas ele foi vetado, e nenhuma regra própria veio depois. Por isso, em um acidente ali, pesa saber quem respeitou as regras gerais: a moto com velocidade compatível e distância lateral segura, o carro que mudou de faixa sinalizando e olhando o retrovisor. Muitas vezes a culpa é dividida.",
          "Toda multa pode ser contestada. A notificação da autuação precisa ser enviada em até 30 dias, ou o auto deve ser arquivado. Depois vêm a defesa prévia, o recurso à JARI e o recurso ao Conselho Estadual de Trânsito, cada um com o seu prazo. Se outra pessoa dirigia, é possível indicar o condutor dentro do prazo da notificação.",
          "A carteira é suspensa quando a pessoa soma 20 pontos em 12 meses, se tiver duas ou mais infrações gravíssimas; 30 pontos, se tiver uma; ou 40 pontos, se não tiver nenhuma. Algumas infrações suspendem diretamente, como dirigir depois de beber ou recusar o bafômetro. A cassação vem, entre outros casos, quando a pessoa dirige com a carteira suspensa, e obriga a esperar dois anos e refazer os exames. Em todos esses processos há defesa, e ela precisa ser feita no prazo.",
        ],
      },
      {
        title: "Collisions, lane splitting, fines and a suspended license: what to do",
        summary: "How to act after a collision, what the law says about lane splitting and how to defend yourself against fines, suspension and revocation.",
        paragraphs: [
          "After a collision, if anyone is hurt, call for help and do not move the injured. Photograph the position of the vehicles, the plates, the damage and the signs, take down witnesses' details and file a police report. Do not sign an admission of fault at the scene. Whoever caused the accident pays for the repairs, medical expenses, days off work and, in cases of injury, moral and aesthetic damages.",
          "In rear-end collisions, the driver who hit from behind is presumed to be at fault, because they should have kept their distance. This presumption can be overturned with evidence, such as sudden braking for no reason or reversing.",
          "Lane splitting does not exist in Brazilian law. The Traffic Code once had an article banning motorcycles from riding between cars, but it was vetoed, and no specific rule came afterwards. So in an accident there, what matters is who followed the general rules: the motorcycle at a compatible speed and a safe lateral distance, the car that changed lanes after signaling and checking the mirror. Fault is often shared.",
          "Every fine can be challenged. The notice of the violation must be sent within 30 days, or the record must be dismissed. Then come the preliminary defense, the appeal to the JARI board and the appeal to the State Traffic Council, each with its own deadline. If someone else was driving, the actual driver can be named within the deadline in the notice.",
          "A license is suspended when the driver reaches 20 points in 12 months with two or more very serious violations, 30 points with one, or 40 points with none. Some violations lead directly to suspension, such as driving after drinking or refusing the breathalyzer. Revocation comes, among other cases, when someone drives with a suspended license, and requires waiting two years and retaking the exams. All these proceedings allow a defense, and it must be filed on time.",
        ],
      },
      {
        title: "Choque, moto entre carriles, multas y licencia suspendida: qué hacer",
        summary: "Cómo actuar después de un choque, qué dice la ley sobre la circulación entre carriles y cómo defenderse de multas, suspensión y cancelación.",
        paragraphs: [
          "Después de un choque, si hay heridos, llame a emergencias y no mueva a las víctimas. Fotografíe la posición de los vehículos, las placas, los daños y la señalización, anote los datos de los testigos y haga la denuncia policial. No firme una confesión de culpa en el lugar. Quien causó el accidente paga la reparación, los gastos médicos, los días sin trabajar y, en casos de lesión, el daño moral y estético.",
          "En los choques por detrás, se presume que la culpa es de quien golpeó desde atrás, porque debía mantener la distancia. Esa presunción puede descartarse con pruebas, como un frenazo brusco y sin motivo o una marcha atrás.",
          "La circulación entre carriles no existe en la ley brasileña. El Código de Tránsito llegó a tener un artículo que prohibía a las motos pasar entre los autos, pero fue vetado, y después no vino ninguna regla propia. Por eso, en un accidente allí, importa saber quién respetó las reglas generales: la moto a una velocidad compatible y con una distancia lateral segura, el auto que cambió de carril señalizando y mirando el espejo. Muchas veces la culpa se reparte.",
          "Toda multa puede impugnarse. La notificación de la infracción debe enviarse en un plazo de 30 días, o el acta debe archivarse. Después vienen la defensa previa, el recurso ante la JARI y el recurso ante el Consejo Estatal de Tránsito, cada uno con su plazo. Si otra persona conducía, se puede indicar al conductor dentro del plazo de la notificación.",
          "La licencia se suspende cuando la persona suma 20 puntos en 12 meses, si tiene dos o más infracciones gravísimas; 30 puntos, si tiene una; o 40 puntos, si no tiene ninguna. Algunas infracciones suspenden directamente, como conducir después de beber o negarse al alcoholímetro. La cancelación llega, entre otros casos, cuando la persona conduce con la licencia suspendida, y obliga a esperar dos años y repetir los exámenes. En todos estos procesos hay defensa, y debe presentarse a tiempo.",
        ],
      },
    ],
  },
  {
    id: "animais",
    situation: "animais",
    draft: true,
    slug: ["animais-ataques-maus-tratos-e-veterinarios", "animals-attacks-cruelty-and-vets", "animales-ataques-maltrato-y-veterinarios"],
    text: [
      {
        title: "Mordida, maus-tratos ou erro no veterinário: o que a lei diz sobre os animais",
        summary: "Quem responde quando um animal ataca, como denunciar maus-tratos e o que fazer quando um serviço ou um veterinário falha.",
        paragraphs: [
          "Quando um animal ataca uma pessoa ou outro animal, o dono responde pelos danos, mesmo que não tenha tido a intenção. Só deixa de responder se provar que a culpa foi da própria vítima ou de um fato que não podia evitar. Despesas médicas, dias sem trabalhar e danos morais entram na conta.",
          "Maltratar animais é crime: abandonar, ferir, deixar sem comida ou água, manter preso em condições cruéis. Quando a vítima é um cão ou um gato, a pena é de dois a cinco anos de reclusão, além de multa e da proibição de ter a guarda de animais. A denúncia pode ser feita na delegacia, na polícia ambiental ou no Ministério Público, de preferência com fotos, vídeos e testemunhas.",
          "Pet shops, hotéis e serviços de banho e tosa respondem pelos danos que o animal sofrer enquanto está aos cuidados deles, como ferimentos, fugas e mortes, independentemente de culpa. Com veterinários, é preciso mostrar que houve erro ou negligência; as clínicas respondem pela estrutura e pelos serviços que oferecem. O tutor tem direito a pedir o prontuário completo e pode também levar o caso ao Conselho Regional de Medicina Veterinária.",
          "A Justiça reconhece que a perda de um animal de estimação causa sofrimento real, e por isso costuma admitir indenização por dano moral, além do reembolso dos gastos. No condomínio, a convenção não pode proibir animais de forma genérica: só se pode restringir quando há risco, sujeira ou barulho de verdade.",
        ],
      },
      {
        title: "A bite, cruelty or a vet's mistake: what the law says about animals",
        summary: "Who is liable when an animal attacks, how to report cruelty and what to do when a pet service or a vet fails.",
        paragraphs: [
          "When an animal attacks a person or another animal, Brazilian law makes the owner liable for the damage, even without any intent. The owner is only exempt by proving that the victim was at fault or that the event could not be avoided. Medical expenses, days off work and moral damages are all taken into account.",
          "Animal cruelty is a crime: abandoning, injuring, leaving without food or water, keeping an animal confined in cruel conditions. When the victim is a dog or a cat, the penalty is two to five years in prison, plus a fine and a ban on keeping animals. A report can be filed with the police, the environmental police or the public prosecutor, ideally with photos, videos and witnesses.",
          "Pet shops, pet hotels and grooming services are liable for harm the animal suffers in their care, such as injuries, escapes and deaths, regardless of fault. With vets, it must be shown that there was an error or negligence; clinics are liable for their facilities and the services they offer. The owner has the right to request the full medical record and can also take the case to the Regional Council of Veterinary Medicine.",
          "Brazilian courts recognize that losing a pet causes real suffering, and therefore tend to allow compensation for moral damages in addition to reimbursement of expenses. In a condominium, the bylaws cannot ban animals in general: restrictions are only allowed when there is a real risk, dirt or noise.",
        ],
      },
      {
        title: "Mordedura, maltrato o error del veterinario: lo que dice la ley sobre los animales",
        summary: "Quién responde cuando un animal ataca, cómo denunciar el maltrato y qué hacer cuando un servicio o un veterinario falla.",
        paragraphs: [
          "Cuando un animal ataca a una persona o a otro animal, según la ley brasileña el dueño responde por los daños, aunque no haya tenido la intención. Solo queda exento si prueba que la culpa fue de la propia víctima o de un hecho que no podía evitar. Los gastos médicos, los días sin trabajar y el daño moral entran en la cuenta.",
          "Maltratar animales es delito: abandonar, herir, dejar sin comida ni agua, mantener encerrado en condiciones crueles. Cuando la víctima es un perro o un gato, la pena es de dos a cinco años de prisión, además de multa y de la prohibición de tener la custodia de animales. La denuncia puede hacerse en la comisaría, ante la policía ambiental o ante el Ministerio Público, de preferencia con fotos, videos y testigos.",
          "Las tiendas de mascotas, los hoteles y los servicios de baño y peluquería responden por los daños que el animal sufra mientras está a su cuidado, como heridas, fugas y muertes, independientemente de la culpa. Con los veterinarios, hay que demostrar que hubo error o negligencia; las clínicas responden por su estructura y por los servicios que ofrecen. El dueño tiene derecho a pedir la historia clínica completa y también puede llevar el caso al Consejo Regional de Medicina Veterinaria.",
          "La justicia brasileña reconoce que la pérdida de una mascota causa un sufrimiento real, y por eso suele admitir una indemnización por daño moral, además del reembolso de los gastos. En el condominio, el reglamento no puede prohibir los animales de forma genérica: solo se pueden restringir cuando hay un riesgo, suciedad o ruido reales.",
        ],
      },
    ],
  },
  {
    id: "servicos-pet",
    situation: "animais",
    draft: true,
    slug: ["servicos-para-pets-responsabilidades", "pet-services-responsibilities", "servicios-para-mascotas-responsabilidades"],
    text: [
      {
        title: "Dog walker, pet sitter, banho e tosa: o que cabe a quem cuida e o que cabe ao tutor",
        summary: "As responsabilidades de cada lado quando o animal fica aos cuidados de outra pessoa, e como um bom combinado evita conflitos.",
        paragraphs: [
          "Quando alguém leva o seu animal para passear, hospeda, dá banho ou adestra, nasce um contrato de prestação de serviço, mesmo que nada tenha sido escrito. O Código de Defesa do Consumidor vale para essa relação, e cada lado tem deveres.",
          "Quem presta o serviço responde pelos danos que o animal sofrer enquanto está sob seus cuidados, como fugas, ferimentos e intoxicações, independentemente de culpa. Só deixa de responder se provar que o problema foi causado pelo próprio tutor, por exemplo com uma informação falsa ou omitida. Pelo que o animal causar a terceiros durante o passeio, como uma mordida, a pessoa ferida pode cobrar tanto do tutor quanto de quem estava com o animal, que depois acertam as contas entre si.",
          "O tutor também tem deveres. Precisa contar com sinceridade como é o temperamento do animal, se ele já mordeu, se costuma fugir, se tem alguma doença ou alergia, e manter as vacinas em dia. Deve entregar coleira, guia e equipamentos em bom estado e pagar o combinado. Quem esconde que o animal é agressivo pode responder pelos danos que isso causar, inclusive os sofridos por quem prestava o serviço.",
          "Para os dois lados, o melhor é deixar tudo por escrito: uma ficha do animal, as regras do passeio ou da hospedagem, o que fazer numa emergência, a autorização para levar ao veterinário e quem paga por isso, além das regras de cancelamento e atraso. Fotos na entrega e na devolução ajudam a resolver dúvidas sobre o estado do animal.",
          "Se algo der errado, avise a outra parte na hora, procure atendimento veterinário e guarde notas, laudos e mensagens. Muitos conflitos se resolvem com uma conversa bem documentada; quando não, são essas provas que fazem a diferença.",
        ],
      },
      {
        title: "Dog walkers, pet sitters and grooming: what falls to the carer and what falls to the owner",
        summary: "Each side's responsibilities when an animal is left in someone else's care, and how a good agreement prevents conflicts.",
        paragraphs: [
          "When someone walks, boards, bathes or trains your animal, a service contract is formed, even if nothing was written down. Brazil's Consumer Protection Code applies to this relationship, and each side has duties.",
          "The service provider is liable for harm the animal suffers while in their care, such as escapes, injuries and poisoning, regardless of fault. They are only exempt by proving that the problem was caused by the owner, for example through false or omitted information. For harm the animal causes to others during a walk, such as a bite, the injured person can claim from both the owner and whoever was holding the animal, who then settle accounts between themselves.",
          "The owner has duties too. They must be honest about the animal's temperament, whether it has bitten before, whether it tends to run away, whether it has any illness or allergy, and keep its vaccinations up to date. They must provide a collar, leash and equipment in good condition and pay what was agreed. An owner who hides that the animal is aggressive may be liable for the harm this causes, including harm suffered by the person providing the service.",
          "For both sides, it is best to put everything in writing: an animal profile, the rules for walks or boarding, what to do in an emergency, authorization to take the animal to the vet and who pays for it, plus the rules on cancellations and delays. Photos at drop-off and pick-up help settle questions about the animal's condition.",
          "If something goes wrong, tell the other side right away, get veterinary care and keep invoices, reports and messages. Many conflicts are solved with a well-documented conversation; when they are not, that evidence makes the difference.",
        ],
      },
      {
        title: "Paseador, cuidador de mascotas, baño y peluquería: lo que le toca a quien cuida y lo que le toca al dueño",
        summary: "Las responsabilidades de cada parte cuando el animal queda al cuidado de otra persona, y cómo un buen acuerdo evita conflictos.",
        paragraphs: [
          "Cuando alguien pasea, hospeda, baña o adiestra a su animal, nace un contrato de prestación de servicios, aunque no se haya escrito nada. En Brasil, el Código de Defensa del Consumidor se aplica a esta relación, y cada parte tiene deberes.",
          "Quien presta el servicio responde por los daños que el animal sufra mientras está a su cuidado, como fugas, heridas e intoxicaciones, independientemente de la culpa. Solo queda exento si prueba que el problema lo causó el propio dueño, por ejemplo con una información falsa u omitida. Por lo que el animal cause a terceros durante el paseo, como una mordedura, la persona herida puede reclamar tanto al dueño como a quien estaba con el animal, que después ajustan cuentas entre sí.",
          "El dueño también tiene deberes. Debe contar con sinceridad cómo es el temperamento del animal, si ya mordió, si suele escaparse, si tiene alguna enfermedad o alergia, y mantener las vacunas al día. Debe entregar collar, correa y equipos en buen estado y pagar lo acordado. Quien oculta que el animal es agresivo puede responder por los daños que eso cause, incluso los sufridos por quien prestaba el servicio.",
          "Para ambas partes, lo mejor es dejar todo por escrito: una ficha del animal, las reglas del paseo o del hospedaje, qué hacer en una emergencia, la autorización para llevarlo al veterinario y quién paga, además de las reglas de cancelación y retraso. Las fotos en la entrega y en la devolución ayudan a resolver dudas sobre el estado del animal.",
          "Si algo sale mal, avise a la otra parte enseguida, busque atención veterinaria y guarde facturas, informes y mensajes. Muchos conflictos se resuelven con una conversación bien documentada; cuando no, esas pruebas marcan la diferencia.",
        ],
      },
    ],
  },
  {
    id: "locador",
    situation: "imovel",
    draft: true,
    slug: ["direitos-do-locador", "landlord-rights", "derechos-del-propietario"],
    text: [
      {
        title: "Aluguei meu imóvel: como receber e como retomar dentro da lei",
        summary: "Aluguel atrasado, despejo, reajuste e quando é possível pedir o imóvel de volta.",
        paragraphs: [
          "Um bom contrato é a primeira proteção de quem aluga. Ele deve trazer o valor, o índice e a data do reajuste, a garantia escolhida, quem paga cada despesa e uma vistoria detalhada, com fotos, assinada pelas duas partes.",
          "Com o aluguel atrasado, o caminho é a ação de despejo por falta de pagamento, que pode vir junto com a cobrança dos valores. Quando o contrato não tem nenhuma garantia, o juiz pode mandar desocupar o imóvel em 15 dias logo no início, mediante uma caução. O inquilino pode evitar o despejo pagando tudo o que deve, com os acréscimos, no prazo que a lei dá.",
          "O proprietário não pode retomar o imóvel por conta própria. Trocar a fechadura, cortar serviços ou retirar os pertences do inquilino é proibido e pode gerar indenização e até responsabilidade criminal. Toda retomada passa por acordo ou por decisão judicial.",
          "Na locação residencial, durante o prazo do contrato o dono não pode pedir o imóvel de volta sem motivo. Nos contratos de 30 meses ou mais, ao fim do prazo é possível pedir a desocupação sem precisar justificar. Nos contratos mais curtos, a retomada depende de motivos previstos em lei, como o uso próprio ou de um familiar, ou de o contrato ter completado cinco anos.",
          "O aluguel é reajustado uma vez por ano pelo índice do contrato. Se o valor ficar muito distante do mercado, depois de três anos de contrato ou do último acordo qualquer das partes pode pedir a revisão na Justiça.",
        ],
      },
      {
        title: "I rented out my property: how to get paid and how to take it back lawfully",
        summary: "Late rent, eviction, rent adjustments and when you can ask for the property back.",
        paragraphs: [
          "A good lease is a landlord's first protection. It should state the rent, the adjustment index and date, the chosen guarantee, who pays each expense and a detailed inspection report with photos, signed by both parties.",
          "When rent is late, the path is an eviction claim for non-payment, which can be combined with collecting the amounts due. When the lease has no guarantee at all, the judge can order the property vacated within 15 days at the very start, provided the landlord posts a bond. The tenant can avoid eviction by paying everything owed, plus interest and charges, within the deadline set by law.",
          "The owner cannot take the property back on their own. Changing the locks, cutting off services or removing the tenant's belongings is forbidden and may lead to compensation and even criminal liability. Every repossession goes through an agreement or a court decision.",
          "In a residential lease, the owner cannot ask for the property back without reason during the term. In leases of 30 months or more, once the term ends it is possible to ask the tenant to leave without giving a reason. In shorter leases, taking it back depends on reasons set out in law, such as use by the owner or a family member, or the lease having lasted five years.",
          "Rent is adjusted once a year by the index in the lease. If it drifts far from market value, after three years of the lease or of the last agreement either party can ask a court to review it.",
        ],
      },
      {
        title: "Alquilé mi inmueble: cómo cobrar y cómo recuperarlo dentro de la ley",
        summary: "Alquiler atrasado, desalojo, reajuste y cuándo se puede pedir el inmueble de vuelta.",
        paragraphs: [
          "Un buen contrato es la primera protección de quien alquila. Debe indicar el valor, el índice y la fecha del reajuste, la garantía elegida, quién paga cada gasto y una inspección detallada, con fotos, firmada por las dos partes.",
          "Con el alquiler atrasado, el camino es la acción de desalojo por falta de pago, que puede sumarse al cobro de los montos adeudados. Cuando el contrato no tiene ninguna garantía, el juez puede ordenar desocupar el inmueble en 15 días al inicio del proceso, mediante una caución. El inquilino puede evitar el desalojo pagando todo lo que debe, con los recargos, en el plazo que fija la ley.",
          "El propietario no puede recuperar el inmueble por su cuenta. Cambiar la cerradura, cortar servicios o retirar las pertenencias del inquilino está prohibido y puede generar indemnización e incluso responsabilidad penal. Toda recuperación pasa por un acuerdo o por una decisión judicial.",
          "En el alquiler residencial, durante el plazo del contrato el propietario no puede pedir el inmueble sin motivo. En los contratos de 30 meses o más, al terminar el plazo se puede pedir la desocupación sin justificarla. En los contratos más cortos, la recuperación depende de motivos previstos en la ley, como el uso propio o de un familiar, o de que el contrato haya cumplido cinco años.",
          "El alquiler se reajusta una vez al año según el índice del contrato. Si el valor queda muy lejos del mercado, después de tres años de contrato o del último acuerdo cualquiera de las partes puede pedir su revisión en la justicia.",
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
        title: "The construction is behind schedule. What can you demand from the developer?",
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
  {
    id: "heranca-digital",
    situation: "digital",
    draft: true,
    slug: ["heranca-digital", "digital-inheritance", "herencia-digital"],
    text: [
      {
        title: "Herança digital: o que acontece com as contas de quem faleceu",
        summary: "Perfis, arquivos, moedas digitais e contas com dinheiro: o que entra no inventário e como se preparar.",
        paragraphs: [
          "Fotos, mensagens, perfis nas redes, arquivos na nuvem, criptomoedas, saldos em carteiras digitais e canais que geram renda. Quase todo mundo deixa hoje uma vida digital, e a lei brasileira ainda está se ajustando a ela.",
          "O que tem valor econômico, como criptomoedas, saldos, domínios e contas monetizadas, faz parte da herança e deve entrar no inventário como qualquer outro bem. O problema prático costuma ser encontrar esses bens e conseguir o acesso, porque senhas e chaves se perdem com a pessoa.",
          "Já os perfis e as mensagens pessoais envolvem a privacidade de quem faleceu e de quem conversou com ela. Muitas plataformas permitem transformar o perfil em memorial ou excluí-lo a pedido da família, mas raramente entregam o conteúdo. Quando há uma razão séria, é possível pedir ao juiz.",
          "A melhor forma de evitar problemas é deixar tudo organizado em vida. Algumas plataformas permitem indicar um contato de herança ou o que fazer com a conta depois de um tempo sem uso. E um testamento pode dizer quem cuida de cada conta, o que deve ser apagado e onde estão as informações de acesso aos bens digitais.",
        ],
      },
      {
        title: "Digital inheritance: what happens to the accounts of someone who has died",
        summary: "Profiles, files, digital currencies and accounts with money: what goes into the estate and how to prepare.",
        paragraphs: [
          "Photos, messages, social media profiles, cloud files, cryptocurrencies, digital wallet balances and channels that earn income. Almost everyone now leaves a digital life behind, and Brazilian law is still adjusting to it.",
          "Anything with economic value, such as cryptocurrencies, balances, domain names and monetized accounts, is part of the estate and must be included in probate like any other asset. The practical problem is usually finding these assets and gaining access, because passwords and keys are lost with the person.",
          "Personal profiles and messages, on the other hand, involve the privacy of the deceased and of the people who talked to them. Many platforms let the family turn the profile into a memorial or delete it, but they rarely hand over the content. When there is a serious reason, it is possible to ask a judge.",
          "The best way to avoid problems is to leave everything organized during one's lifetime. Some platforms let you name a legacy contact or decide what happens to the account after a period of inactivity. And a will can say who takes care of each account, what should be deleted and where the access information for digital assets is kept.",
        ],
      },
      {
        title: "Herencia digital: qué pasa con las cuentas de quien falleció",
        summary: "Perfiles, archivos, monedas digitales y cuentas con dinero: qué entra en el inventario y cómo prepararse.",
        paragraphs: [
          "Fotos, mensajes, perfiles en redes sociales, archivos en la nube, criptomonedas, saldos en billeteras digitales y canales que generan ingresos. Hoy casi todos dejan una vida digital, y la ley brasileña todavía se está ajustando a ella.",
          "Lo que tiene valor económico, como criptomonedas, saldos, dominios y cuentas monetizadas, forma parte de la herencia y debe incluirse en el inventario como cualquier otro bien. El problema práctico suele ser encontrar esos bienes y obtener el acceso, porque las contraseñas y las claves se pierden con la persona.",
          "En cambio, los perfiles y mensajes personales involucran la privacidad de quien falleció y de quienes conversaron con esa persona. Muchas plataformas permiten convertir el perfil en un memorial o eliminarlo a pedido de la familia, pero rara vez entregan el contenido. Cuando hay una razón seria, se puede pedir al juez.",
          "La mejor forma de evitar problemas es dejarlo todo organizado en vida. Algunas plataformas permiten indicar un contacto de legado o qué hacer con la cuenta después de un tiempo sin uso. Y un testamento puede indicar quién se ocupa de cada cuenta, qué debe borrarse y dónde está la información de acceso a los bienes digitales.",
        ],
      },
    ],
  },
];

/** Monthly advisory for people who work, alone or as a group (D-032). Order = order on the home page. */
export type AdvisoryIcon = "bike" | "store" | "building" | "monitor" | "stethoscope" | "care" | "dog" | "wrench";

export type AdvisoryText = {
  title: string;
  /** One line for the cards. */
  short: string;
  headline: string;
  risks: string[];
  covers: string[];
};

export type AdvisoryProfile = {
  id: string;
  icon: AdvisoryIcon;
  slug: Tr;
  /** Situations of the same subject: each links to the other. */
  situations: string[];
  text: Tr<AdvisoryText>;
};

export const advisoryProfiles: AdvisoryProfile[] = [
  {
    id: "entregadores",
    icon: "bike",
    slug: ["entregadores-e-motoristas", "delivery-riders-and-drivers", "repartidores-y-conductores"],
    situations: ["transito"],
    text: [
      {
        title: "Entregadores e motoristas de aplicativo",
        short: "Cliente que reclama, conta bloqueada, acidente na rua.",
        headline: "Quem trabalha na rua lida com clientes, plataformas e trânsito ao mesmo tempo.",
        risks: [
          "Cliente que acusa extravio, atraso ou dano no pedido",
          "Bloqueio ou desligamento da conta sem explicação",
          "Acidentes, multas e danos ao veículo",
          "Agressões, ameaças e golpes durante a entrega",
        ],
        covers: [
          "Orientação na hora da reclamação ou do bloqueio",
          "Pedido de revisão e de explicação à plataforma",
          "Cobrança de danos em acidentes e defesa de multas",
          "Boletim de ocorrência e providências contra agressões",
        ],
      },
      {
        title: "Delivery riders and app drivers",
        short: "Customer complaints, blocked accounts, accidents on the road.",
        headline: "Working on the street means dealing with customers, platforms and traffic at the same time.",
        risks: [
          "Customers who claim a lost, late or damaged order",
          "Account blocked or deactivated without explanation",
          "Accidents, fines and damage to the vehicle",
          "Assaults, threats and scams during deliveries",
        ],
        covers: [
          "Guidance as soon as a complaint or an account block happens",
          "Requests to the platform for a review and an explanation",
          "Claims for damages after accidents and defense against fines",
          "Police reports and action against assaults",
        ],
      },
      {
        title: "Repartidores y conductores de aplicaciones",
        short: "Clientes que reclaman, cuentas bloqueadas, accidentes en la calle.",
        headline: "Quien trabaja en la calle trata con clientes, plataformas y tránsito al mismo tiempo.",
        risks: [
          "Clientes que alegan pérdida, retraso o daño del pedido",
          "Bloqueo o baja de la cuenta sin explicación",
          "Accidentes, multas y daños al vehículo",
          "Agresiones, amenazas y estafas durante la entrega",
        ],
        covers: [
          "Orientación en el momento del reclamo o del bloqueo",
          "Pedidos de revisión y de explicación a la plataforma",
          "Cobro de daños en accidentes y defensa de multas",
          "Denuncia policial y medidas contra agresiones",
        ],
      },
    ],
  },
  {
    id: "lojistas",
    icon: "store",
    slug: ["lojistas-e-comercio", "shopkeepers-and-retail", "comerciantes-y-tiendas"],
    situations: ["consumo", "contrato"],
    text: [
      {
        title: "Lojistas e comércio",
        short: "Trocas, garantia, Procon e cobranças.",
        headline: "Vender bem também é saber o que a lei exige de quem vende.",
        risks: [
          "Trocas, devoluções e arrependimento em compras online",
          "Reclamações no Procon e em sites de reclamação",
          "Clientes inadimplentes e cobranças",
          "Golpes com Pix, cartões e estornos",
        ],
        covers: [
          "Políticas de troca, garantia e entrega claras e dentro da lei",
          "Resposta a reclamações e audiências no Procon",
          "Cobrança organizada, com notificação e negativação corretas",
          "Orientação para prevenir e reagir a golpes",
        ],
      },
      {
        title: "Shopkeepers and retail",
        short: "Returns, warranties, consumer agencies and collections.",
        headline: "Selling well also means knowing what the law requires of sellers.",
        risks: [
          "Exchanges, returns and withdrawal from online purchases",
          "Complaints at Procon and on complaint websites",
          "Non-paying customers and collections",
          "Scams with Pix, cards and chargebacks",
        ],
        covers: [
          "Clear exchange, warranty and delivery policies within the law",
          "Replies to complaints and hearings at Procon",
          "Organized collection, with proper notice and credit reporting",
          "Guidance to prevent and respond to scams",
        ],
      },
      {
        title: "Comerciantes y tiendas",
        short: "Cambios, garantía, Procon y cobros.",
        headline: "Vender bien también es saber lo que la ley exige a quien vende.",
        risks: [
          "Cambios, devoluciones y arrepentimiento en compras online",
          "Reclamos en el Procon y en sitios de reclamos",
          "Clientes morosos y cobros",
          "Estafas con Pix, tarjetas y contracargos",
        ],
        covers: [
          "Políticas de cambio, garantía y entrega claras y dentro de la ley",
          "Respuesta a reclamos y audiencias en el Procon",
          "Cobro organizado, con notificación e inclusión correcta en listas de morosos",
          "Orientación para prevenir y reaccionar ante estafas",
        ],
      },
    ],
  },
  {
    id: "empregadores",
    icon: "building",
    slug: ["empregadores", "employers", "empleadores"],
    situations: ["trabalho"],
    text: [
      {
        title: "Empregadores",
        short: "Contratar, demitir e evitar ações trabalhistas.",
        headline: "Quem emprega precisa acertar nos detalhes, do registro à rescisão.",
        risks: [
          "Contratação, registro e jornada de trabalho",
          "Demissão com ou sem justa causa e cálculo das verbas",
          "Ações trabalhistas e acordos",
          "Empregados domésticos e prestadores de serviço",
        ],
        covers: [
          "Contratos, regulamentos e registros revisados",
          "Orientação antes de advertir, suspender ou demitir",
          "Conferência dos cálculos de rescisão",
          "Defesa em reclamações trabalhistas e negociação de acordos",
        ],
      },
      {
        title: "Employers",
        short: "Hiring, dismissing and avoiding labor claims.",
        headline: "Employers need to get the details right, from registration to termination.",
        risks: [
          "Hiring, registration and working hours",
          "Dismissal with or without cause and severance calculations",
          "Labor claims and settlements",
          "Domestic employees and service providers",
        ],
        covers: [
          "Review of contracts, workplace rules and records",
          "Guidance before warning, suspending or dismissing",
          "Checking severance calculations",
          "Defense in labor claims and settlement negotiations",
        ],
      },
      {
        title: "Empleadores",
        short: "Contratar, despedir y evitar demandas laborales.",
        headline: "Quien emplea necesita acertar en los detalles, del registro a la rescisión.",
        risks: [
          "Contratación, registro y jornada de trabajo",
          "Despido con o sin justa causa y cálculo de la liquidación",
          "Demandas laborales y acuerdos",
          "Empleados domésticos y prestadores de servicios",
        ],
        covers: [
          "Contratos, reglamentos y registros revisados",
          "Orientación antes de amonestar, suspender o despedir",
          "Revisión de los cálculos de la liquidación",
          "Defensa en demandas laborales y negociación de acuerdos",
        ],
      },
    ],
  },
  {
    id: "digital",
    icon: "monitor",
    slug: ["profissionais-do-digital", "digital-professionals", "profesionales-digitales"],
    situations: ["digital"],
    text: [
      {
        title: "Profissionais do digital",
        short: "Contratos com marcas, direitos de imagem e contas bloqueadas.",
        headline: "Seu trabalho vive na internet, e o risco também.",
        risks: [
          "Contratos com marcas, agências e clientes",
          "Uso indevido de imagem, conteúdo e marca",
          "Conta invadida, bloqueada ou derrubada",
          "Ataques, ofensas e exposição",
        ],
        covers: [
          "Contratos de publicidade e de prestação de serviços revisados",
          "Notificação e remoção de cópias e usos indevidos",
          "Recuperação de contas e contato com as plataformas",
          "Preservação de provas e medidas contra ataques",
        ],
      },
      {
        title: "Digital professionals",
        short: "Brand deals, image rights and blocked accounts.",
        headline: "Your work lives on the internet, and so does the risk.",
        risks: [
          "Contracts with brands, agencies and clients",
          "Unauthorized use of image, content and brand",
          "Accounts hacked, blocked or taken down",
          "Attacks, insults and exposure",
        ],
        covers: [
          "Review of advertising and service contracts",
          "Takedown notices for copies and unauthorized use",
          "Account recovery and contact with platforms",
          "Preserving evidence and acting against attacks",
        ],
      },
      {
        title: "Profesionales del mundo digital",
        short: "Contratos con marcas, derechos de imagen y cuentas bloqueadas.",
        headline: "Su trabajo vive en internet, y el riesgo también.",
        risks: [
          "Contratos con marcas, agencias y clientes",
          "Uso indebido de imagen, contenido y marca",
          "Cuentas hackeadas, bloqueadas o eliminadas",
          "Ataques, ofensas y exposición",
        ],
        covers: [
          "Contratos de publicidad y de servicios revisados",
          "Notificación y retiro de copias y usos indebidos",
          "Recuperación de cuentas y contacto con las plataformas",
          "Preservación de pruebas y medidas contra ataques",
        ],
      },
    ],
  },
  {
    id: "saude",
    icon: "stethoscope",
    slug: ["profissionais-de-saude", "health-professionals", "profesionales-de-la-salud"],
    situations: [],
    text: [
      {
        title: "Profissionais de saúde",
        short: "Médicos, dentistas, psicólogos: consentimento, prontuário e reclamações.",
        headline: "Cuidar de pessoas exige também cuidar dos registros e dos combinados.",
        risks: [
          "Reclamações de pacientes e alegações de erro",
          "Termos de consentimento e prontuários incompletos",
          "Processos éticos nos conselhos profissionais",
          "Cobrança de honorários e cancelamentos",
        ],
        covers: [
          "Termos de consentimento e contratos adequados à sua prática",
          "Orientação sobre prontuário e guarda dos dados de pacientes",
          "Resposta a reclamações e defesa em processos éticos e judiciais",
          "Políticas de agendamento, falta e cancelamento",
        ],
      },
      {
        title: "Health professionals",
        short: "Doctors, dentists, psychologists: consent, records and complaints.",
        headline: "Caring for people also means taking care of records and agreements.",
        risks: [
          "Patient complaints and allegations of error",
          "Incomplete consent forms and medical records",
          "Ethics proceedings before professional councils",
          "Fee collection and cancellations",
        ],
        covers: [
          "Consent forms and contracts suited to your practice",
          "Guidance on records and the safekeeping of patient data",
          "Replies to complaints and defense in ethics and court proceedings",
          "Scheduling, no-show and cancellation policies",
        ],
      },
      {
        title: "Profesionales de la salud",
        short: "Médicos, dentistas, psicólogos: consentimiento, historias clínicas y reclamos.",
        headline: "Cuidar de las personas exige también cuidar los registros y los acuerdos.",
        risks: [
          "Reclamos de pacientes y alegaciones de error",
          "Consentimientos informados e historias clínicas incompletos",
          "Procesos éticos en los consejos profesionales",
          "Cobro de honorarios y cancelaciones",
        ],
        covers: [
          "Consentimientos y contratos adecuados a su práctica",
          "Orientación sobre historias clínicas y resguardo de los datos de pacientes",
          "Respuesta a reclamos y defensa en procesos éticos y judiciales",
          "Políticas de turnos, ausencias y cancelaciones",
        ],
      },
    ],
  },
  {
    id: "idosos",
    icon: "care",
    slug: ["cuidadores-de-idosos", "elderly-caregivers", "cuidadores-de-personas-mayores"],
    situations: [],
    text: [
      {
        title: "Cuidadores de idosos",
        short: "Contrato com a família, jornada e responsabilidade nos cuidados.",
        headline: "Quem cuida de alguém frágil carrega uma responsabilidade grande, e merece segurança para trabalhar.",
        risks: [
          "Acusações de maus-tratos, furto ou negligência",
          "Quedas, acidentes e problemas com medicamentos",
          "Combinado informal, jornada e pagamento",
          "Conflitos com a família do idoso",
        ],
        covers: [
          "Contrato claro com a família, com tarefas, horários e limites",
          "Registro diário dos cuidados, que protege você e o idoso",
          "Orientação sobre vínculo de emprego e direitos",
          "Defesa diante de acusações e reclamações",
        ],
      },
      {
        title: "Caregivers for the elderly",
        short: "Contracts with the family, working hours and liability in care.",
        headline: "Caring for someone frail is a great responsibility, and you deserve to work with peace of mind.",
        risks: [
          "Accusations of mistreatment, theft or negligence",
          "Falls, accidents and medication problems",
          "Informal arrangements, hours and pay",
          "Conflicts with the elderly person's family",
        ],
        covers: [
          "A clear contract with the family, with tasks, hours and limits",
          "A daily care log that protects you and the elderly person",
          "Guidance on employment status and rights",
          "Defense against accusations and complaints",
        ],
      },
      {
        title: "Cuidadores de personas mayores",
        short: "Contrato con la familia, jornada y responsabilidad en los cuidados.",
        headline: "Quien cuida de alguien frágil carga con una gran responsabilidad, y merece trabajar con tranquilidad.",
        risks: [
          "Acusaciones de maltrato, robo o negligencia",
          "Caídas, accidentes y problemas con medicamentos",
          "Acuerdos informales, jornada y pago",
          "Conflictos con la familia de la persona mayor",
        ],
        covers: [
          "Un contrato claro con la familia, con tareas, horarios y límites",
          "Un registro diario de los cuidados, que le protege a usted y a la persona mayor",
          "Orientación sobre el vínculo laboral y los derechos",
          "Defensa ante acusaciones y reclamos",
        ],
      },
    ],
  },
  {
    id: "pets",
    icon: "dog",
    slug: ["dog-walkers-e-pet-sitters", "dog-walkers-and-pet-sitters", "paseadores-y-cuidadores-de-mascotas"],
    situations: ["animais"],
    text: [
      {
        title: "Dog walkers, pet sitters e adestradores",
        short: "Fuga, mordida ou ferimento de um animal sob seus cuidados.",
        headline: "Cuidar do animal de outra pessoa é cuidar de um membro da família dela.",
        risks: [
          "Fuga, ferimento ou morte do animal durante o serviço",
          "Mordidas em pessoas ou em outros animais",
          "Danos na casa do cliente",
          "Cancelamentos, faltas e pagamentos atrasados",
        ],
        covers: [
          "Contrato de serviço com regras de passeio, hospedagem e emergência",
          "Ficha do animal e autorização para atendimento veterinário",
          "Orientação imediata quando algo dá errado",
          "Negociação com o tutor e defesa em reclamações",
        ],
      },
      {
        title: "Dog walkers, pet sitters and trainers",
        short: "An escape, a bite or an injury to an animal in your care.",
        headline: "Caring for someone else's animal means caring for a member of their family.",
        risks: [
          "Escape, injury or death of the animal during the service",
          "Bites to people or other animals",
          "Damage in the client's home",
          "Cancellations, no-shows and late payments",
        ],
        covers: [
          "A service contract with rules for walks, boarding and emergencies",
          "An animal profile and authorization for veterinary care",
          "Immediate guidance when something goes wrong",
          "Negotiation with the owner and defense against complaints",
        ],
      },
      {
        title: "Paseadores, cuidadores de mascotas y adiestradores",
        short: "Una fuga, una mordedura o una herida de un animal a su cuidado.",
        headline: "Cuidar del animal de otra persona es cuidar de un miembro de su familia.",
        risks: [
          "Fuga, herida o muerte del animal durante el servicio",
          "Mordeduras a personas o a otros animales",
          "Daños en la casa del cliente",
          "Cancelaciones, ausencias y pagos atrasados",
        ],
        covers: [
          "Contrato de servicio con reglas de paseo, hospedaje y emergencias",
          "Ficha del animal y autorización para atención veterinaria",
          "Orientación inmediata cuando algo sale mal",
          "Negociación con el dueño y defensa ante reclamos",
        ],
      },
    ],
  },
  {
    id: "patrimonio",
    icon: "wrench",
    slug: ["servicos-na-casa-de-outros", "services-in-other-peoples-homes", "servicios-en-casas-ajenas"],
    situations: ["contrato", "consumo"],
    text: [
      {
        title: "Serviços na casa e nos bens de outros",
        short: "Diaristas, oficinas, reformas, mudanças: dano, furto e cobrança.",
        headline: "Quem entra na casa ou mexe nos bens de alguém responde pelo que acontece com eles.",
        risks: [
          "Objetos quebrados, danificados ou desaparecidos",
          "Serviço contestado e cliente que não paga",
          "Acidentes durante o trabalho",
          "Orçamentos e combinados só de boca",
        ],
        covers: [
          "Orçamentos e contratos simples, com escopo, prazo e responsabilidade",
          "Registro de entrada e saída, com fotos, que evita acusações",
          "Cobrança de serviços não pagos",
          "Defesa em reclamações e pedidos de indenização",
        ],
      },
      {
        title: "Services in other people's homes and property",
        short: "Cleaners, repair shops, renovations, moving: damage, theft and payment.",
        headline: "Whoever enters someone's home or handles their property is liable for what happens to it.",
        risks: [
          "Broken, damaged or missing items",
          "Disputed work and non-paying clients",
          "Accidents on the job",
          "Verbal-only quotes and agreements",
        ],
        covers: [
          "Simple quotes and contracts, with scope, deadline and liability",
          "Check-in and check-out records, with photos, that prevent accusations",
          "Collecting payment for unpaid work",
          "Defense against complaints and compensation claims",
        ],
      },
      {
        title: "Servicios en casas y bienes ajenos",
        short: "Personal de limpieza, talleres, reformas, mudanzas: daños, robos y cobros.",
        headline: "Quien entra en la casa de alguien o maneja sus bienes responde por lo que les pase.",
        risks: [
          "Objetos rotos, dañados o desaparecidos",
          "Trabajo cuestionado y clientes que no pagan",
          "Accidentes durante el trabajo",
          "Presupuestos y acuerdos solo de palabra",
        ],
        covers: [
          "Presupuestos y contratos sencillos, con alcance, plazo y responsabilidad",
          "Registro de entrada y salida, con fotos, que evita acusaciones",
          "Cobro de servicios impagos",
          "Defensa ante reclamos y pedidos de indemnización",
        ],
      },
    ],
  },
];

export function advisoryById(id: string): AdvisoryProfile | undefined {
  return advisoryProfiles.find((p) => p.id === id);
}

export function situationById(id: string): Situation | undefined {
  return situations.find((s) => s.id === id);
}
