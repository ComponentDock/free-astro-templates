// Refreshes the status block in README.md from TEMPLATES.md.
// Usage: npm run readme:status
import { readFileSync, writeFileSync } from 'node:fs'

const counts = { done: 0, wip: 0, todo: 0 }
for (const line of readFileSync('TEMPLATES.md', 'utf8').split('\n')) {
  if (line.startsWith('- [x]')) counts.done += 1
  else if (line.startsWith('- [~]')) counts.wip += 1
  else if (line.startsWith('- [ ]')) counts.todo += 1
}

const total = counts.done + counts.wip + counts.todo
const block = `<!-- status:start -->

- Checklist entries: ${total} · Done: ${counts.done} · In progress: ${
  counts.wip
} · Not started: ${counts.todo}

<!-- status:end -->`

const readme = readFileSync('README.md', 'utf8')
if (!readme.includes('<!-- status:start -->')) {
  console.error('README.md has no status block markers')
  process.exit(1)
}
writeFileSync(
  'README.md',
  readme.replace(/<!-- status:start -->[\s\S]*?<!-- status:end -->/, block),
)
console.log(`README status updated: ${JSON.stringify({ total, ...counts })}`)
