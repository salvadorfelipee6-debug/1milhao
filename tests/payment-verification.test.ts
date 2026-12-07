import { test } from 'node:test'
import assert from 'node:assert/strict'
import { paymentMatches } from '../src/lib/payments/verification'

test('o valor e a moeda devem corresponder ao pedido em centavos', () => {
  assert.equal(paymentMatches('99.00', 99, 'BRL'), true)
  assert.equal(paymentMatches('99.00', 98.99, 'BRL'), false)
  assert.equal(paymentMatches('99.00', 99, 'USD'), false)
  assert.equal(paymentMatches('99.00', null, 'BRL'), false)
  assert.equal(paymentMatches('0', 0, 'BRL'), false)
})
