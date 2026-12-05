import { Conversion, Intro, TeamGrid } from '@/components/ui'
import { PageEvents } from '@/components/telemetry'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'As pessoas que cuidam de desenvolvimento, produto, gestão e marketing na SteinTech.'
export const metadata = createMetadata('Time', description, '/time')

export default function Page() {
  return <><PageEvents path="/time"/><Intro label="Time" title="Quem faz a SteinTech." text={description}/>
    <section className="shell inner-content" aria-label="Integrantes"><TeamGrid/></section>
    <Conversion/>
  </>
}
