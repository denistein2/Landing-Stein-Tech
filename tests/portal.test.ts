import { test } from 'node:test'
import assert from 'node:assert/strict'
import { commercialNumber } from '../src/lib/commercial'
import { leadSchema } from '../src/lib/lead-schema'
import { configuredDelivery } from '../src/lib/lead-delivery'

test('telefone comercial brasileiro aceita DDD e DDI e rejeita texto e números curtos', () => {
  for (const number of ['(51) 99999-0000', '+55 51 99999-0000', '5551999990000']) {
    assert.equal(commercialNumber(number), '5551999990000')
  }
  for (const number of [undefined, '', '555', 'contato', '0000000000', 'https://wa.me/5551999990000']) {
    assert.equal(commercialNumber(number), undefined)
  }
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
