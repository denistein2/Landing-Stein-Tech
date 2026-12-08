import type { PlaybookEntry } from './types'
import { tokens } from './text'

/**
 * Playbook curado: liga uma dor de negócio a uma hipótese de melhoria e aos
 * produtos/serviços que fazem sentido. O modelo não inventa essa ligação.
 */
export const playbook: PlaybookEntry[] = [
  {
    id: 'vendas',
    pain: 'Poucas vendas e leads sem acompanhamento',
    keywords: ['poucas vendas', 'vender mais', 'vendas', 'leads', 'lead', 'crm', 'funil', 'conversão', 'site ruim', 'site', 'whatsapp', 'prospectar', 'clientes'],
    solution: 'Organizar a captação e o acompanhamento com um CRM e revisar posicionamento e site.',
    productIds: ['funilmaker', 'consultoria-marketing'],
    discoveryQuestions: ['Onde os contatos chegam hoje?', 'Você acompanha cada negociação?', 'O site explica o que você vende?'],
  },
  {
    id: 'erp',
    pain: 'Estoque, pedidos e ponto de venda sem controle',
    keywords: ['erp', 'estoque', 'pedido', 'pedidos', 'ponto de venda', 'pdv', 'restaurante', 'food service', 'gestão', 'balcão', 'cardápio'],
    solution: 'Centralizar venda, estoque e pedidos em um ERP adaptado à operação de alimentação.',
    productIds: ['erp-food-control'],
    discoveryQuestions: ['Como você controla estoque e pedidos hoje?', 'Quantos pontos de venda?', 'Usa PDV?'],
  },
  {
    id: 'atendimento',
    pain: 'Atendimento e chamados sem organização',
    keywords: ['atendimento', 'suporte', 'chamado', 'chamados', 'sac', 'triagem', 'help desk', 'reclamação'],
    solution: 'Organizar triagem, registro e revisão de qualidade do atendimento.',
    productIds: ['service-desk'],
    discoveryQuestions: ['Quantos chamados chegam por dia?', 'Como registra hoje?', 'Quem faz a triagem?'],
  },
  {
    id: 'automacao',
    pain: 'Tarefas repetitivas consumindo a equipe',
    keywords: ['automação', 'automatizar', 'tarefa repetitiva', 'tarefas repetitivas', 'processo manual', 'processos', 'ia', 'inteligência artificial', 'agente', 'agentes'],
    solution: 'Automatizar o processo com revisão humana e uma trilha rastreável.',
    productIds: ['agent-factory', 'automacao-processos'],
    discoveryQuestions: ['Qual tarefa mais consome tempo?', 'Onde entram planilhas?', 'Quem revisa o resultado?'],
  },
  {
    id: 'conteudo',
    pain: 'Conteúdo e marketing sem constância',
    keywords: ['conteúdo', 'conteudos', 'marketing', 'redes sociais', 'editorial', 'copy', 'pauta', 'blog', 'instagram'],
    solution: 'Estruturar pesquisa, produção e distribuição de conteúdo com apoio de IA.',
    productIds: ['agent-content', 'consultoria-marketing'],
    discoveryQuestions: ['Quem produz conteúdo hoje?', 'Quais canais?', 'Com que frequência?'],
  },
  {
    id: 'integracao',
    pain: 'Sistemas que não conversam e planilhas no meio',
    keywords: ['integração', 'integrar', 'sistemas', 'planilha', 'planilhas', 'api', 'dados'],
    solution: 'Conectar as ferramentas para o dado chegar no lugar certo, sem redigitação.',
    productIds: ['integracao-sistemas'],
    discoveryQuestions: ['Quais sistemas usa?', 'O que é digitado duas vezes?', 'Onde a planilha entra?'],
  },
  {
    id: 'indicadores',
    pain: 'Falta de números para decidir',
    keywords: ['indicadores', 'dashboard', 'relatório', 'relatórios', 'métricas', 'números', 'faturamento'],
    solution: 'Montar um painel com os indicadores que a operação já tem, sem inventar número.',
    productIds: ['indicadores', 'integracao-sistemas'],
    discoveryQuestions: ['Quais números acompanha?', 'Com que frequência?', 'Onde vê esses dados?'],
  },
]

/** Retorna até `limit` entradas do playbook que casam com a dor descrita. */
export function findPlaybookMatches(problem: string, limit = 3): PlaybookEntry[] {
  const problemTokens = tokens(problem)
  if (problemTokens.length === 0) return []
  return playbook
    .map(entry => {
      const haystack = tokens([entry.pain, ...entry.keywords].join(' ')).join(' ')
      const score = problemTokens.filter(token => haystack.includes(token)).length
      return { entry, score }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => entry)
}

export function playbookById(id: string): PlaybookEntry | undefined {
  return playbook.find(entry => entry.id === id)
}
