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

export const metadata = createMetadata('Stein Technology — Soluções para empresas', site.description, '/')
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
        <p>Desenvolvemos software, integrações e automações com IA para organizar vendas, atendimento e operação, com acompanhamento em cada etapa.</p>
        <div className="actions"><ButtonLink href="#contato" down>Fale conosco</ButtonLink><ButtonLink href="/produtos" variant="secondary">Conhecer nossos produtos</ButtonLink></div>
      </div>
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
    <ClientCases/>
    <SkillsSection variant="compact"/>
    <section className="section section-line"><div className="shell process">
      <div><Eyebrow>Como Trabalhamos</Eyebrow><h2>Do diagnóstico ao acompanhamento.</h2><EsteiraDoodle/></div>
      <ol className="steps">{steps.map(([title, text], index) => <li key={title}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
    </div></section>
    <section className="section section-line section-glow glow-right" id="contato"><div className="shell contact-grid home-contact">
      <div><Eyebrow>Contato</Eyebrow><h2>Vamos conversar sobre sua empresa.</h2><p>Conte onde a equipe perde tempo ou vendas. Avaliamos o contexto e combinamos o próximo passo.</p><WhatsAppLink/></div>
      <ContactForm interest="" enabled={Boolean(configuredDelivery())}/>
    </div></section>
  </>
}
