/**
 * Services for clients, each with a full page of its own at /representacao/<slug> (D-064, D-065), in
 * [pt, en, es].
 *
 * A service is lawyer work for a client with a particular need, told on a page that speaks to that client.
 * It is not a B2B product (from lawyer to lawyer, D-044) nor the monthly advisory (D-032). The Representation
 * panel, under "Services" in the menu next to Advisory and B2B, shows a card per published service; the page
 * is also reached from search engines, the link the author sends, its situation and herdei.adv.br. A draft
 * opens by its link but stays out of the panel, the sitemap, search engines and the situation panel.
 */
import type { Tr } from "./i18n";

type Pairs = readonly (readonly [string, string])[];

export type ServiceText = {
  /** The card in the Representation panel. */
  card: { name: string; short: string };
  label: string;
  title: string;
  lead: string;
  /** Search and share description. */
  description: string;
  cta: string;
  how: string;
  talk: string;
  cases: { eyebrow: string; heading: string; items: Pairs };
  who: { heading: string; items: Pairs };
  /** "Who inherits in your family?": a simple illustration with three choices. */
  tree: {
    heading: string;
    lead: string;
    choices: readonly [string, string, string];
    grand: string;
    grandSub: string;
    child: string;
    childSub: readonly [string, string, string];
    kid: string;
    kidSub: string;
    /** What each choice means: the part in bold, then the rest of the sentence. */
    say: readonly (readonly [string, string])[];
  };
  far: { heading: string; items: Pairs };
  steps: { heading: string; items: Pairs };
  time: { heading: string; lead: string; items: Pairs };
  bring: { heading: string; note: string; items: readonly string[] };
  words: { heading: string; items: Pairs };
  faq: { heading: string; items: Pairs };
  limits: { heading: string; items: readonly string[] };
  final: string;
  /** The line at the end of the situation panel that leads to the page, once it is published. */
  situationLine: string;
};

export type Service = {
  id: string;
  slug: Tr;
  /** The situation whose panel leads to the page, and where its "back" goes. */
  situation: string;
  /** The first-review questionnaire of each language, opened by ?form=<slug> (D-055). */
  forms: Tr;
  draft?: boolean;
  text: Tr<ServiceText>;
};

export const services: Service[] = [
  {
    id: "heranca-no-brasil",
    slug: ["heranca-no-brasil", "inheritance-in-brazil", "herencia-en-brasil"],
    situation: "heranca",
    forms: ["heranca-no-brasil", "inheritance-in-brazil", "herencia-en-brasil"],
    text: [
      {
        "card": {
          "name": "Herança no Brasil, família no exterior",
          "short": "Inventário de bens no Brasil para filhos, netos e bisnetos que vivem em outro país, conduzido de longe."
        },
        "label": "Inventário com herdeiros no exterior",
        "title": "Herança no Brasil para famílias que vivem no exterior",
        "lead": "Seus pais, avós ou bisavós deixaram bens no Brasil e a família hoje vive em outro país? O inventário desses bens precisa ser feito aqui, pela lei brasileira. Explico quem herda e o que dá para fazer de longe, e conduzo o processo do começo ao registro, em regra sem que você precise viajar.",
        "description": "Inventário de bens no Brasil com herdeiros no exterior: netos e bisnetos que herdam dos avós, procuração de longe, documentos estrangeiros e o caminho até o registro.",
        "cta": "Começar pela primeira análise",
        "how": "Como funciona",
        "talk": "Falar comigo",
        "cases": {
          "eyebrow": "Para quem é",
          "heading": "É o seu caso?",
          "items": [
            [
              "Os avós moravam no Brasil e a família foi embora",
              "Os bens ficaram aqui: uma casa, um terreno, uma conta. Os filhos ou os netos vivem hoje em outro país e o inventário nunca foi feito."
            ],
            [
              "Um filho faleceu antes dos pais",
              "Quando um filho falece antes do pai ou da mãe, os filhos dele herdam no lugar dele. Netos e bisnetos podem ser herdeiros diretos dos avós."
            ],
            [
              "Um filho faleceu depois, no exterior",
              "Se o filho ainda estava vivo quando o avô faleceu, ele chegou a herdar. A parte dele passa aos herdeiros dele, e são dois inventários a resolver, muitas vezes juntos."
            ],
            [
              "Ninguém sabe ao certo o que existe",
              "Às vezes resta só um nome, uma cidade e uma lembrança. A busca começa pelo último endereço no Brasil e pelos registros públicos."
            ],
            [
              "Parentes no Brasil estão com o imóvel",
              "Primos ou tios podem estar morando nele ou cuidando dele. O inventário põe no papel a parte que é sua, de preferência por acordo."
            ],
            [
              "Você nunca veio ao Brasil",
              "Não é preciso conhecer o país nem falar português para receber o que é seu por herança."
            ]
          ]
        },
        "who": {
          "heading": "Quem herda, quando a família atravessou fronteiras",
          "items": [
            [
              "Os bens no Brasil se resolvem no Brasil",
              "A lei brasileira dá à Justiça e aos cartórios do Brasil a competência para o inventário de bens situados aqui, mesmo que os herdeiros morem fora. Uma decisão de outro país não basta para transferir um imóvel brasileiro."
            ],
            [
              "Filhos herdam diretamente",
              "Se o filho ou a filha está vivo quando o pai ou a mãe falece, é ele quem herda, diretamente, mesmo morando fora do Brasil. Os netos só entram depois, pela herança do próprio filho."
            ],
            [
              "Netos no lugar do filho",
              "Se o filho faleceu antes do avô, os netos recebem juntos a parte que seria dele. Isso vale também para os bisnetos, quando o neto também já faleceu."
            ],
            [
              "Heranças em sequência",
              "Se o filho faleceu depois do avô, a herança passou por ele. A parte dele no Brasil também precisa de inventário aqui, e as duas sucessões podem ser tratadas juntas quando os herdeiros são os mesmos."
            ],
            [
              "Regras de outro país",
              "Quando um dos falecidos morava fora, as regras do país dele podem influir em quem herda a parte dele. Esse ponto é analisado caso a caso, com os documentos de cada país."
            ]
          ]
        },
        "tree": {
          "heading": "Quem herda na sua família?",
          "lead": "Escolha o que aconteceu com o filho ou a filha dos avós. É uma ilustração simples: o seu caso real sai da primeira análise.",
          "choices": [
            "Está vivo",
            "Faleceu antes do avô",
            "Faleceu depois do avô"
          ],
          "grand": "Avô ou avó",
          "grandSub": "deixou bens no Brasil",
          "child": "Filho ou filha",
          "childSub": [
            "vivo",
            "faleceu antes",
            "faleceu depois"
          ],
          "kid": "Neto ou neta",
          "kidSub": "você, no exterior",
          "say": [
            [
              "O filho herda diretamente.",
              " Os netos só entram mais tarde, pela herança do próprio filho."
            ],
            [
              "Os netos herdam no lugar do filho",
              ", por representação, direto no inventário dos avós."
            ],
            [
              "São dois inventários em sequência",
              ": o filho chegou a herdar, e a parte dele passa aos netos. No Brasil, os dois podem andar juntos."
            ]
          ]
        },
        "far": {
          "heading": "O que dá para fazer de onde você está",
          "items": [
            [
              "Procuração",
              "Você assina uma procuração no consulado brasileiro ou num tabelião do seu país, e eu represento você aqui."
            ],
            [
              "Apostila e tradução",
              "Documentos estrangeiros recebem a apostila da Convenção de Haia (ou a legalização consular, nos países que não a adotam) e tradução juramentada no Brasil. Eu indico exatamente quais documentos e em que ordem."
            ],
            [
              "CPF",
              "O herdeiro estrangeiro precisa de CPF, o cadastro de pessoa física. Ele é feito pelo consulado ou pelos canais da Receita Federal, sem viagem."
            ],
            [
              "Conversas por vídeo",
              "As reuniões são por videochamada, no seu fuso horário, em português, inglês ou espanhol."
            ],
            [
              "Documentos do Brasil",
              "Certidões de nascimento, casamento e óbito dos avós, matrículas de imóveis e outros registros brasileiros eu busco daqui."
            ]
          ]
        },
        "steps": {
          "heading": "Do primeiro contato ao bem registrado",
          "items": [
            [
              "Primeira análise",
              "Você responde a um questionário curto sobre a família e os bens. Com ele, digo se há caminho e o que ainda falta saber."
            ],
            [
              "Mapa da família",
              "Montamos a árvore dos herdeiros com as certidões de cada geração, no Brasil e fora."
            ],
            [
              "Busca dos bens",
              "Imóveis, contas, veículos e outros bens são procurados nos registros públicos a partir dos dados que existem."
            ],
            [
              "Cartório ou Justiça",
              "Com todos de acordo, o inventário costuma ser feito em cartório, em geral de forma mais simples. Sem acordo, ou quando a lei exige, vai à Justiça. Explico qual caminho cabe no seu caso."
            ],
            [
              "Imposto e registro",
              "O imposto sobre a herança (ITCMD) é pago ao estado brasileiro, conforme as regras de cada um, e a partilha é registrada no cartório de imóveis."
            ],
            [
              "Depois da partilha",
              "Com o bem no seu nome, você decide: manter, alugar ou vender. Na venda, há imposto sobre o ganho e regras para enviar o dinheiro ao exterior, e o caminho é planejado antes."
            ]
          ]
        },
        "time": {
          "heading": "Por que vale olhar agora, sem pressa e sem susto",
          "lead": "Não existe prazo que impeça abrir um inventário anos depois. Mas o tempo parado traz custos e riscos que é melhor conhecer.",
          "items": [
            [
              "Multa no imposto",
              "Os estados cobram multa quando o inventário começa depois do prazo legal de dois meses do falecimento."
            ],
            [
              "Dívidas do imóvel",
              "IPTU e taxas em atraso podem levar o imóvel a leilão."
            ],
            [
              "Ocupação",
              "Quem ocupa um imóvel por muitos anos como dono pode pedir a usucapião."
            ],
            [
              "Herança sem herdeiro conhecido",
              "Quando ninguém se apresenta, a lei prevê que a herança pode, com o tempo, passar ao município."
            ],
            [
              "Inventário feito sem você",
              "Se outros parentes fizeram o inventário sem incluir a sua parte, há caminho para reclamá-la, mas com prazo contado desde o falecimento."
            ]
          ]
        },
        "bring": {
          "heading": "O que ajuda a começar",
          "note": "Não precisa ter tudo. A primeira análise serve justamente para descobrir o que falta.",
          "items": [
            "Nome completo dos avós e, se souber, as datas de nascimento e de falecimento",
            "A última cidade ou o último endereço deles no Brasil",
            "Quem são os filhos, netos e bisnetos, e em que países vivem",
            "Certidões, escrituras, cartas ou fotos que a família guardou",
            "O que se sabe ou se lembra sobre os bens"
          ]
        },
        "words": {
          "heading": "Palavras que você vai ouvir",
          "items": [
            [
              "Inventário",
              "O processo que reúne os bens de quem faleceu e os divide entre os herdeiros."
            ],
            [
              "Partilha",
              "A divisão dos bens entre os herdeiros, no fim do inventário."
            ],
            [
              "Cartório",
              "O tabelionato de notas, onde o inventário é feito quando todos estão de acordo, e o registro de imóveis, onde a partilha é registrada."
            ],
            [
              "Matrícula",
              "O registro do imóvel no cartório, com a história de quem foi dono."
            ],
            [
              "CPF",
              "O número de cadastro de pessoa física na Receita Federal, exigido de todo herdeiro, brasileiro ou não."
            ],
            [
              "ITCMD",
              "O imposto estadual sobre a herança."
            ],
            [
              "Apostila",
              "O selo da Convenção de Haia que faz um documento estrangeiro valer no Brasil."
            ]
          ]
        },
        "faq": {
          "heading": "Perguntas frequentes",
          "items": [
            [
              "Preciso falar português?",
              "Não. Esta página, a primeira análise e as conversas podem ser em inglês ou espanhol. Só os documentos do processo precisam de tradução juramentada."
            ],
            [
              "Não falo português e não conheço ninguém no Brasil. Por onde começo?",
              "Pela primeira análise, no seu idioma. Você conta o que sabe, e eu digo o que é possível fazer e quais são os próximos passos. Não precisa de ninguém no Brasil para começar."
            ],
            [
              "Preciso viajar ao Brasil?",
              "Em regra, não. Com procuração e documentos apostilados, todo o processo pode ser conduzido daqui."
            ],
            [
              "Os avós faleceram há muitos anos. Ainda dá?",
              "Sim. O inventário pode ser aberto a qualquer tempo. O atraso costuma gerar multa no imposto, e alguns riscos crescem com o tempo; por isso vale começar a análise."
            ],
            [
              "Sou bisneto. Também posso herdar?",
              "Pode, se as gerações entre você e o seu bisavô faleceram antes dele, ou se a herança chegou a passar por elas. A árvore da família mostra o seu lugar."
            ],
            [
              "Meus parentes no Brasil precisam concordar?",
              "Para o inventário em cartório, sim: todos os herdeiros precisam estar de acordo. Sem acordo, o caminho é a Justiça, que decide a partilha."
            ],
            [
              "E se houver testamento?",
              "O testamento não impede o inventário. Ele é levado ao processo e, conforme o caso, o cartório continua possível."
            ],
            [
              "Posso receber o valor no exterior?",
              "Sim. Depois da partilha, a venda do bem e o envio do dinheiro seguem as regras de câmbio e o imposto do Brasil sobre o ganho. Isso é planejado com você antes da venda."
            ],
            [
              "Como sei que estou falando com um advogado registrado no Brasil?",
              "Todo advogado brasileiro tem inscrição pública na OAB, a Ordem dos Advogados do Brasil. Você pode conferir a minha no Cadastro Nacional dos Advogados (cna.oab.org.br), pelo nome Rodney Rinaldi ou pela inscrição OAB/SP 417.198."
            ],
            [
              "Quanto custa?",
              "Os honorários dependem do caso e são combinados por escrito depois da primeira análise, antes de qualquer etapa. O imposto, as certidões, as traduções e as taxas de cartório são custos à parte, que eu explico com antecedência."
            ]
          ]
        },
        "limits": {
          "heading": "O que esta página não faz",
          "items": [
            "Este texto explica em linhas gerais. Cada família tem uma história, e o caminho certo depende dos documentos e das leis de cada país envolvido.",
            "Não há promessa de resultado nem de prazo: cada inventário depende dos herdeiros, dos documentos e dos órgãos envolvidos.",
            "Questões de imposto no seu país de residência devem ser vistas com um profissional de lá."
          ]
        },
        "final": "A herança da sua família no Brasil tem caminho, mesmo de longe",
        "situationLine": "Mora fora do Brasil e tem uma herança aqui? Veja como funciona o inventário à distância."
      },
      {
        "card": {
          "name": "Inheritance in Brazil, family abroad",
          "short": "Probate of property in Brazil for children, grandchildren and great-grandchildren who live in another country, handled from a distance."
        },
        "label": "Probate with heirs abroad",
        "title": "Inheriting property in Brazil when your family lives abroad",
        "lead": "Did your parents, grandparents or great-grandparents leave property in Brazil while the family now lives in another country? Those assets must go through probate here, under Brazilian law. I explain who inherits and what can be done from a distance, and I handle the process from start to registration, as a rule without you having to travel.",
        "description": "Probate of property in Brazil with heirs abroad: grandchildren and great-grandchildren who inherit from their grandparents, power of attorney from a distance, foreign documents and the path to registration.",
        "cta": "Start with a first review",
        "how": "How it works",
        "talk": "Talk to me",
        "cases": {
          "eyebrow": "Who it is for",
          "heading": "Is this your situation?",
          "items": [
            [
              "Your grandparents lived in Brazil and the family moved away",
              "The property stayed here: a house, a plot of land, a bank account. The children or grandchildren now live in another country, and probate was never done."
            ],
            [
              "A son or daughter died before their parents",
              "When a son or daughter dies before their father or mother, their own children inherit in their place. Grandchildren and great-grandchildren can be direct heirs of their grandparents."
            ],
            [
              "A son or daughter died later, abroad",
              "If they were still alive when the grandparent died, they did inherit. Their share passes to their own heirs, which means two estates to settle, often together."
            ],
            [
              "No one knows for sure what exists",
              "Sometimes all that is left is a name, a city and a memory. The search starts from the last address in Brazil and the public records."
            ],
            [
              "Relatives in Brazil have the property",
              "Cousins, aunts or uncles may be living in it or looking after it. Probate puts your share on paper, ideally by agreement."
            ],
            [
              "You have never been to Brazil",
              "You do not need to know the country or speak Portuguese to receive what is yours by inheritance."
            ]
          ]
        },
        "who": {
          "heading": "Who inherits when the family has crossed borders",
          "items": [
            [
              "Property in Brazil is settled in Brazil",
              "Brazilian law gives Brazilian courts and notary offices jurisdiction over the probate of property located here, even when the heirs live abroad. A decision from another country is not enough to transfer a Brazilian property."
            ],
            [
              "Children inherit directly",
              "If the son or daughter is alive when their father or mother dies, they are the heir, directly, even if they live outside Brazil. The grandchildren come in only later, through their parent's own estate."
            ],
            [
              "Grandchildren in their parent's place",
              "If a son or daughter died before the grandparent, the grandchildren share the portion that would have been theirs. The same applies to great-grandchildren when the grandchild has also died."
            ],
            [
              "One inheritance after another",
              "If the son or daughter died after the grandparent, the inheritance passed through them. Their share in Brazil also needs probate here, and both estates can be handled together when the heirs are the same."
            ],
            [
              "Rules from another country",
              "When one of the deceased lived abroad, the rules of that country may affect who inherits their share. This point is reviewed case by case, with the documents from each country."
            ]
          ]
        },
        "tree": {
          "heading": "Who inherits in your family?",
          "lead": "Choose what happened to the grandparents' son or daughter. This is a simple illustration: your real case comes from the first review.",
          "choices": [
            "Is alive",
            "Died before the grandparent",
            "Died after the grandparent"
          ],
          "grand": "Grandparent",
          "grandSub": "left property in Brazil",
          "child": "Son or daughter",
          "childSub": [
            "alive",
            "died before",
            "died after"
          ],
          "kid": "Grandchild",
          "kidSub": "you, abroad",
          "say": [
            [
              "The son or daughter inherits directly.",
              " The grandchildren come in later, through their parent's own estate."
            ],
            [
              "The grandchildren inherit in their parent's place",
              ", by representation, directly in the grandparents' probate."
            ],
            [
              "There are two estates in sequence",
              ": the son or daughter did inherit, and their share passes to the grandchildren. In Brazil, both can move forward together."
            ]
          ]
        },
        "far": {
          "heading": "What can be done from where you are",
          "items": [
            [
              "Power of attorney",
              "You sign a power of attorney at a Brazilian consulate or before a notary in your country, and I represent you here."
            ],
            [
              "Apostille and translation",
              "Foreign documents receive the Hague Convention apostille (or consular legalization in countries that have not adopted it) and a sworn translation in Brazil. I tell you exactly which documents are needed and in what order."
            ],
            [
              "CPF",
              "A foreign heir needs a CPF, the Brazilian individual taxpayer number. It can be obtained through the consulate or the Federal Revenue Service channels, with no travel."
            ],
            [
              "Video calls",
              "Meetings take place by video call, in your time zone, in Portuguese, English or Spanish."
            ],
            [
              "Brazilian records",
              "I obtain from here the grandparents' birth, marriage and death certificates, property records and other Brazilian documents."
            ]
          ]
        },
        "steps": {
          "heading": "From the first contact to the registered property",
          "items": [
            [
              "First review",
              "You answer a short questionnaire about the family and the property. With it, I tell you whether there is a way forward and what is still missing."
            ],
            [
              "Family map",
              "We build the tree of heirs with the certificates of each generation, in Brazil and abroad."
            ],
            [
              "Asset search",
              "Real estate, accounts, vehicles and other assets are searched in public records, based on the information available."
            ],
            [
              "Notary office or court",
              "When everyone agrees, probate is usually done at a notary office, which is generally simpler. Without agreement, or where the law requires it, it goes to court. I explain which path fits your case."
            ],
            [
              "Tax and registration",
              "The inheritance tax (ITCMD) is paid to the Brazilian state, under each state's rules, and the division is registered at the real estate registry."
            ],
            [
              "After the division",
              "Once the property is in your name, you decide whether to keep, rent or sell it. A sale involves tax on the gain and rules for sending the money abroad, and the path is planned in advance."
            ]
          ]
        },
        "time": {
          "heading": "Why it is worth looking at it now, without rush or alarm",
          "lead": "No deadline prevents probate from being opened years later. But time standing still brings costs and risks that are better known.",
          "items": [
            [
              "Tax penalty",
              "States charge a penalty when probate starts after the legal deadline of two months from the death."
            ],
            [
              "Property debts",
              "Unpaid property tax (IPTU) and fees can lead to the property being auctioned."
            ],
            [
              "Occupation",
              "Someone who occupies a property for many years as its owner may claim it by adverse possession (usucapião)."
            ],
            [
              "Inheritance with no known heir",
              "When no one comes forward, the law provides that, over time, the inheritance may pass to the municipality."
            ],
            [
              "Probate done without you",
              "If other relatives completed probate without including your share, there is a way to claim it, but within a time limit counted from the death."
            ]
          ]
        },
        "bring": {
          "heading": "What helps to get started",
          "note": "You do not need to have everything. The first review exists precisely to find out what is missing.",
          "items": [
            "The grandparents' full names and, if you know them, their dates of birth and death",
            "Their last city or address in Brazil",
            "Who the children, grandchildren and great-grandchildren are, and which countries they live in",
            "Certificates, deeds, letters or photos the family has kept",
            "What is known or remembered about the property"
          ]
        },
        "words": {
          "heading": "Words you will hear",
          "items": [
            [
              "Inventário (probate)",
              "The process that gathers the assets of the person who died and divides them among the heirs."
            ],
            [
              "Partilha (division)",
              "The division of the assets among the heirs, at the end of probate."
            ],
            [
              "Cartório",
              "The notary office, where probate is done when everyone agrees, and the real estate registry, where the division is registered."
            ],
            [
              "Matrícula",
              "The property's record at the registry, with the history of its owners."
            ],
            [
              "CPF",
              "The individual taxpayer number at the Federal Revenue Service, required of every heir, Brazilian or not."
            ],
            [
              "ITCMD",
              "The state inheritance tax."
            ],
            [
              "Apostille",
              "The Hague Convention seal that makes a foreign document valid in Brazil."
            ]
          ]
        },
        "faq": {
          "heading": "Frequently asked questions",
          "items": [
            [
              "Do I need to speak Portuguese?",
              "No. This page, the first review and our conversations can be in English or Spanish. Only the documents for the process need a sworn translation."
            ],
            [
              "I do not speak Portuguese and I do not know anyone in Brazil. Where do I start?",
              "With the first review, in your language. You tell me what you know, and I tell you what can be done and what the next steps are. You do not need anyone in Brazil to get started."
            ],
            [
              "Do I need to travel to Brazil?",
              "As a rule, no. With a power of attorney and apostilled documents, the whole process can be handled from here."
            ],
            [
              "My grandparents died many years ago. Is it still possible?",
              "Yes. Probate can be opened at any time. The delay usually brings a tax penalty, and some risks grow over time, so it is worth starting the review."
            ],
            [
              "I am a great-grandchild. Can I inherit too?",
              "You can, if the generations between you and your great-grandparent died before them, or if the inheritance passed through them. The family tree shows where you stand."
            ],
            [
              "Do my relatives in Brazil need to agree?",
              "For probate at a notary office, yes: all heirs must agree. Without agreement, the path is the court, which decides the division."
            ],
            [
              "What if there is a will?",
              "A will does not prevent probate. It is brought into the process and, depending on the case, the notary office may still be possible."
            ],
            [
              "Can I receive the money abroad?",
              "Yes. After the division, selling the property and sending the money follow the foreign exchange rules and Brazil's tax on the gain. This is planned with you before the sale."
            ],
            [
              "How do I know I am talking to a lawyer registered in Brazil?",
              "Every Brazilian lawyer has a public registration with the OAB, the Brazilian Bar Association. You can check mine in the National Registry of Lawyers (cna.oab.org.br), by the name Rodney Rinaldi or the registration number OAB/SP 417.198."
            ],
            [
              "How much does it cost?",
              "Fees depend on the case and are agreed in writing after the first review, before any step. Tax, certificates, translations and notary fees are separate costs, which I explain in advance."
            ]
          ]
        },
        "limits": {
          "heading": "What this page does not do",
          "items": [
            "This text explains things in general terms. Every family has its own story, and the right path depends on the documents and on the laws of each country involved.",
            "There is no promise of result or timeline: each probate depends on the heirs, the documents and the offices involved.",
            "Tax matters in your country of residence should be reviewed by a professional there."
          ]
        },
        "final": "Your family's inheritance in Brazil has a way forward, even from far away",
        "situationLine": "Do you live outside Brazil and have an inheritance here? See how probate works from a distance."
      },
      {
        "card": {
          "name": "Herencia en Brasil, familia en el exterior",
          "short": "Sucesión de bienes en Brasil para hijos, nietos y bisnietos que viven en otro país, conducida a distancia."
        },
        "label": "Sucesión con herederos en el exterior",
        "title": "Herencia en Brasil para familias que viven en el exterior",
        "lead": "¿Sus padres, abuelos o bisabuelos dejaron bienes en Brasil y hoy la familia vive en otro país? La sucesión de esos bienes debe hacerse aquí, según la ley brasileña. Le explico quién hereda y qué se puede hacer a distancia, y conduzco el proceso de principio a fin, hasta el registro, por regla general sin que usted tenga que viajar.",
        "description": "Sucesión de bienes en Brasil con herederos en el exterior: nietos y bisnietos que heredan de sus abuelos, poderes otorgados a distancia, documentos extranjeros y el camino hasta el registro.",
        "cta": "Empezar por un primer análisis",
        "how": "Cómo funciona",
        "talk": "Hablar conmigo",
        "cases": {
          "eyebrow": "Para quién es",
          "heading": "¿Es su caso?",
          "items": [
            [
              "Los abuelos vivían en Brasil y la familia se fue",
              "Los bienes quedaron aquí: una casa, un terreno, una cuenta. Los hijos o los nietos viven hoy en otro país y nunca se hizo el inventario."
            ],
            [
              "Un hijo falleció antes que sus padres",
              "Cuando un hijo fallece antes que su padre o su madre, los hijos de él heredan en su lugar. Nietos y bisnietos pueden ser herederos directos de los abuelos."
            ],
            [
              "Un hijo falleció después, en el exterior",
              "Si el hijo aún vivía cuando falleció el abuelo, llegó a heredar. Su parte pasa a sus propios herederos, y son dos sucesiones por resolver, muchas veces juntas."
            ],
            [
              "Nadie sabe con certeza qué existe",
              "A veces solo queda un nombre, una ciudad y un recuerdo. La búsqueda empieza por el último domicilio en Brasil y por los registros públicos."
            ],
            [
              "Parientes en Brasil tienen el inmueble",
              "Primos o tíos pueden estar viviendo en él o cuidándolo. El inventario deja por escrito la parte que le corresponde, de preferencia por acuerdo."
            ],
            [
              "Usted nunca estuvo en Brasil",
              "No es necesario conocer el país ni hablar portugués para recibir lo que le corresponde por herencia."
            ]
          ]
        },
        "who": {
          "heading": "Quién hereda cuando la familia cruzó fronteras",
          "items": [
            [
              "Los bienes en Brasil se resuelven en Brasil",
              "La ley brasileña da a los jueces y a las notarías de Brasil la competencia sobre la sucesión de bienes situados aquí, aunque los herederos vivan fuera. Una decisión de otro país no basta para transferir un inmueble brasileño."
            ],
            [
              "Los hijos heredan directamente",
              "Si el hijo o la hija vive cuando fallece su padre o su madre, es él quien hereda, directamente, aunque viva fuera de Brasil. Los nietos entran solo después, por la herencia del propio hijo."
            ],
            [
              "Nietos en lugar del hijo",
              "Si el hijo falleció antes que el abuelo, los nietos reciben juntos la parte que le habría correspondido. Lo mismo vale para los bisnietos cuando el nieto también falleció."
            ],
            [
              "Herencias en cadena",
              "Si el hijo falleció después del abuelo, la herencia pasó por él. Su parte en Brasil también necesita inventario aquí, y las dos sucesiones pueden tramitarse juntas cuando los herederos son los mismos."
            ],
            [
              "Normas de otro país",
              "Cuando uno de los fallecidos vivía fuera, las normas de ese país pueden influir en quién hereda su parte. Este punto se analiza caso por caso, con los documentos de cada país."
            ]
          ]
        },
        "tree": {
          "heading": "¿Quién hereda en su familia?",
          "lead": "Elija qué pasó con el hijo o la hija de los abuelos. Es una ilustración simple: su caso real surge del primer análisis.",
          "choices": [
            "Está vivo",
            "Falleció antes que el abuelo",
            "Falleció después del abuelo"
          ],
          "grand": "Abuelo o abuela",
          "grandSub": "dejó bienes en Brasil",
          "child": "Hijo o hija",
          "childSub": [
            "vivo",
            "falleció antes",
            "falleció después"
          ],
          "kid": "Nieto o nieta",
          "kidSub": "usted, en el exterior",
          "say": [
            [
              "El hijo hereda directamente.",
              " Los nietos entran más tarde, por la herencia del propio hijo."
            ],
            [
              "Los nietos heredan en lugar del hijo",
              ", por representación, directamente en la sucesión de los abuelos."
            ],
            [
              "Son dos sucesiones en cadena",
              ": el hijo llegó a heredar, y su parte pasa a los nietos. En Brasil, las dos pueden avanzar juntas."
            ]
          ]
        },
        "far": {
          "heading": "Lo que se puede hacer desde donde usted está",
          "items": [
            [
              "Poder",
              "Usted firma un poder en el consulado de Brasil o ante un notario de su país, y yo lo represento aquí."
            ],
            [
              "Apostilla y traducción",
              "Los documentos extranjeros reciben la apostilla del Convenio de La Haya (o la legalización consular, en los países que no lo adoptaron) y una traducción jurada en Brasil. Le indico exactamente qué documentos hacen falta y en qué orden."
            ],
            [
              "CPF",
              "El heredero extranjero necesita un CPF, el registro de persona física de Brasil. Se obtiene por el consulado o por los canales de la Receita Federal, sin viajar."
            ],
            [
              "Videollamadas",
              "Las reuniones son por videollamada, en su huso horario, en portugués, inglés o español."
            ],
            [
              "Registros de Brasil",
              "Las partidas de nacimiento, matrimonio y defunción de los abuelos, las matrículas de los inmuebles y otros registros brasileños los obtengo yo desde aquí."
            ]
          ]
        },
        "steps": {
          "heading": "Del primer contacto al bien registrado",
          "items": [
            [
              "Primer análisis",
              "Usted responde un cuestionario breve sobre la familia y los bienes. Con él, le digo si hay camino y qué falta saber."
            ],
            [
              "Mapa de la familia",
              "Armamos el árbol de los herederos con las partidas de cada generación, en Brasil y en el exterior."
            ],
            [
              "Búsqueda de bienes",
              "Inmuebles, cuentas, vehículos y otros bienes se buscan en los registros públicos a partir de los datos que existen."
            ],
            [
              "Notaría o juzgado",
              "Si todos están de acuerdo, el inventario suele hacerse en notaría, en general de forma más simple. Sin acuerdo, o cuando la ley lo exige, va al juzgado. Le explico qué camino corresponde a su caso."
            ],
            [
              "Impuesto y registro",
              "El impuesto sobre la herencia (ITCMD) se paga al estado brasileño, según las reglas de cada uno, y la partición se inscribe en el registro de inmuebles."
            ],
            [
              "Después de la partición",
              "Con el bien a su nombre, usted decide: conservarlo, alquilarlo o venderlo. En la venta hay impuesto sobre la ganancia y reglas para enviar el dinero al exterior, y el camino se planifica antes."
            ]
          ]
        },
        "time": {
          "heading": "Por qué conviene mirarlo ahora, sin prisa y sin alarma",
          "lead": "No hay plazo que impida abrir un inventario años después. Pero el tiempo detenido trae costos y riesgos que conviene conocer.",
          "items": [
            [
              "Multa en el impuesto",
              "Los estados cobran una multa cuando el inventario empieza después del plazo legal de dos meses desde el fallecimiento."
            ],
            [
              "Deudas del inmueble",
              "El impuesto inmobiliario (IPTU) y las tasas atrasadas pueden llevar el inmueble a remate."
            ],
            [
              "Ocupación",
              "Quien ocupa un inmueble durante muchos años como dueño puede pedir la usucapión."
            ],
            [
              "Herencia sin heredero conocido",
              "Cuando nadie se presenta, la ley prevé que, con el tiempo, la herencia puede pasar al municipio."
            ],
            [
              "Inventario hecho sin usted",
              "Si otros parientes hicieron el inventario sin incluir su parte, hay camino para reclamarla, pero con un plazo contado desde el fallecimiento."
            ]
          ]
        },
        "bring": {
          "heading": "Lo que ayuda a empezar",
          "note": "No hace falta tenerlo todo. El primer análisis sirve justamente para descubrir lo que falta.",
          "items": [
            "El nombre completo de los abuelos y, si las sabe, las fechas de nacimiento y de fallecimiento",
            "La última ciudad o el último domicilio de ellos en Brasil",
            "Quiénes son los hijos, nietos y bisnietos, y en qué países viven",
            "Partidas, escrituras, cartas o fotos que la familia guardó",
            "Lo que se sabe o se recuerda sobre los bienes"
          ]
        },
        "words": {
          "heading": "Palabras que usted va a oír",
          "items": [
            [
              "Inventário (inventario)",
              "El proceso que reúne los bienes de quien falleció y los divide entre los herederos."
            ],
            [
              "Partilha (partición)",
              "La división de los bienes entre los herederos, al final del inventario."
            ],
            [
              "Cartório",
              "La notaría, donde se hace el inventario cuando todos están de acuerdo, y el registro de inmuebles, donde se inscribe la partición."
            ],
            [
              "Matrícula",
              "El registro del inmueble, con la historia de sus dueños."
            ],
            [
              "CPF",
              "El número de registro de persona física en la Receita Federal, exigido a todo heredero, brasileño o no."
            ],
            [
              "ITCMD",
              "El impuesto estatal sobre la herencia."
            ],
            [
              "Apostilla",
              "El sello del Convenio de La Haya que hace valer en Brasil un documento extranjero."
            ]
          ]
        },
        "faq": {
          "heading": "Preguntas frecuentes",
          "items": [
            [
              "¿Necesito hablar portugués?",
              "No. Esta página, el primer análisis y las conversaciones pueden ser en español o en inglés. Solo los documentos del proceso necesitan traducción jurada."
            ],
            [
              "No hablo portugués y no conozco a nadie en Brasil. ¿Por dónde empiezo?",
              "Por el primer análisis, en su idioma. Usted me cuenta lo que sabe, y yo le digo qué se puede hacer y cuáles son los próximos pasos. No necesita a nadie en Brasil para empezar."
            ],
            [
              "¿Tengo que viajar a Brasil?",
              "Por regla general, no. Con un poder y documentos apostillados, todo el proceso puede conducirse desde aquí."
            ],
            [
              "Mis abuelos fallecieron hace muchos años. ¿Todavía se puede?",
              "Sí. El inventario puede abrirse en cualquier momento. El retraso suele generar una multa en el impuesto, y algunos riesgos crecen con el tiempo; por eso conviene empezar el análisis."
            ],
            [
              "Soy bisnieto. ¿También puedo heredar?",
              "Puede, si las generaciones entre usted y su bisabuelo fallecieron antes que él, o si la herencia llegó a pasar por ellas. El árbol de la familia muestra su lugar."
            ],
            [
              "¿Mis parientes en Brasil tienen que estar de acuerdo?",
              "Para el inventario en notaría, sí: todos los herederos deben estar de acuerdo. Sin acuerdo, el camino es el juzgado, que decide la partición."
            ],
            [
              "¿Y si hay testamento?",
              "El testamento no impide el inventario. Se incorpora al proceso y, según el caso, la notaría sigue siendo posible."
            ],
            [
              "¿Puedo recibir el dinero en el exterior?",
              "Sí. Después de la partición, la venta del bien y el envío del dinero siguen las reglas de cambio y el impuesto de Brasil sobre la ganancia. Esto se planifica con usted antes de la venta."
            ],
            [
              "¿Cómo sé que hablo con un abogado registrado en Brasil?",
              "Todo abogado brasileño tiene una inscripción pública en la OAB, el Colegio de Abogados de Brasil. Usted puede verificar la mía en el Registro Nacional de Abogados (cna.oab.org.br), por el nombre Rodney Rinaldi o por la inscripción OAB/SP 417.198."
            ],
            [
              "¿Cuánto cuesta?",
              "Los honorarios dependen del caso y se acuerdan por escrito después del primer análisis, antes de cualquier etapa. El impuesto, las partidas, las traducciones y las tasas notariales son costos aparte, que le explico de antemano."
            ]
          ]
        },
        "limits": {
          "heading": "Lo que esta página no hace",
          "items": [
            "Este texto explica en términos generales. Cada familia tiene su historia, y el camino correcto depende de los documentos y de las leyes de cada país involucrado.",
            "No hay promesa de resultado ni de plazo: cada inventario depende de los herederos, de los documentos y de los organismos involucrados.",
            "Las cuestiones fiscales en su país de residencia deben verse con un profesional de allí."
          ]
        },
        "final": "La herencia de su familia en Brasil tiene camino, incluso desde lejos",
        "situationLine": "¿Vive fuera de Brasil y tiene una herencia aquí? Vea cómo funciona la sucesión a distancia."
      }
    ],
  },
];

export const serviceById = (id: string): Service | undefined => services.find((s) => s.id === id);

/** A published service: in the sitemap, open to search engines and linked from its situation. */
export const isLiveService = (s: Service): boolean => !s.draft;
