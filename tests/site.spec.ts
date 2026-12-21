import { test, expect } from '@playwright/test'

const routes = ['/', '/solucoes', '/consultoria', '/produtos', '/produtos/erp-food-control',
  '/produtos/service-desk', '/produtos/agent-factory', '/produtos/agent-content', '/time', '/sobre', '/contato', '/privacidade']

test('all pages render with canonical, unique title and valid internal links', async ({ page, request }) => {
  const titles = new Set<string>()
  const links = new Set<string>()
  for (const route of routes) {
    expect((await page.goto(route))?.status()).toBe(200)
    await expect(page.locator('main h1')).toHaveCount(1)
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
    expect(new URL(canonical!).pathname).toBe(route)
    const title = await page.title()
    expect(titles.has(title)).toBe(false)
    titles.add(title)
    const hrefs = await page.locator('main a[href^="/"], header a[href^="/"], footer a[href^="/"]').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href') || '/'))
    hrefs.forEach(href => links.add(href))
  }
  for (const link of links) expect((await request.get(link)).status(), link).toBe(200)
  expect((await request.get('/produto-inexistente')).status()).toBe(404)
  for (const route of ['/robots.txt', '/sitemap.xml', '/social.png', '/icon.svg']) expect((await request.get(route)).status()).toBe(200)
})

test('mobile menu navigates and closes, product CTA carries the selected product', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.locator('summary').click()
  await page.getByRole('navigation', { name: 'Principal para celular' }).getByRole('link', { name: 'Produtos' }).click()
  await expect(page).toHaveURL(/\/produtos$/)
  await expect(page.locator('.mobile-menu')).not.toHaveAttribute('open', '')
  await page.goto('/')
  await page.getByRole('link', { name: 'Fale conosco' }).click()
  await expect(page).toHaveURL(/#contato$/)
  await expect(page.getByRole('button', { name: 'Copiar mensagem' })).toBeVisible()
  await page.goto('/produtos/erp-food-control')
  await page.getByRole('link', { name: 'Conversar sobre o projeto' }).click()
  await expect(page.getByLabel('Solução de interesse')).toHaveValue('erp-food-control')
  await expect(page.getByRole('button', { name: 'Copiar mensagem' })).toBeVisible()
  await expect(page.getByText('O envio automático está indisponível', { exact: false })).toBeVisible()
})

test('home links to the partner on the products page and keeps projects and team placeholders', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#parceiro')).toHaveCount(0)
  await expect(page.locator('footer').getByText('Powered by AI')).toBeVisible()
  await expect(page.locator('main').getByText('Powered by AI')).toHaveCount(0)
  const card = page.locator('#parceiros').getByRole('link', { name: 'Conhecer o FunilMaker' })
  await expect(card).toHaveAttribute('href', 'https://funilmaker.com.br/?utm_source=steintech&utm_medium=parceiro')
  await expect(card).toHaveAttribute('target', '_blank')
  const sizes = await page.locator('#parceiros article').evaluateAll(cards => cards.map(card => [(card as HTMLElement).offsetWidth, (card as HTMLElement).offsetHeight]))
  expect(Math.abs(sizes[0][0] - sizes[1][0])).toBeLessThanOrEqual(1)
  expect(sizes[0][1]).toBe(sizes[1][1])
  await page.locator('#parceiros .become-partner').click({ position: { x: 20, y: 20 } })
  await expect(page).toHaveURL(/\/contato\?solucao=parceria$/)
  await expect(page.getByLabel('Solução de interesse')).toHaveValue('parceria')
  await page.goto('/')
  const popup = page.waitForEvent('popup')
  await page.context().route('https://funilmaker.com.br/**', route => route.fulfill({ body: 'fixture' }))
  await page.locator('#parceiros .partner-card').click({ position: { x: 20, y: 20 } })
  await (await popup).close()
  await expect(page.locator('#projetos').getByText('Sob demanda', { exact: true })).toHaveCount(4)
  await expect(page.locator('main').getByText('Nome em breve')).toHaveCount(0)
  await page.goto('/time')
  await expect(page.locator('main').getByText('Nome em breve')).toHaveCount(1)
  await expect(page.locator('main').getByRole('link', { name: 'LinkedIn' })).toHaveCount(2)
  await page.goto('/')
  await expect(page.locator('.hero').getByRole('link', { name: 'Conhecer nossos produtos' })).toHaveAttribute('href', '/produtos')
  await page.goto('/produtos#parceiro')
  await expect(page.locator('#parceiro')).toBeInViewport()
  const shot = page.locator('#parceiro').getByRole('img', { name: /Painel do FunilMaker/ })
  await shot.scrollIntoViewIfNeeded()
  await expect.poll(() => shot.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(1282)
  const link = page.locator('#parceiro').getByRole('link', { name: 'Conhecer o FunilMaker' })
  await expect(link).toHaveAttribute('href', 'https://funilmaker.com.br/?utm_source=steintech&utm_medium=parceiro')
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test('hero background video autoplays without controls, motion ' + reducedMotion, async ({ page }) => {
    await page.emulateMedia({ reducedMotion })
    await page.goto('/')
    const video = page.locator('.hero video')
    const isPaused = () => video.evaluate((element: HTMLVideoElement) => element.paused)
    await expect.poll(isPaused).toBe(false)
    await expect(page.locator('.hero button')).toHaveCount(0)
  })
}

test('home hero covers the first screen and the page scrolls freely', async ({ page }) => {
  for (const viewport of [{ width: 1860, height: 915 }, { width: 1440, height: 800 }, { width: 375, height: 812 }]) {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    const hero = (await page.locator('.hero').boundingBox())!
    expect(hero.y + hero.height, String(viewport.height)).toBeGreaterThanOrEqual(viewport.height - 1)
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollSnapType)).toBe('none')
  }
})

test('preview endpoint returns a genuine unavailable status', async ({ request, baseURL }) => {
  const result = await request.post('/api/leads', { headers: { Origin: new URL(baseURL!).origin }, data: { placeholder: true } })
  expect(result.status()).toBe(503)
  expect(await result.json()).toEqual({ code: 'unavailable' })
})

for (const viewport of [{ width: 375, height: 812 }, { width: 768, height: 1024 }, { width: 1440, height: 1000 }]) {
  test('responsive layout at ' + viewport.width, async ({ page }) => {
    await page.setViewportSize(viewport)
    for (const route of ['/', '/consultoria', '/produtos', '/produtos/erp-food-control', '/time', '/sobre', '/contato']) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
      if (process.env.QA_SCREENSHOTS) {
        const pageName = route === '/' ? 'home' : route.split('/').at(-1)
        await page.screenshot({ path: process.env.QA_SCREENSHOTS + '/' + pageName + '-' + viewport.width + '.png', fullPage: true, animations: 'disabled' })
      }
    }
  })
}

test('enabled form validates entries, retains campaign context, and confirms only receipt', async ({ page }) => {
  const testUrl = process.env.QA_ENABLED_URL
  test.skip(!testUrl, 'Requires isolated form fixture server')
  let submissions = 0
  await page.route('**/api/leads', async route => {
    submissions++
    const input = route.request().postDataJSON()
    expect(input.campaign).toEqual({ utm_source: 'ensaio' })
    expect(input.interest).toBe('erp-food-control')
    await route.fulfill({
      status: submissions === 1 ? 502 : 200,
      json: { code: submissions === 1 ? 'delivery_failed' : 'received' },
    })
  })
  await page.goto(testUrl + '/?utm_source=ensaio')
  await expect(page.getByRole('button', { name: 'Enviar solicitação' })).toBeEnabled()
  await page.getByRole('link', { name: 'Explorar ERP Food Control' }).click()
  await page.getByRole('link', { name: 'Conversar sobre o projeto' }).click()
  await expect(page.getByLabel('Solução de interesse')).toHaveValue('erp-food-control')
  const send = page.getByRole('button', { name: 'Enviar solicitação' })
  await send.click()
  expect(submissions).toBe(0)
  await page.getByLabel('Nome (obrigatório)').fill('Pessoa Teste')
  await page.getByLabel('Empresa (obrigatório)').fill('Empresa Teste')
  await page.getByLabel('E-mail (obrigatório)').fill('pessoa@example.com')
  await page.getByLabel('WhatsApp', { exact: true }).fill('123')
  await send.click()
  await expect(page.getByText('Informe um WhatsApp válido', { exact: false })).toBeVisible()
  expect(submissions).toBe(0)
  await page.getByLabel('WhatsApp', { exact: true }).clear()
  await send.click()
  await expect(page.getByText('Não foi possível confirmar o recebimento', { exact: false })).toBeVisible()
  await expect(page.getByLabel('Nome (obrigatório)')).toHaveValue('Pessoa Teste')
  await send.click()
  await expect(page.getByText('Solicitação recebida.', { exact: false })).toBeVisible()
  expect(submissions).toBe(2)
  await expect(page.getByLabel('Nome (obrigatório)')).toHaveValue('')
})

test('documentos usam nonce por resposta, com o catálogo disponível sem JS', async ({ request }) => {
  const responses = await Promise.all([request.get('/'), request.get('/')])
  const nonces = new Set()
  for (const res of responses) {
    const policy = res.headers()['content-security-policy']
    const nonce = policy.match(/'nonce-([^']+)'/)?.[1]
    expect(nonce).toBeTruthy()
    expect(policy).toContain("frame-ancestors 'none'")
    expect(policy).toContain("object-src 'none'")
    expect(policy).not.toContain("'unsafe-eval'")
    const html = await res.text()
    expect(html).toContain('nonce="' + nonce + '"')
    expect(html).toContain('Abrir a vitrine')
    nonces.add(nonce)
  }
  expect(nonces.size).toBe(2)
})
