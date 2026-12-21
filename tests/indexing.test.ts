import { test } from 'node:test'
import assert from 'node:assert/strict'
import { allowIndexing } from '../src/lib/indexing'

test('somente o domínio oficial de produção pode ser indexado', () => {
  const host = 'steintechnology.com.br'
  const production = { VERCEL_ENV: 'production' }
  assert.equal(allowIndexing(production, host), true)
  assert.equal(allowIndexing({ ...production, SITE_INDEXABLE: 'false' }, host), false)
  assert.equal(allowIndexing({ ...production, SITE_URL: 'https://preview.example' }, host), false)
  assert.equal(allowIndexing({ VERCEL_ENV: 'preview', SITE_INDEXABLE: 'true' }, host), false)
  assert.equal(allowIndexing({ SITE_INDEXABLE: 'true' }, 'localhost:3000'), false)
  assert.equal(allowIndexing(production, 'preview.example'), false)
  assert.equal(allowIndexing(production, null), false)
})

test('produção na Netlify também pode ser indexada, só no domínio oficial', () => {
  const host = 'steintechnology.com.br'
  const netlify = { CONTEXT: 'production' }
  assert.equal(allowIndexing(netlify, host), true)
  assert.equal(allowIndexing({ ...netlify, SITE_INDEXABLE: 'false' }, host), false)
  assert.equal(allowIndexing({ CONTEXT: 'deploy-preview', SITE_INDEXABLE: 'true' }, host), false)
  assert.equal(allowIndexing({ CONTEXT: 'branch-deploy' }, host), false)
  assert.equal(allowIndexing(netlify, 'deploy-preview-9--landing-stein-tech.netlify.app'), false)
})

test('a função sem CONTEXT usa o build da Netlify e respeita bloqueios explícitos', () => {
  const host = 'steintechnology.com.br'
  assert.equal(allowIndexing({}, host, 'production'), true)
  assert.equal(allowIndexing({}, 'preview.netlify.app', 'production'), false)
  assert.equal(allowIndexing({ CONTEXT: 'deploy-preview' }, host, 'production'), false)
  assert.equal(allowIndexing({ SITE_INDEXABLE: 'false' }, host, 'production'), false)
  assert.equal(allowIndexing({ SITE_INDEXABLE: 'true' }, host, 'blocked'), false)
  assert.equal(allowIndexing({}, host), false)
})
