import { Storefront } from '@/components/storefront'
import { CounterDemo } from '@/components/counter-demo'
import { Questions, ServiceData } from '@/components/landing'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ButtonLink, Intro, Eyebrow, WhatsAppLink } from '@/components/ui'
import { PageEvents } from '@/components/telemetry'
import { contactHref, products } from '@/lib/site'
import { metadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }))
const find = (slug: string) => products.find(product => product.slug === slug)

export async function generateMetadata({ params }: Props) {
  const product = find((await params).slug)
  if (!product) notFound()
  const title = product.slug === 'erp-food-control' ? 'ERP Food Control para docerias e confeitarias' : product.name
  return metadata(title, product.summary, '/produtos/' + product.slug)
}

export default async function Page({ params }: Props) {
  const product = find((await params).slug)
  if (!product) notFound()
  return <><PageEvents path={'/produtos/' + product.slug} product={product.slug}/>
    <ServiceData name={product.name} path={'/produtos/' + product.slug} description={product.summary}/>
    {product.slug === 'erp-food-control' ? <section className="shell landing-split">
      <div>
        <Eyebrow>Docerias e confeitarias · {product.status}</Eyebrow>
        <h1>{product.name}</h1>
        <p>{product.intro}</p>
        <div className="actions">
          <ButtonLink href="#vitrine" down>Ver vitrine da doceria</ButtonLink>
          <ButtonLink href={contactHref(product.slug)} variant="secondary">Conversar sobre o projeto</ButtonLink>
          <WhatsAppLink interest={product.slug}/>
        </div>
      </div>
      <CounterDemo/>
    </section> : <Intro label={product.category} title={product.name} text={product.intro}>
      <div className="actions"><span className="status">{product.status}</span></div>
      <ButtonLink href={contactHref(product.slug)}>Conversar sobre o projeto</ButtonLink>
    </Intro>}
    {'demo' in product && product.demo && <Storefront demo={product.demo}/>}
    <section className="shell inner-content"><div className="info-grid">{product.points.map(([title, description]) => <article className="info-card" key={title}><h2>{title}</h2><p>{description}</p></article>)}</div>
      <div className="actions"><Link className="card-link" href="/produtos">← Voltar aos produtos</Link></div>
    </section>
    {product.slug === 'erp-food-control' && <Questions items={[
      ['O que o ERP já faz no balcão?', 'Registra a venda, movimenta o estoque do balcão, guarda o histórico e permite o estorno. Esse fluxo foi comprovado em ambiente controlado.'],
      ['A encomenda com sinal já funciona no ERP?', 'Ainda não. Está em desenvolvimento. A simulação mostra a conta: em uma encomenda de R$ 79,90 com R$ 39,95 de sinal, faltam R$ 39,95 na retirada.'],
      ['O pedido da vitrine entra no caixa?', 'A vitrine é uma demonstração independente. Ela não registra vendas nem recebe pagamentos.'],
      ['Posso conhecer o sistema com a rotina da minha loja?', 'Sim. Conte como sua equipe organiza vendas, encomendas e estoque para combinar uma apresentação sob demanda.'],
    ]}/>}
  </>
}
