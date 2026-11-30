import { describe, it, expect } from 'vitest'
import postcss from 'postcss'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const srcDir = path.dirname(fileURLToPath(import.meta.url))

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? walk(path.join(dir, e.name))
      : e.name.endsWith('.css')
        ? [path.join(dir, e.name)]
        : [],
  )

describe('CSS syntax', () => {
  it.each(walk(srcDir).map((f) => [path.relative(srcDir, f), f]))(
    '%s parses without errors',
    (_name, file) => {
      expect(() =>
        postcss.parse(fs.readFileSync(file, 'utf8'), { from: file }),
      ).not.toThrow()
    },
  )
})
