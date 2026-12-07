import { test } from 'node:test'
import assert from 'node:assert/strict'
import { funnelEventInput, sourceFrom } from '../src/lib/analytics/funnel'

test('origem é limitada a canais conhecidos, sem guardar parâmetros arbitrários', () => {
  assert.equal(sourceFrom('TikTok'), 'tiktok')
  assert.equal(sourceFrom('IG'), 'instagram')
  assert.equal(sourceFrom(null), 'direct')
  assert.equal(sourceFrom('pessoa@example.com'), 'other')
})

test('evento aceita somente etapas e canais previstos e rejeita dados adicionais', () => {
  assert.equal(funnelEventInput.safeParse({ event: 'profile_published', source: 'instagram' }).success, true)
  assert.equal(funnelEventInput.safeParse({ event: 'profile_published', source: 'pessoa@example.com' }).success, false)
  assert.equal(funnelEventInput.safeParse({ event: 'profile_published', source: 'direct', email: 'pessoa@example.com' }).success, false)
  assert.equal(funnelEventInput.safeParse({ event: 'payment_confirmed', source: 'direct' }).success, false)
})
