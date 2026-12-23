import { test, expect } from '@playwright/test'

test('consultoria pública tem rota, texto legível, dados estruturados e contato específico', async ({ page, request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/consultoria</loc>')
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Principal', exact: true }).getByRole('link', { name: 'Consultoria' }).click()
  await expect(page).toHaveURL(/\/consultoria$/)
  await expect(page.getByText('Primeiros 30 minutos')).toBeVisible()
  await page.getByRole('link', { name: 'Solicitar uma conversa' }).click()
  await expect(page.getByLabel('Solução de interesse')).toHaveValue('consultoria')
  const link = page.getByRole('link', { name: 'Escolher contato no WhatsApp' })
  await expect(link).toHaveAttribute('href', /^https:\/\/wa.me\/\?text=/)
  await page.getByLabel('Qual é a sua dificuldade?').fill('Tempo & fila')
  expect(new URL((await link.getAttribute('href'))!).searchParams.get('text')).toContain('Consultoria de IA.\nTempo & fila')
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.getByText('Copiar mensagem', { exact: true }).click()
  await expect(page.getByRole('status')).toContainText('manualmente')
  for (const path of ['/consultoria', '/produtos/erp-food-control']) {
    const response = await request.get(path)
    const html = await response.text()
    expect(html).toContain('noindex')
    expect(html).toContain('application/ld+json')
    expect(html).toContain('Perguntas frequentes')
  }
})

test('o saldo da encomenda zera antes da retirada e reinicia sem pagamento', async ({ page }) => {
  await page.goto('/produtos/erp-food-control')
  const ticket = page.getByRole('region', { name: 'Simulação de uma encomenda' })
  await expect(ticket.getByText('Voltar')).toBeDisabled()
  await expect(ticket.getByText('Simular retirada')).toHaveCount(0)
  await ticket.getByText('Conferir preparo').click()
  await ticket.getByText('Ir para o caixa').click()
  await expect(ticket.getByText(/39,95/)).toHaveCount(2)
  await ticket.getByText('Simular recebimento').click()
  await expect(ticket.getByText(/0,00/)).toHaveCount(1)
  await ticket.getByText('Voltar').click()
  await expect(ticket.getByText('Simular retirada')).toHaveCount(0)
  await ticket.getByText('Simular recebimento').click()
  await ticket.getByText('Simular retirada').click()
  await ticket.getByText('Recomeçar').click()
  await expect(ticket.getByText('Voltar')).toBeDisabled()
})

test('vitrine abre somente a pedido, mantém saída externa e fecha sem sair do ERP', async ({ page }) => {
  await page.goto('/')
  await page.locator('.hero-example').click()
  await expect(page).toHaveURL(/erp-food-control#vitrine$/)
  await expect(page.locator('#vitrine iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'Experimentar a vitrine' }).click()
  await expect(page.frameLocator('#vitrine iframe').getByRole('heading', { name: 'Doces feitos sob encomenda' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Abrir em outra aba' })).toHaveAttribute('href', '/demos/vitrine')
  await page.getByRole('button', { name: 'Fechar vitrine' }).click()
  await expect(page.locator('#vitrine iframe')).toHaveCount(0)
})

// Véspera, virada, corte do meio-dia de quinta e uma data distante: a vitrine nunca pode ficar sem dia livre.
for (const now of ['2026-12-23T23:00:00-03:00', '2027-01-02T10:00:00-03:00', '2027-01-07T11:59:00-03:00',
  '2027-01-07T12:01:00-03:00', '2028-02-27T09:00:00-03:00']) {
  test('vitrine aceita encomenda em ' + now, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, timezoneId: 'America/Sao_Paulo', viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
    try {
      await context.route('https://wa.me/**', route => route.fulfill({ body: 'WhatsApp de teste' }))
      const page = await context.newPage()
      await page.clock.setFixedTime(new Date(now))
      await page.goto('/produtos/erp-food-control#vitrine')
      await page.getByRole('button', { name: 'Experimentar a vitrine' }).click()
      // O Playwright não rola a página de fora para alcançar um painel fixo dentro da moldura.
      await page.locator('#vitrine iframe').evaluate(frame => frame.scrollIntoView({ block: 'center', behavior: 'instant' }))
      const shop = page.frameLocator('#vitrine iframe')
      await expect(shop.locator('#cdLeft')).toHaveText(/^Faltam /)
      await shop.locator('[data-add="pudim"]').click()
      await shop.locator('#cartBtn').click()
      await shop.locator('#toCheckout').click()
      const days = await shop.locator('#fDate option:not([value=""])').evaluateAll(all => all.map(day => (day as HTMLOptionElement).value))
      expect(days).toHaveLength(6)
      for (const day of days) {
        const limit = new Date(day + 'T12:00:00-03:00').getTime() - 2 * 864e5
        expect(limit).toBeGreaterThan(new Date(now).getTime())
        expect([0, 1]).not.toContain(new Date(day + 'T12:00:00-03:00').getUTCDay())
      }
      await shop.locator('#fName').fill('Pessoa Teste')
      await shop.locator('#fPhone').fill('51999990000')
      await shop.locator('#fDate').selectOption(days[0])
      await shop.locator('#fTime').selectOption({ index: 1 })
      const popup = page.waitForEvent('popup')
      await shop.locator('#sendWa').click()
      expect(new URL((await popup).url()).searchParams.get('text')).toContain('Pudim Tradicional')
    } finally {
      await context.close()
    }
  })
}

// 07/01/2027 é quinta-feira: o prazo do sábado, dia 9, vence às 12h com o pedido já preenchido.
for (const action of ['enviar', 'copiar', 'esperar']) {
  test('prazo que vence com o pedido aberto tira o dia ao ' + action, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, timezoneId: 'America/Sao_Paulo', viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
    try {
      await context.route('https://wa.me/**', route => route.fulfill({ body: 'WhatsApp de teste' }))
      const page = await context.newPage()
      if (action === 'esperar') await page.clock.install({ time: new Date('2027-01-07T11:59:00-03:00') })
      else await page.clock.setFixedTime(new Date('2027-01-07T11:59:00-03:00'))
      await page.goto('/demos/vitrine')
      await page.locator('[data-add="pudim"]').click()
      await page.locator('#cartBtn').click()
      await page.locator('#toCheckout').click()
      await page.locator('#fName').fill('Pessoa Teste')
      await page.locator('#fPhone').fill('51999990000')
      await page.locator('#fDate').selectOption('2027-01-09')
      await page.locator('#fTime').selectOption({ index: 1 })
      const time = await page.locator('#fTime').inputValue()

      if (action === 'esperar') await page.clock.fastForward('02:00')
      else {
        await page.clock.setFixedTime(new Date('2027-01-07T12:01:00-03:00'))
        await page.locator(action === 'enviar' ? '#sendWa' : '#copyMsg').click()
      }
      await expect(page.locator('#dayNote')).toHaveText('O prazo para 09/01 · sábado terminou. Escolha outro dia.')
      await expect(page.locator('#fDate')).toHaveValue('')
      if (action !== 'esperar') {
        // O cabeçalho do painel é fixo e não pode cobrir o campo nem o aviso.
        await expect.poll(() => page.evaluate(() => {
          const top = (id: string) => document.querySelector(id)!.getBoundingClientRect().top
          const head = document.querySelector('#checkout .p-head')!.getBoundingClientRect().bottom
          return top('#fDate') >= head && top('#dayNote') > head && top('#dayNote') < innerHeight - 20
        })).toBe(true)
      }
      await expect(page.locator('#fDate option[value="2027-01-09"]')).toHaveCount(0)
      await expect(page.locator('#fTime')).toHaveValue(time)
      await expect(page.locator('#fName')).toHaveValue('Pessoa Teste')
      await expect(page.locator('#preview')).not.toContainText('09/01')
      await expect(page.locator('#copySt')).toHaveText('')
      await page.locator('#sendWa').click()
      expect(context.pages()).toHaveLength(1)

      await page.locator('#fDate').selectOption('2027-01-12')
      await expect(page.locator('#dayNote')).toHaveText('')
      const popup = page.waitForEvent('popup')
      await page.locator('#sendWa').click()
      expect(new URL((await popup).url()).searchParams.get('text')).toContain('12/01')
    } finally {
      await context.close()
    }
  })
}

test('vitrine fica isolada do portal, fora da busca e só abre em moldura do próprio site', async ({ page, request }) => {
  const response = await request.get('/demos/vitrine')
  const headers = response.headers()
  expect(headers['x-frame-options']).toBe('SAMEORIGIN')
  expect(headers['x-robots-tag']).toBe('noindex')
  expect(headers['content-security-policy']).toContain("frame-ancestors 'self'")
  expect(headers['content-security-policy']).toContain('sandbox allow-scripts')
  expect((await request.get('/contato')).headers()['x-frame-options']).toBe('DENY')
  const errors: string[] = []
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto('/demos/vitrine')
  await expect(page.locator('#grid article')).toHaveCount(8)
  expect(await page.evaluate(() => window.origin)).toBe('null')
  await expect(page.getByRole('link', { name: 'Quero uma vitrine assim' })).toHaveAttribute('href', '/contato?solucao=erp-food-control')
  expect(errors).toEqual([])
})

test('produção com WhatsApp e sem formulário leva à conversa da Stein', async ({ page }) => {
  // The local production fixture runs with a fictitious COMMERCIAL_WHATSAPP and no lead delivery.
  const port = process.env.QA_NETLIFY_PORT
  test.skip(!port, 'Requires local Netlify production build fixture')
  await page.goto('http://127.0.0.1:' + port + '/produtos/erp-food-control')
  await page.getByRole('link', { name: 'Conversar sobre o projeto' }).click()
  const link = page.getByRole('link', { name: 'Abrir WhatsApp da Stein' })
  await expect(link).toHaveAttribute('href', /^https:\/\/wa\.me\/55\d{10,11}\?text=/)
  expect(new URL((await link.getAttribute('href'))!).searchParams.get('text')).toContain('ERP Food Control')
  await expect(page.getByText('Escolher contato no WhatsApp')).toHaveCount(0)
})

test('WhatsApp configurado aparece no celular e identifica o produto', async ({ page }) => {
  const url = process.env.QA_ENABLED_URL
  test.skip(!url, 'Requires isolated form fixture server')
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto(url + '/produtos/erp-food-control')
  await expect(page.locator('header .commercial')).toBeVisible()
  const href = await page.locator('main .commercial').getAttribute('href')
  expect(new URL(href!).searchParams.get('text')).toContain('ERP Food Control')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('HTML de produção e preview respeita domínio, sitemap e exceção de privacidade', async ({ playwright }) => {
  // Use only a local server built with CONTEXT=production, with no CONTEXT at runtime.
  const port = process.env.QA_NETLIFY_PORT
  test.skip(!port, 'Requires local Netlify production build fixture')
  expect(port).toMatch(/^\d{1,5}$/)
  const official = 'steintechnology.com.br'
  for (const host of [official, 'preview.netlify.app']) {
    const api = await playwright.request.newContext({
      baseURL: 'http://127.0.0.1:' + port,
      extraHTTPHeaders: { Host: host },
      maxRedirects: 0,
    })
    try {
      const xml = await (await api.get('/sitemap.xml')).text()
      const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => {
        const url = new URL(value)
        expect(url.origin).toBe('https://' + official)
        return url.pathname
      })
      expect(new Set(paths).size).toBe(11)
      expect(paths).not.toContain('/privacidade')
      for (const path of [...paths, '/privacidade']) {
        const response = await api.get(path)
        expect(response.status(), path).toBe(200)
        const html = await response.text()
        const expected = host === official && path !== '/privacidade' ? 'index' : 'noindex'
        expect(html, path).toContain('name="robots" content="' + expected + ', follow"')
        expect(html.match(/rel="canonical"/g)).toHaveLength(1)
        expect(html).toContain('rel="canonical" href="https://' + official + (path === '/' ? '' : path) + '"')
      }
    } finally {
      await api.dispose()
    }
  }
})
