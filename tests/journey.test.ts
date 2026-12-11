import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyJourney, getJourneyNext, JOURNEY_LEVELS, journeyIds, parseJourney } from '../src/lib/journey'

test('journey continues at the first unfinished step and accepts a finished path', () => {
  assert.equal(getJourneyNext(emptyJourney()), null)
  const start = { ...emptyJourney(), level: 'iniciante' as const, completed: ['iniciante:ideia'] }
  assert.equal(getJourneyNext(start)?.id, 'roteiro')
  assert.equal(getJourneyNext({ ...start, completed: JOURNEY_LEVELS[0].steps.map(step => `iniciante:${step.id}`) }), null)
  assert.equal(new Set(journeyIds).size, journeyIds.length)
})
test('journey backup rejects unknown steps, levels and oversized data without losing valid confirmations', () => {
  const valid = { version: 1, level: 'intermediario', completed: ['iniciante:ideia', 'iniciante:ideia'] }
  assert.deepEqual(parseJourney(JSON.stringify(valid)).completed, ['iniciante:ideia'])
  for (const invalid of [{ ...valid, level: 'admin' }, { ...valid, completed: ['iniciante:nonexistent'] }, { ...valid, version: 2 }]) assert.throws(() => parseJourney(JSON.stringify(invalid)))
  assert.throws(() => parseJourney(' '.repeat(32769)))
})
