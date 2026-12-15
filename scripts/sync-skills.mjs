// Copia as skills versionadas em .agents/skills (lidas pelo Codex) para
// .claude/skills (lidas pelo Claude Code). A pasta .claude é ignorada pelo Git,
// então cada máquina roda este script depois de atualizar as skills.
// Uso: node scripts/sync-skills.mjs
import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const source = join(root, '.agents', 'skills')
const target = join(root, '.claude', 'skills')

if (!existsSync(source)) {
  console.error(`Pasta de origem não encontrada: ${source}`)
  process.exit(1)
}

mkdirSync(target, { recursive: true })

const skills = readdirSync(source).filter((name) =>
  statSync(join(source, name)).isDirectory(),
)

for (const name of skills) {
  cpSync(join(source, name), join(target, name), { recursive: true, force: true })
}

console.log(`${skills.length} skills copiadas para ${target}`)
