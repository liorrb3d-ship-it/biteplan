import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import type { Plugin } from 'vite'

const listFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    return statSync(full).isDirectory() ? listFiles(full) : [full]
  })

/** After a build, writes dist/sw.js with every output file precached and a content-hash version. */
export function serviceWorker(template = 'pwa/sw.template.js'): Plugin {
  let outDir = 'dist'
  return {
    name: 'biteplan-sw',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const source = readFileSync(template, 'utf8')
      const hash = createHash('sha256').update(source)
      const files = listFiles(outDir)
        .map((f) => relative(outDir, f).split('\\').join('/'))
        .filter((f) => f !== 'sw.js' && !f.endsWith('.map') && !f.startsWith('.'))
        .sort()
      for (const f of files) hash.update(f).update(readFileSync(join(outDir, f)))
      const sw = source
        .replace('__SW_VERSION__', hash.digest('hex').slice(0, 12))
        .replace('__SW_PRECACHE__', JSON.stringify(['./', ...files]))
      writeFileSync(join(outDir, 'sw.js'), sw)
    },
  }
}
