import { partner, products } from '../site'
import type { CatalogItem } from './types'
import { normalize, tokens } from './text'

// Dores que cada produto/serviço atende. Curadoria explícita: o modelo não inventa.
const productProblems: Record<string, string[]> = {
  'erp-food-control': ['erp', 'estoque', 'pedidos', 'ponto de venda', 'pdv', 'food service', 'restaurante', 'gestão', 'balcão'],
  'service-desk': ['atendimento', 'suporte', 'chamados', 'triagem', 'sac', 'help desk'],
  'agent-factory': ['automação', 'agentes de ia', 'orquestração', 'processos repetitivos', 'ia', 'integração de ia'],
  'agent-content': ['conteúdo', 'editorial', 'marketing', 'redes sociais', 'copy', 'pauta'],
}

export const catalog: CatalogItem[] = [
  ...products.map(product => ({
    id: product.slug,
    name: product.name,
    category: product.category,
    summary: product.summary,
    problems: productProblems[product.slug] ?? [],
    href: `/produtos/${product.slug}`,
    sourceRef: `catalog:${product.slug}` as `catalog:${string}`,
    kind: 'product' as const,
  })),
  {
    id: 'funilmaker',
    name: partner.name,
    category: 'CRM de vendas',
    summary: 'CRM de vendas com WhatsApp oficial, para organizar leads e acompanhar negociações.',
    problems: ['vendas', 'crm', 'funil', 'leads', 'whatsapp', 'conversão', 'site'],
    href: partner.url,
    sourceRef: 'catalog:funilmaker',
    kind: 'partner',
  },
  {
    id: 'consultoria-marketing',
    name: 'Consultoria de marketing',
    category: 'Marketing e posicionamento',
    summary: 'Diagnóstico de posicionamento, site e canais para transformar mais visitas em conversas.',
    problems: ['marketing', 'site', 'posicionamento', 'divulgação', 'vendas', 'conversão'],
    href: '/contato?solucao=consultoria-marketing',
    sourceRef: 'catalog:consultoria-marketing',
    kind: 'service',
  },
  {
    id: 'integracao-sistemas',
    name: 'Integração de sistemas',
    category: 'Integrações',
    summary: 'Ferramentas conversando sem planilha no meio, com dados no lugar certo.',
    problems: ['integração', 'sistemas', 'planilhas', 'erp', 'crm', 'api'],
    href: '/contato?solucao=integracao-sistemas',
    sourceRef: 'catalog:integracao-sistemas',
    kind: 'service',
  },
  {
    id: 'automacao-processos',
    name: 'Automação de processos',
    category: 'Automação',
    summary: 'Menos tarefa repetitiva, com revisão humana onde importa.',
    problems: ['automação', 'processos', 'tarefas repetitivas', 'nota fiscal', 'financeiro'],
    href: '/contato?solucao=automacao-processos',
    sourceRef: 'catalog:automacao-processos',
    kind: 'service',
  },
  {
    id: 'indicadores',
    name: 'Indicadores empresariais',
    category: 'Dados e gestão',
    summary: 'Os números certos para decidir prioridades, em um painel simples.',
    problems: ['indicadores', 'dashboard', 'relatório', 'métricas', 'faturamento', 'gestão'],
    href: '/contato?solucao=indicadores',
    sourceRef: 'catalog:indicadores',
    kind: 'service',
  },
]

/** Busca lexical simples no catálogo, limitada a 5 itens. */
export function searchCatalog(query: string, category?: string): CatalogItem[] {
  const queryTokens = tokens(query)
  const categoryKey = category ? normalize(category) : ''
  const scored = catalog
    .filter(item => !categoryKey || normalize(item.category).includes(categoryKey))
    .map(item => {
      const haystack = normalize([item.name, item.category, item.summary, ...item.problems].join(' '))
      const score = queryTokens.filter(token => haystack.includes(token)).length
      return { item, score }
    })
    .filter(({ score }) => queryTokens.length === 0 || score > 0)
    .sort((a, b) => b.score - a.score)

  return scored.slice(0, 5).map(({ item }) => item)
}

export function catalogById(id: string): CatalogItem | undefined {
  return catalog.find(item => item.id === id)
}
