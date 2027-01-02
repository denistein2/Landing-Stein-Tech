import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { GET as vitrine } from '../src/app/demos/vitrine/route'
import { commercialNumber } from '../src/lib/commercial'
import { leadSchema } from '../src/lib/lead-schema'
import { configuredDelivery } from '../src/lib/lead-delivery'
import { assertCommercialChannel } from '../src/lib/release'
import { products } from '../src/lib/site'

test('telefone comercial brasileiro aceita DDD e DDI e rejeita texto e números curtos', () => {
  for (const number of ['(51) 99999-0000', '+55 51 99999-0000', '5551999990000']) {
    assert.equal(commercialNumber(number), '5551999990000')
  }
  assert.equal(commercialNumber('(55) 99999-0000'), '5555999990000')
  assert.equal(commercialNumber('(51) 3333-0000'), '555133330000')
  assert.equal(commercialNumber('+1 212 555 0100'), '12125550100')
  for (const number of [undefined, '', '555', 'contato', '0000000000', 'https://wa.me/5551999990000',
    '+55 51 99999-0', '51 1999-0000', '(20) 99999-0000', '+055 51 99999-0000']) {
    assert.equal(commercialNumber(number), undefined)
  }
})

test('build de produção sem canal comercial é bloqueado', () => {
  const blocked = /Publicação bloqueada/
  assert.throws(() => assertCommercialChannel({ CONTEXT: 'production' }), blocked)
  assert.throws(() => assertCommercialChannel({ VERCEL_ENV: 'production' }), blocked)
  assert.throws(() => assertCommercialChannel({ CONTEXT: 'production', COMMERCIAL_WHATSAPP: '+55 51 99999-0' }), blocked)
  // Formulário ligado pela metade não é canal.
  assert.throws(() => assertCommercialChannel({ CONTEXT: 'production', LEAD_INTAKE_ENABLED: 'true' }), blocked)
  assert.doesNotThrow(() => assertCommercialChannel({ CONTEXT: 'production', COMMERCIAL_WHATSAPP: '(51) 99999-0000' }))
  assert.doesNotThrow(() => assertCommercialChannel({ CONTEXT: 'deploy-preview' }))
  assert.doesNotThrow(() => assertCommercialChannel({}))
})

test('texto do ERP não promete módulo sem evidência no catálogo', () => {
  const erp = products.find(product => product.slug === 'erp-food-control')!
  const promise = [erp.summary, erp.intro, ...erp.points.flat()].join(' ')
  assert.doesNotMatch(promise, /caixa|sinal|saldo|encomenda|receber|fiscal|financeiro/i)
})

test('consultoria chega identificada ao adaptador de e-mail com recibo fictício', async () => {
  const parsed = leadSchema.parse({
    name: 'Teste', company: 'Empresa', interest: 'consultoria', email: 'test@example.com',
    whatsapp: '', sector: '', source: 'site', difficulty: '', campaign: {}, website: '',
  })
  const send = configuredDelivery({
    LEAD_INTAKE_ENABLED: 'true', LEAD_ALLOWED_ORIGIN: 'https://example.com',
    LEAD_IDEMPOTENCY_SECRET: 'x'.repeat(32), RESEND_API_KEY: 'mock',
    LEAD_TO_EMAIL: 'to@example.com', LEAD_FROM_EMAIL: 'from@example.com',
  }, async (_, init) => {
    assert.match(JSON.parse(String(init?.body)).text, /Interesse: Consultoria de IA/)
    return Response.json({ id: 'test' })
  })
  assert.ok(send)
  assert.equal(await send(parsed), true)
})

test('a CSP da vitrine autoriza o script como o navegador o lê, sem CR, em qualquer checkout', async () => {
  const response = vitrine()
  const html = await response.text()
  assert.ok(!html.includes('\r'), 'o HTML servido não pode depender do fim de linha do checkout')
  const script = html.match(/<script>([\s\S]*?)<\/script>/)![1]
  const hash = createHash('sha256').update(script).digest('base64')
  assert.ok(response.headers.get('content-security-policy')!.includes(`'sha256-${hash}'`))
})
