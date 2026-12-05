import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ButtonLink, Intro } from '@/components/ui'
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
  return metadata(product.name, product.summary, '/produtos/' + product.slug)
}

export default async function Page({ params }: Props) {
  const product = find((await params).slug)
  if (!product) notFound()
  return <><PageEvents path={'/produtos/' + product.slug} product={product.slug}/>
    <Intro label={product.category} title={product.name} text={product.intro}>
      <div className="actions"><span className="status">{product.status}</span></div>
      <ButtonLink href={contactHref(product.slug)}>Conversar sobre o projeto</ButtonLink>
    </Intro>
    <section className="shell inner-content"><div className="info-grid">{product.points.map(([title, description]) => <article className="info-card" key={title}><h2>{title}</h2><p>{description}</p></article>)}</div>
      <div className="actions"><Link className="card-link" href="/produtos">← Voltar aos produtos</Link></div>
    </section>
  </>
}
