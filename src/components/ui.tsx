import Image from 'next/image'
import Link from 'next/link'
import { MessageCircle, ArrowDown, ArrowRight, ArrowUpRight, Utensils, Headset, Bot, PenLine, UserRound, Handshake } from 'lucide-react'
import type { ReactNode } from 'react'
import { MobileNav } from './mobile-nav'
import { contactHref, interests, nav, site, team, type Product, partner } from '@/lib/site'

export function Mark() {
  return <span aria-hidden="true" className="brand-mark"><i/><i/><i/></span>
}

export function Brand() {
  return <Link className="brand" href="/" aria-label="Stein Technology, início"><Mark/><span>stein<span className="brand-accent"> technology</span></span></Link>
}

export function ButtonLink({ href, children, variant = 'primary', down = false, external = false }: { href: string; children: ReactNode; variant?: 'primary' | 'secondary' | 'text'; down?: boolean; external?: boolean }) {
  return <Link className={'button ' + variant} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} data-event="cta_click" data-context={href.split('?')[0]}>{children}{down ? <ArrowDown size={16}/> : <ArrowUpRight size={17}/>}</Link>
}

export function Header() {
  return <header className="site-header"><div className="shell header-inner">
    <Brand/>
    <nav aria-label="Principal" className="desktop-nav">{nav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
    {site.whatsapp ? <WhatsAppLink/> : <ButtonLink href="/contato" variant="secondary">Fale conosco</ButtonLink>}
    <MobileNav/>
  </div></header>
}

export function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner"><Brand/>
    <nav aria-label="Rodapé"><Link href="/produtos">Produtos</Link><Link href="/consultoria">Consultoria</Link><Link href="/time">Time</Link><Link href="/contato">Contato</Link><Link href="/privacidade">Privacidade</Link></nav>
    <div className="footer-meta"><span>Stein Technology</span><span lang="en">Powered by AI</span></div>
  </div></footer>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span/>{children}</p>
}

export function Intro({ label, title, text, children }: { label: string; title: string; text: string; children?: ReactNode }) {
  return <div className="page-intro shell"><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p>{text}</p>{children}</div>
}

const productIcons = { food: Utensils, support: Headset, factory: Bot, content: PenLine }

export function ProductCard({ product }: { product: Product }) {
  const Icon = productIcons[product.icon]
  return <article className={'product-card ' + product.color}>
    <div className="card-top"><span className="product-icon"><Icon size={23}/></span><span className="status">{product.status}</span></div>
    <div><p className="category">{product.category}</p><h3>{product.name}</h3><p>{product.summary}</p></div>
    <Link className="card-link" href={'/produtos/' + product.slug}>Explorar {product.name}<ArrowRight size={17}/></Link>
  </article>
}

export function PartnerSymbol() {
  return <Image className="partner-symbol" src="/media/funilmaker-simbolo.webp" alt="" width={40} height={40} unoptimized/>
}

export function PartnerCard() {
  return <article className="product-card partner-card">
    <div className="card-top"><PartnerSymbol/><span className="status">Parceiro</span></div>
    <div><p className="category">CRM de vendas com WhatsApp oficial</p><h3>{partner.name}</h3><p>Para quem vende conversando e precisa acompanhar cada negociação, do primeiro contato ao fechamento.</p></div>
    <a className="card-link stretched-link" href={partner.url} target="_blank" rel="noopener noreferrer" data-event="cta_click" data-context={new URL(partner.url).origin}>Conhecer o {partner.name}<ArrowUpRight size={17}/></a>
  </article>
}

export function BecomePartnerCard() {
  return <article className="product-card become-partner">
    <div className="card-top"><span className="product-icon"><Handshake size={28}/></span><span className="status">Aberto</span></div>
    <div><p className="category">Parcerias</p><h3>Seja um parceiro</h3><p>Tem um produto ou serviço que combina com o nosso? Vamos conversar.</p></div>
    <Link className="card-link stretched-link" href={contactHref('parceria')} data-event="cta_click" data-context="/contato">Falar sobre parceria<ArrowRight size={17}/></Link>
  </article>
}

export function TeamGrid() {
  return <ul className="team-grid">{team.map(({ role, name, photo, linkedin, bio, skills }) => <li className="team-card" key={role}>
    {photo ? <Image className="avatar" src={photo} alt={'Foto de ' + name} width={120} height={120}/> : <span className="avatar" aria-hidden="true"><UserRound size={30}/></span>}
    <h3>{name ?? role}</h3>
    <p className="team-role">{name ? role : 'Nome em breve'}</p>
    <p className="team-bio">{bio}</p>
    <ul className="team-skills" aria-label="Competências">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
    {linkedin && <a className="card-link" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16}/></a>}
  </li>)}</ul>
}

export function WhatsAppLink({ interest }: { interest?: string }) {
  if (!site.whatsapp) return null
  const item = interests.find(option => option.slug === interest)
  const text = item ? 'Olá, Stein! Quero conversar sobre ' + item.name + '.' : 'Olá, Stein! Quero conversar com a equipe comercial.'
  return <a className="button commercial" href={'https://wa.me/' + site.whatsapp + '?text=' + encodeURIComponent(text)}
    target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" data-context={item?.slug || 'contato'}>
    <MessageCircle size={19} aria-hidden="true"/><span>WhatsApp</span>
  </a>
}

export function Conversion() {
  return <section className="shell conversion"><div><Eyebrow>Vamos Conversar</Eyebrow><h2>Qual problema podemos resolver na sua empresa?</h2></div><ButtonLink href={contactHref()}>Conversar sobre minha empresa</ButtonLink></section>
}
