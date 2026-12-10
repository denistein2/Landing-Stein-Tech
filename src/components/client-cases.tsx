import Image from 'next/image'
import { ArrowUpRight, Check } from 'lucide-react'
import { Eyebrow } from '@/components/ui'
import { publishedCases, type ClientCase } from '@/lib/cases'

function CaseCard({ item }: { item: ClientCase }) {
  return <article className="case-card">
    <a className="case-shot" href={item.url} target="_blank" rel="noopener noreferrer" aria-label={'Abrir o site de ' + item.client + ' em nova aba'} data-event="cta_click" data-context={new URL(item.url).origin}>
      <Image src={item.image} alt={item.alt} width={1440} height={900} sizes="(max-width: 760px) 100vw, 560px"/>
    </a>
    <div className="case-body">
      <p className="category">{item.segment}</p>
      <h3>{item.client}</h3>
      <p>{item.summary}</p>
      <ul className="case-delivered">{item.delivered.map(d => <li key={d}><Check size={16} aria-hidden="true"/>{d}</li>)}</ul>
      <a className="card-link" href={item.url} target="_blank" rel="noopener noreferrer">Ver o site<ArrowUpRight size={17}/></a>
    </div>
  </article>
}

/** Seção de sites entregues. Não aparece enquanto nenhum cliente tiver autorizado. */
export function ClientCases() {
  if (publishedCases.length === 0) return null
  return <section className="section section-line" id="clientes"><div className="shell">
    <div className="section-head"><div><Eyebrow>Sites Entregues</Eyebrow><h2>Quem já está no ar com a Stein Technology</h2></div></div>
    <div className="case-grid">{publishedCases.map(item => <CaseCard item={item} key={item.slug}/>)}</div>
  </div></section>
}
