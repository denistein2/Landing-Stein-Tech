import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { clientCases, publishedCases } from '../src/lib/cases'

test('only authorized client cases are published', () => {
  assert.deepEqual(publishedCases.map(c => c.slug), clientCases.filter(c => c.authorized).map(c => c.slug))
  for (const c of publishedCases) assert.equal(c.authorized, true)
})

test('every client case has an https link, a real image and useful text', () => {
  const slugs = new Set<string>()
  for (const c of clientCases) {
    assert.ok(!slugs.has(c.slug), 'slug repetido: ' + c.slug)
    slugs.add(c.slug)
    assert.equal(new URL(c.url).protocol, 'https:', c.slug)
    assert.ok(existsSync(join(process.cwd(), 'public', c.image)), 'imagem ausente: ' + c.image)
    assert.ok(c.alt.length >= 20, 'texto alternativo curto: ' + c.slug)
    assert.ok(c.delivered.length > 0 && c.delivered.length <= 4, c.slug)
  }
})
