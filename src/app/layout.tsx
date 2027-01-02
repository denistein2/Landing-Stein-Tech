import { headers } from 'next/headers'
import { allowIndexing } from '@/lib/indexing'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './globals.css'
import { site } from '@/lib/site'
import { Header, Footer } from '@/components/ui'
import { ClickEvents } from '@/components/telemetry'
import { ScrollReveal } from '@/components/scroll-reveal'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host')
  return {
    metadataBase: new URL(site.url),
    title: { default: site.name, template: '%s | Stein Technology' },
    description: site.description,
    robots: { index: allowIndexing(process.env, host, process.env.STEIN_BUILD_INDEX_MODE), follow: true },
  }
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <Header/><main id="conteudo">{children}</main><Footer/><ClickEvents/><ScrollReveal/>
  </body></html>
}
