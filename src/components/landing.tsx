import { headers } from 'next/headers'
import { site } from '@/lib/site'

export async function ServiceData({ name, path, description }: { name: string; path: string; description: string }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined
  const data = {
    '@context': 'https://schema.org', '@type': 'Service', name, description,
    url: new URL(path, site.url).href,
    provider: { '@type': 'Organization', name: site.name, url: site.url },
  }
  return <script type="application/ld+json" nonce={nonce}
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}/>
}

export function Questions({ items }: { items: [string, string][] }) {
  return <section className="shell answers">
    <h2>Perguntas frequentes</h2>
    <div>{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>
}
