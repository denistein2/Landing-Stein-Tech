import Link from 'next/link'
import { headers } from 'next/headers'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { BecomePartnerCard, ButtonLink, Eyebrow, PartnerCard, ProductCard, WhatsAppLink } from '@/components/ui'
import { ContactForm } from '@/components/contact-form'
import { HeroVideo } from '@/components/hero-video'
import { EstocagemDoodle, EsteiraDoodle } from '@/components/doodles'
import { SkillsSection } from '@/components/skills-section'
import { ClientCases } from '@/components/client-cases'
import { PageEvents } from '@/components/telemetry'
import { configuredDelivery } from '@/lib/lead-delivery'
import { products, site, steps } from '@/lib/site'
import { metadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata('Software de gestão e automação para empresas | Stein Technology', site.description, '/')
// A disponibilidade do formulário e o WhatsApp dependem do ambiente em execução, não do build.
export const dynamic = 'force-dynamic'

export default async function Home() {
  const nonce = (await headers()).get('x-nonce') ?? undefined
  const enabled = Boolean(configuredDelivery())
  const demo = products.find(p => p.slug === 'erp-food-control')?.demo
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url }
  return <>
    <PageEvents path="/"/>
    <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}/>
    <section className="hero">
      <HeroVideo/>
      <div className="shell hero-content">
        <div className="hero-copy">
          <Eyebrow>Software sob medida</Eyebrow>
          <h1>Quanto tempo tua equipe perde <em>digitando tudo de novo?</em></h1>
          <p>Criamos sistemas para vendas, estoque e atendimento. Na vitrine de demonstração, o cliente monta o pedido e envia os detalhes pelo WhatsApp.</p>
          <div className="actions">
            <ButtonLink href="#contato" down>Fale conosco</ButtonLink>
            <ButtonLink href="/produtos" variant="secondary">Conhecer nossos produtos</ButtonLink>
          </div>
        </div>
        {demo && <Link className="hero-example" href="/produtos/erp-food-control#vitrine" data-event="cta_click" data-context="demo-vitrine">
          <div className="example-heading"><span>Demonstração</span>Pedidos pelo WhatsApp</div>
          <Image src={demo.image} alt={demo.alt} width={1440} height={900} sizes="(max-width: 960px) 90vw, 43vw" preload/>
          <div className="example-footer"><strong>Abrir a vitrine de demonstração</strong><ArrowUpRight aria-hidden size={19}/></div>
          <small>Confeitaria fictícia. Nenhum pedido é registrado.</small>
        </Link>}
      </div>
    </section>
    <section className="section section-alt section-glow glow-right" id="projetos"><div className="shell">
      <div className="section-head"><div><Eyebrow>Feito na Stein Technology</Eyebrow><h2>Nossos projetos</h2></div><EstocagemDoodle/></div>
      <div className="product-grid">{products.map(product => <ProductCard product={product} key={product.slug}/>)}</div>
    </div></section>
    <section className="section section-glow glow-violet" id="parceiros"><div className="shell">
      <div className="section-head"><div><Eyebrow>Quem Caminha com a Stein Technology</Eyebrow><h2>Parceiros</h2></div></div>
      <div className="partner-grid"><PartnerCard/><BecomePartnerCard/></div>
    </div></section>
    <section className="shell consult-strip">
      <div><Eyebrow>Consultoria de IA</Eyebrow><h2>O que vale a pena automatizar?</h2></div>
      <ButtonLink href="/consultoria">Ver como funciona</ButtonLink>
    </section>
    <ClientCases/>
    <SkillsSection variant="compact"/>
    <section className="section section-line"><div className="shell process">
      <div><Eyebrow>Como Trabalhamos</Eyebrow><h2>Do diagnóstico ao acompanhamento.</h2><EsteiraDoodle/></div>
      <ol className="steps">{steps.map(([title, text], index) => <li key={title}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
    </div></section>
    <section className="section section-line section-glow glow-right" id="contato"><div className="shell contact-grid home-contact">
      <div><Eyebrow>Contato</Eyebrow><h2>Vamos conversar sobre sua empresa.</h2><p>Conte onde a equipe perde tempo ou vendas. Avaliamos o contexto e combinamos o próximo passo.</p>{enabled && <WhatsAppLink/>}</div>
      <ContactForm number={site.whatsapp} interest="" enabled={enabled}/>
    </div></section>
  </>
}
