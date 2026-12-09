import assert from 'node:assert/strict'
import test from 'node:test'
import { paymentConfigurationIssues, reservationConflict } from '../src/lib/payments/configuration'

const valid = {
  NODE_ENV: 'production', NEXT_PUBLIC_APP_URL: 'https://site.example',
  STRIPE_SECRET_KEY: `sk_test_${'a'.repeat(24)}`, STRIPE_WEBHOOK_SECRET: `whsec_${'b'.repeat(24)}`,
  MERCADOPAGO_ACCESS_TOKEN: `TEST-${'c'.repeat(24)}`, MERCADOPAGO_WEBHOOK_SECRET: 'd'.repeat(24),
  RESEND_API_KEY: `re_${'e'.repeat(24)}`, RESEND_FROM_EMAIL: '1M <contato@site.example>',
}

test('checkout exige credenciais, confirmação autenticada, remetente e URL válidos antes de reservar', () => {
  assert.deepEqual(paymentConfigurationIssues('stripe', valid), [])
  assert.deepEqual(paymentConfigurationIssues('mercadopago', valid), [])
  assert.ok(paymentConfigurationIssues('stripe', { ...valid, STRIPE_SECRET_KEY: 'sk_test_placeholder' }).includes('STRIPE_SECRET_KEY'))
  assert.ok(paymentConfigurationIssues('mercadopago', { ...valid, MERCADOPAGO_WEBHOOK_SECRET: undefined }).includes('MERCADOPAGO_WEBHOOK_SECRET'))
  assert.ok(paymentConfigurationIssues('stripe', { ...valid, RESEND_API_KEY: '' }).includes('RESEND_API_KEY'))
  for (const url of ['http://site.example', 'https://site.example/other', 'https://user:password@site.example']) {
    assert.ok(paymentConfigurationIssues('stripe', { ...valid, NEXT_PUBLIC_APP_URL: url }).includes('NEXT_PUBLIC_APP_URL'))
  }
  assert.deepEqual(paymentConfigurationIssues('stripe', { ...valid, NODE_ENV: 'development', NEXT_PUBLIC_APP_URL: 'http://localhost:3000' }), [])
})

test('conflitos simultâneos do mapa e do endereço viram conflito recuperável, sem esconder outros erros', () => {
  assert.equal(reservationConflict({ cause: { code: '23P01', constraint: 'blocks_map_area_exclusion' } }), 'area')
  assert.equal(reservationConflict({ code: '23505', constraint: 'blocks_instagram_unique' }), 'handle')
  assert.equal(reservationConflict({ code: '23505', constraint: 'unrelated' }), null)
  assert.equal(reservationConflict(new Error('connection error')), null)
})
