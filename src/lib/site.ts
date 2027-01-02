import { commercialNumber } from './commercial'

export const site = {
  name: 'Stein Technology',
  description: 'Engenharia de software, automação e sistemas inteligentes para empresas que querem vender mais e operar com eficiência.',
  url: process.env.SITE_URL || 'https://steintechnology.com.br',
  whatsapp: commercialNumber(process.env.COMMERCIAL_WHATSAPP),
}

export const products = [
  {
    slug: 'erp-food-control', name: 'ERP Food Control', category: 'Gestão para Alimentação',
    status: 'Sob demanda', icon: 'food', color: 'green',
    summary: 'Sistema para docerias e confeitarias com venda no balcão, controle de estoque e conferência de caixa.',
    intro: 'Acompanhe as vendas da sua doceria, confira o estoque do balcão e veja quanto falta receber na retirada de uma encomenda.',
    points: [
      ['Venda no balcão', 'Registre os produtos vendidos e consulte o histórico do ponto de venda.'],
      ['Estoque', 'Confira a movimentação dos produtos que saíram do balcão.'],
      ['Conferência de caixa', 'Compare os valores das vendas e dos estornos com o que foi recebido.'],
    ],
    demo: {
      url: 'https://stein-vitrine-natal.vercel.app/',
      image: '/media/erp-food-control-vitrine.webp',
      alt: 'Vitrine de Natal de uma confeitaria fictícia, com cardápio, contagem para encomendas e pedido pelo WhatsApp',
      caption: 'Demonstração: vitrine de pedidos de uma confeitaria fictícia. Nenhum pedido é registrado.',
    },
  },
  {
    slug: 'service-desk', name: 'Stein Service Desk', category: 'Atendimento e Suporte',
    status: 'Sob demanda', icon: 'support', color: 'violet',
    summary: 'Organização de chamados, triagem e registros de atendimento.',
    intro: 'Uma base pronta para levar cada chamado da triagem ao registro e à revisão do encerramento, ajustada ao fluxo de atendimento da sua equipe.',
    points: [
      ['Triagem', 'Organização e priorização de chamados com o fluxo IRO.'],
      ['Registro', 'Documentação do atendimento com AutoLog.'],
      ['Revisão', 'Revisão de qualidade antes do encerramento.'],
      ['Escopo', 'De acordo com a sua necessidade.'],
    ],
  },
  {
    slug: 'agent-factory', name: 'Stein Agent Factory', category: 'Agentes de IA',
    status: 'Sob demanda', icon: 'factory', color: 'violet',
    summary: 'Engenharia para especificar e orquestrar agentes de inteligência artificial.',
    intro: 'Especificações, ferramentas e governança para agentes executarem tarefas de forma rastreável, configurados para os processos da sua empresa.',
    points: [
      ['Engenharia de agentes', 'Especificação, execução, verificação e entrega com trilha de auditoria.'],
      ['Escopo', 'De acordo com a sua necessidade.'],
    ],
  },
  {
    slug: 'agent-content', name: 'Agent Content', category: 'Inteligência Editorial',
    status: 'Sob demanda', icon: 'content', color: 'green',
    summary: 'Fluxos de inteligência editorial, conteúdo e automação de marketing.',
    intro: 'Fluxos editoriais e skills para pesquisa e produção de conteúdo, adaptados à voz e aos canais da sua marca.',
    points: [
      ['Pesquisa editorial', 'Pauta, pesquisa e produção de conteúdo assistida por IA.'],
      ['Escopo', 'De acordo com a sua necessidade.'],
    ],
  },
] as const

export type Product = typeof products[number]
export const nav = [
  { href: '/solucoes', label: 'Soluções' },
  { href: '/produtos', label: 'Produtos' },
  { href: '/consultoria', label: 'Consultoria' },
  { href: '/time', label: 'Time' },
  { href: '/sobre', label: 'Sobre' },
]
export const consultation = { slug: 'consultoria', name: 'Consultoria de IA' } as const
export const interests = [...products, consultation,
  { slug: 'parceria', name: 'Quero ser parceiro' },
  { slug: 'outra', name: 'Outra solução' },
] as const
export const contactHref = (slug?: string) => '/contato' + (slug ? '?solucao=' + slug : '')
export const partner = {
  name: 'FunilMaker',
  url: 'https://funilmaker.com.br/?utm_source=steintech&utm_medium=parceiro',
}
export const steps = [
  ['Diagnóstico', 'Ouvimos a equipe e mapeamos onde o processo trava.'],
  ['Escopo', 'Combinamos o que será feito, em que ordem e como avaliar.'],
  ['Implantação', 'Avançamos em etapas, com validação de quem usa no dia a dia.'],
  ['Acompanhamento', 'Revisamos os resultados e ajustamos o que for preciso.'],
]
export const team: { role: string, name?: string, photo?: string, linkedin?: string, bio: string, skills: string[] }[] = [
  { role: 'CTO', name: 'Antonio Stein', photo: '/team/antonio-stein.webp', linkedin: 'https://www.linkedin.com/in/antonio-stein/', bio: 'Mais de 8 anos em TI, com foco em desenvolvimento de produto: da arquitetura e integrações à entrega de sistemas que rodam no dia a dia das empresas.', skills: ['Arquitetura de software', 'Integrações e APIs', 'Automação com IA'] },
  { role: 'CEO', name: 'Denis Stein', photo: '/team/denis-stein.webp', linkedin: 'https://www.linkedin.com/in/denis-stein-609100120/', bio: 'Responsável pela gestão e pelo marketing da Stein Technology: conduz a estratégia comercial, o posicionamento da marca e o relacionamento com os clientes.', skills: ['Gestão', 'Marketing', 'Relacionamento comercial'] },
  { role: 'Product Owner', bio: 'Vai traduzir a necessidade do cliente em escopo, prioridades e entregas.', skills: ['Descoberta', 'Backlog', 'Validação'] },
]
