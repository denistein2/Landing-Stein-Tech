import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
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
      {'demo' in product && product.demo && <figure className="product-shot">
        <a href={product.demo.url} target="_blank" rel="noopener noreferrer" aria-label={'Abrir demonstração do ' + product.name + ' em nova aba'}>
          <Image src={product.demo.image} alt={product.demo.alt} width={1440} height={900} sizes="(max-width: 900px) 100vw, 1100px"/>
        </a>
        <figcaption><span>{product.demo.caption}</span><a className="card-link" href={product.demo.url} target="_blank" rel="noopener noreferrer">Ver demonstração <ArrowUpRight size={16}/></a></figcaption>
      </figure>}
      <div className="actions"><Link className="card-link" href="/produtos">← Voltar aos produtos</Link></div>
    </section>
  </>
}
