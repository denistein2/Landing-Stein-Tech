import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { BecomePartnerCard, ButtonLink, Eyebrow, PartnerCard, ProductCard, WhatsAppLink } from '@/components/ui'
import { ContactForm } from '@/components/contact-form'
import { HeroVideo } from '@/components/hero-video'
import { PageEvents } from '@/components/telemetry'
import { configuredDelivery } from '@/lib/lead-delivery'
import { products, site, steps } from '@/lib/site'
import { metadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata('SteinTech — Soluções para empresas', site.description, '/')
// A disponibilidade do formulário e o WhatsApp dependem do ambiente em execução, não do build.
export const dynamic = 'force-dynamic'

export default function Home() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url }
  return <>
    <PageEvents path="/"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}/>
    <section className="hero">
      <HeroVideo/>
      <div className="shell hero-content">
      <div className="hero-copy">
        <h1>Ajudamos empresas a <em>vender mais</em> e perder menos tempo.</h1>
        <p>Criamos soluções para tirar o trabalho repetitivo do caminho e deixar a equipe focada nos clientes.</p>
        <div className="actions"><ButtonLink href="#contato" down>Fale conosco</ButtonLink><ButtonLink href="/produtos#parceiro" variant="secondary">Conhecer o CRM FunilMaker</ButtonLink></div>
      </div>
      </div>
    </section>
    <section className="section section-glow glow-violet" id="parceiros"><div className="shell">
      <div className="section-head"><div><Eyebrow>Quem Caminha com a SteinTech</Eyebrow><h2>Parceiros</h2></div></div>
      <div className="partner-grid"><PartnerCard/><BecomePartnerCard/></div>
    </div></section>
    <section className="section section-alt section-glow glow-right" id="projetos"><div className="shell">
      <div className="section-head"><div><Eyebrow>Feito na SteinTech</Eyebrow><h2>Nossos projetos</h2></div><div className="section-note"><p>Iniciativas em construção. Escopo e disponibilidade são avaliados caso a caso.</p><Link className="card-link" href="/produtos">Ver todos os projetos <ArrowUpRight size={17}/></Link></div></div>
      <div className="product-grid">{products.map(product => <ProductCard product={product} key={product.slug}/>)}</div>
    </div></section>
    <section className="section section-line"><div className="shell process">
      <div><Eyebrow>Como Trabalhamos</Eyebrow><h2>Do diagnóstico ao acompanhamento.</h2></div>
      <ol className="steps">{steps.map(([title, text], index) => <li key={title}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
    </div></section>
    <section className="section section-line section-glow glow-right" id="contato"><div className="shell contact-grid home-contact">
      <div><Eyebrow>Contato</Eyebrow><h2>Vamos conversar sobre sua empresa.</h2><p>Conte onde a equipe perde tempo ou vendas. Avaliamos o contexto e combinamos o próximo passo.</p><WhatsAppLink/></div>
      <ContactForm interest="" enabled={Boolean(configuredDelivery())}/>
    </div></section>
  </>
}
