export const site = {
  name: 'SteinTech',
  description: 'Engenharia de software, automação e sistemas inteligentes para empresas que querem vender mais e operar com eficiência.',
  url: process.env.SITE_URL || 'https://steintechnology.com.br',
  whatsapp: process.env.COMMERCIAL_WHATSAPP?.match(/^\d{10,15}$/)?.[0],
}

export const products = [
  {
    slug: 'erp-food-control', name: 'ERP Food Control', category: 'Gestão para Alimentação',
    status: 'Em desenvolvimento', icon: 'food', color: 'green',
    summary: 'Projeto de ERP e ponto de venda para negócios de alimentação.',
    intro: 'Um ERP para rotinas de food service. O fluxo mínimo de venda e estorno no PDV tem evidência em teste controlado. A adoção dos demais módulos depende de validação de cada operação.',
    points: [
      ['Vendas', 'Fluxo controlado de venda simples por Pix, histórico e estorno.'],
      ['Estoque', 'O ensaio de venda documentado contempla estoque de balcão.'],
      ['Escopo em validação', 'Produção, encomendas e gestão financeira devem ser avaliadas conforme a operação.'],
    ],
  },
  {
    slug: 'service-desk', name: 'SteinTech Service Desk', category: 'Atendimento e Suporte',
    status: 'Em desenvolvimento', icon: 'support', color: 'violet',
    summary: 'Projeto para organizar chamados, triagem e registros de atendimento.',
    intro: 'O projeto ensaia, em cenário de laboratório, o caminho de um chamado da triagem ao registro de atendimento e à revisão do encerramento.',
    points: [
      ['Triagem', 'Organização de chamados com apoio do fluxo IRO.'],
      ['Registro', 'Sessão simulada com AutoLog para documentar o atendimento.'],
      ['Revisão', 'Gate de qualidade para revisar evidências antes do encerramento.'],
    ],
  },
  {
    slug: 'agent-factory', name: 'SteinTech Agent Factory', category: 'Agentes de IA',
    status: 'Em desenvolvimento', icon: 'factory', color: 'violet',
    summary: 'Projeto de engenharia para especificar e orquestrar agentes de inteligência artificial.',
    intro: 'O projeto reúne especificações, ferramentas e governança para execução rastreável de missões por agentes. A referência disponível exercita um circuito sintético.',
    points: [['Engenharia de agentes', 'Especificação, execução, verificação e handoff com trilha de evidência.']],
  },
  {
    slug: 'agent-content', name: 'Agent Content', category: 'Inteligência Editorial',
    status: 'Em desenvolvimento', icon: 'content', color: 'green',
    summary: 'Pesquisa de fluxos de inteligência editorial, conteúdo e automação de marketing.',
    intro: 'O projeto reúne propostas editoriais e skills para pesquisa e produção. A oferta comercial segue em avaliação.',
    points: [['Pesquisa editorial', 'Exploração de fluxos de pauta, pesquisa e produção assistida.']],
  },
] as const

export type Product = typeof products[number]
export const nav = [
  { href: '/solucoes', label: 'Soluções' },
  { href: '/produtos', label: 'Produtos' },
  { href: '/time', label: 'Time' },
  { href: '/sobre', label: 'Sobre' },
]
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
export const team = ['Dev', 'Product Owner', 'Manager & Marketing']
