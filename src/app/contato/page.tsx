import Link from 'next/link'
import { Intro, WhatsAppLink } from '@/components/ui'
import { ContactForm } from '@/components/contact-form'
import { PageEvents } from '@/components/telemetry'
import { configuredDelivery } from '@/lib/lead-delivery'
import { interests, site } from '@/lib/site'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'Converse com a Stein Technology sobre o seu processo e a solução mais adequada para sua empresa.'
export const metadata = createMetadata('Contato comercial', description, '/contato')

export default async function Page({ searchParams }: { searchParams: Promise<{ solucao?: string | string[] }> }) {
  const slug = (await searchParams).solucao
  const interest = interests.find(entry => entry.slug === slug)?.slug || ''
  const enabled = Boolean(configuredDelivery())
  return <><PageEvents path="/contato"/><Intro label="Contato Comercial" title="Vamos conversar sobre sua empresa." text={description}/>
    <section className="shell inner-content contact-grid">
      <ContactForm number={site.whatsapp} key={interest} interest={interest} enabled={enabled}/>
      <aside className="info-card"><h2>Como funciona</h2><p>A equipe avalia o seu processo e combina o próximo passo com você. {enabled ? 'O site confirma quando a solicitação é recebida.' : 'A mensagem só chega à equipe depois que você a envia na conversa.'}</p>
        {enabled && <WhatsAppLink interest={interest}/>}
        {!enabled && !site.whatsapp && <Link className="card-link" href="/time">Ver a equipe e os perfis no LinkedIn</Link>}
      </aside>
    </section>
  </>
}
