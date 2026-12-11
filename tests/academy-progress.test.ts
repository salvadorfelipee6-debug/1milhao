import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyProgress, parseAcademyProgress, withCompleted } from '../src/lib/academy/progress'

test('backup só aceita esta formação, versão e aulas conhecidas', () => {
  for (const value of [null, [], { version: 2, course: 'tiktok-ugc', completed: [] }, { version: 1, course: 'outro', completed: [] }, { version: 1, course: 'tiktok-ugc', completed: ['<script>'] }, { version: 1, course: 'tiktok-ugc', completed: [123] }]) assert.throws(() => parseAcademyProgress(JSON.stringify(value)))
  assert.throws(() => parseAcademyProgress('x'.repeat(32769)))
  assert.throws(() => parseAcademyProgress('invalid json'))
})
test('conclusão sobrevive a exportação sem duplicar e pode ser removida', () => {
  const done = withCompleted(withCompleted(emptyProgress(), 'o-que-e-ugc', true), 'o-que-e-ugc', true)
  assert.deepEqual(parseAcademyProgress(JSON.stringify(done)).completed, ['o-que-e-ugc'])
  assert.deepEqual(withCompleted(done, 'o-que-e-ugc', false), emptyProgress())
  assert.deepEqual(withCompleted(done, 'inexistente', true), done)
})
