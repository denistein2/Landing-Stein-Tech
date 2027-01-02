import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Página fictícia e autônoma, montada uma vez no build. Não usa nada do portal.
export const dynamic = 'force-static'

export function GET() {
  // O navegador troca CRLF por LF antes de conferir o hash da CSP; o hash tem de sair do mesmo texto.
  const template = readFileSync(join(process.cwd(), 'src/demos/vitrine.html'), 'utf8').replace(/\r\n?/g, '\n')
  const font = readFileSync(join(process.cwd(),
    'node_modules/@fontsource/dm-serif-display/files/dm-serif-display-latin-400-normal.woff2')).toString('base64')
  const html = template.replace('/* FONT */',
    `@font-face{font-family:"DM Serif Display";font-display:swap;src:url(data:font/woff2;base64,${font}) format("woff2")}`)
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1]
  if (!script) throw new Error('A vitrine precisa de um único script em linha.')

  return new Response(html, { headers: {
    'Content-Type': 'text/html; charset=utf-8',
    'X-Robots-Tag': 'noindex',
    // O sandbox isola a origem mesmo quando a vitrine abre em outra aba.
    'Content-Security-Policy': [
      "default-src 'none'",
      `script-src 'sha256-${createHash('sha256').update(script).digest('base64')}'`,
      "style-src 'unsafe-inline'", 'img-src data:', 'font-src data:',
      'connect-src https://viacep.com.br',
      "frame-ancestors 'self'", "base-uri 'none'", "form-action 'none'",
      'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox',
    ].join('; '),
  } })
}
