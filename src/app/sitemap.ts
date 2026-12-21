import type { MetadataRoute } from 'next'
import { products, site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/solucoes', '/produtos', '/consultoria', '/time', '/sobre', '/contato',
    ...products.map(product => '/produtos/' + product.slug)]
  return paths.map(path => ({ url: new URL(path || '/', site.url).href }))
}
