// Sites de clientes entregues pela Stein Technology.
// Regra: nome, link e captura de um cliente só aparecem no site com a autorização dele
// (`authorized: true`) e com o link conferido. A fonte de cada item está em docs/CASES.md.

export type ClientCase = {
  slug: string
  client: string
  segment: string
  summary: string
  delivered: readonly string[]
  url: string
  image: string
  alt: string
  /** Só vira `true` depois que o cliente autorizar aparecer e o link estiver no ar. */
  authorized: boolean
}

export const clientCases: readonly ClientCase[] = [
  {
    slug: 'hr-colchoes',
    client: 'HR Colchões',
    segment: "Distribuidor de colchões e camas Eko'7 · Porto Alegre/RS",
    summary: 'Site com o catálogo completo da loja e atendimento direto pelo WhatsApp, para uma venda que começa na conversa.',
    delivered: ['Catálogo por categoria e busca', 'Botão de WhatsApp fixo no site', 'SEO, política de privacidade e aviso de cookies'],
    url: 'https://hrcolchoes.com',
    image: '/media/cases/hr-colchoes.webp',
    alt: 'Catálogo do site da HR Colchões, com colchões, camas articuladas, camas e box, poltronas, travesseiros e acessórios',
    authorized: false,
  },
  {
    slug: 'luciano-advocacia',
    client: 'Luciano Laini Advocacia',
    segment: 'Advocacia e consultoria jurídica',
    summary: 'Página de apresentação do escritório, com as áreas de atuação e o contato com o advogado em um toque.',
    delivered: ['Áreas de atuação e perguntas frequentes', 'Contato direto pelo WhatsApp', 'Layout para celular'],
    url: 'https://lucianoadv.steintechnology.com.br',
    image: '/media/cases/luciano-advocacia.webp',
    alt: 'Página inicial do site Luciano Advocacia, com a chamada "Defenda seus direitos com estratégia e agilidade"',
    authorized: false,
  },
]

export const publishedCases = clientCases.filter(c => c.authorized)
