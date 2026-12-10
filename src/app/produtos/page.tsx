import Image from 'next/image'
import { ButtonLink, Eyebrow, Intro, PartnerSymbol, ProductCard } from '@/components/ui'
import { SkillsSection } from '@/components/skills-section'
import { CadeiaDoodle } from '@/components/doodles'
import { PageEvents } from '@/components/telemetry'
import { partner, products } from '@/lib/site'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'Conheça o FunilMaker, nosso parceiro em CRM de vendas, e as soluções sob demanda da Stein Technology para alimentação, suporte, agentes de IA e inteligência editorial.'
export const metadata = createMetadata('Produtos', description, '/produtos')

const partnerHighlights = [
  ['Retorno ao cliente', 'Cada conversa com um próximo passo definido, para o contato não esfriar.'],
  ['Funil de vendas', 'Oportunidades separadas por etapa, do primeiro oi ao fechamento.'],
  ['Visão da equipe', 'Quem está atendendo quem, e onde as negociações estão paradas.'],
]

export default function Page() {
  return <><PageEvents path="/produtos"/><Intro label="Ecossistema Stein Technology" title="Produtos." text={description}/>
    <SkillsSection/>
    <div className="shell section-head partner-head"><div><Eyebrow>Quem caminha com a Stein Technology</Eyebrow><h2>Nossos parceiros</h2></div></div>
    <section className="shell partner" id="parceiro" aria-labelledby="parceiro-titulo">
      <div>
        <h2 id="parceiro-titulo" className="partner-title"><PartnerSymbol/>{partner.name}</h2>
        <p className="partner-lead">CRM de vendas com WhatsApp oficial</p>
        <p>Uma opção para quem vende conversando e precisa acompanhar cada negociação sem depender da memória de ninguém.</p>
        <ul>{partnerHighlights.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ul>
        <ButtonLink href={partner.url} external>Conhecer o FunilMaker</ButtonLink>
      </div>
      <figure className="partner-shot">
        <Image src="/media/funilmaker-painel.png" alt="Painel do FunilMaker com o funil de vendas organizado em etapas" width={1282} height={559} unoptimized/>
        <figcaption>Tela de demonstração do FunilMaker, com dados fictícios.</figcaption>
      </figure>
    </section>
    <section className="shell inner-content" id="projetos" aria-labelledby="projetos-titulo">
      <div className="section-head"><div><Eyebrow>Feito na Stein Technology</Eyebrow><h2 id="projetos-titulo">Nossos projetos</h2></div></div>
      <div className="product-grid catalog">{products.map(product => <ProductCard key={product.slug} product={product}/>)}</div>
      <CadeiaDoodle/>
    </section>
  </>
}
