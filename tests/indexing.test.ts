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
