import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { describe, expect, it } from 'vite-plus/test'

const docsDirectory = resolve('src/features/docs/content'),
  documents = [
    ...readdirSync(docsDirectory, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith('.mdx'))
      .map((entry) => resolve(entry.parentPath, entry.name)),
    resolve('README.md'),
  ].map((path) => ({ path, source: readFileSync(path, 'utf8') }))

describe('documentation Ixia UI imports', () => {
  it('does not use the removed package root entry point', () => {
    expect.hasAssertions()

    const invalid = documents
      .filter(({ source }) => /\b(?:from\s+|import\s*(?:\(\s*)?)['"]ixia-ui-react['"]/.test(source))
      .map(({ path }) => path)

    expect(invalid).toStrictEqual([])
  })

  it('uses entry points that export the documented components and utilities', async () => {
    expect.hasAssertions()

    const imports = documents.flatMap(({ path, source }) =>
      Array.from(
        source.matchAll(
          /\bimport\s+\{(?<bindings>[^}]+)\}\s+from\s+['"](?<entryPoint>ixia-ui-react\/[^'"]+)['"]/g,
        ),
        ({ groups }) => {
          if (!groups) {
            throw new Error(`Could not parse an Ixia UI import in ${path}`)
          }
          return { bindings: groups.bindings, entryPoint: groups.entryPoint, path }
        },
      ),
    )

    expect(imports.length).toBeGreaterThan(0)

    await Promise.all(
      imports.map(async ({ bindings, entryPoint, path }) => {
        const exports = await import(/* @vite-ignore */ entryPoint),
          names = bindings
            .split(',')
            .map((binding) => binding.trim())
            .filter((name) => name && !name.startsWith('type '))
            .map((name) => name.split(/\s+as\s+/)[0])

        for (const name of names) {
          expect(exports, `${path}: ${entryPoint}`).toHaveProperty(name)
        }
      }),
    )
  }, 30_000)
})
