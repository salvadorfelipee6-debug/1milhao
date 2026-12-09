import assert from 'node:assert/strict'
import test from 'node:test'
import { buildScript, compareResults, continuationRate, emptyWorkspace, EXAMPLE_DRAFT, parseBackup, resultInputSchema, type VideoResult } from '../src/lib/creator-tools/engine'

test('o roteiro conserva os fatos fornecidos sem fabricar prova ou números', () => {
  const script = buildScript(EXAMPLE_DRAFT)
  assert.match(script, /macarrão em uma panela/)
  assert.match(script, /coloco os ingredientes na mesma panela/i)
  assert.match(script, /no fim, tenho só uma panela para lavar/)
  assert.doesNotMatch(script, /viral|milhões|vendas|garantido|100%/i)
  const noObservation = buildScript({ ...EXAMPLE_DRAFT, observation: '' })
  assert.doesNotMatch(noObservation, /O que eu observei/)
})
test('backup inválido não é aceito e progresso duplicado não vira conclusão', () => {
  const data = emptyWorkspace()
  data.completed = [0, 0, 0, 0, 0, 0, 0]
  assert.deepEqual(parseBackup(JSON.stringify(data)).completed, [0])
  assert.throws(() => parseBackup('{broken'))
  assert.throws(() => parseBackup(JSON.stringify({ ...data, version: 2 })))
  assert.throws(() => parseBackup(JSON.stringify({ ...data, draft: { ...data.draft, script: 'x'.repeat(10001) } })))
})
test('dados de continuação impossíveis e números negativos são recusados', () => {
  const result = { title: 'Versão A', opening: 'Olha como eu faço', platform: 'Instagram', hours: '24', views: '100' }
  assert.equal(resultInputSchema.safeParse({ ...result, continued: '101' }).success, false)
  assert.equal(resultInputSchema.safeParse({ ...result, views: '-1' }).success, false)
  assert.equal(resultInputSchema.safeParse({ ...result, continued: '' }).success, true)
  assert.equal(resultInputSchema.safeParse({ ...result, continued: '0' }).success, true)
})
test('comparação exige a mesma rede e janela e trata zero sem dividir por zero', () => {
  const base: VideoResult = { id: 'a', title: 'Versão A', opening: 'Abertura A', platform: 'Instagram', hours: 24, views: 0, continued: 0, createdAt: '2026-12-09T12:00:00.000Z' }
  assert.equal(continuationRate(base), null)
  assert.match(compareResults(base, { ...base, id: 'b', platform: 'TikTok' }), /mesma rede/)
  assert.match(compareResults(base, { ...base, id: 'b', hours: 48 }), /mesmo tempo/)
  const comparison = compareResults({ ...base, views: 100, continued: 40 }, { ...base, id: 'b', title: 'Versão B', views: 200, continued: 100 })
  assert.match(comparison, /Versão B/)
  assert.match(comparison, /50%/)
  assert.doesNotMatch(comparison, /garant|viral/i)
})
