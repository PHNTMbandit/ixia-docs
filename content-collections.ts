// oxlint-disable typescript/no-unnecessary-type-parameters no-underscore-dangle
// oxlint-disable-next-line import/no-nodejs-modules
import { fileURLToPath } from 'node:url'

import { defineCollection, defineConfig } from '@content-collections/core'
import type { Root } from 'mdast'
import { visit } from 'unist-util-visit'
import { z } from 'zod'

import type { Locale } from '@/paraglide/runtime'

import { highlightRehype } from './src/features/highlight/utils/rehype-highlight'
import { compileMdxDocument } from './src/features/markdown-full/utils/compile-mdx'

interface EsmStatement {
  type: string
  source?: { value: string; raw?: string }
  specifiers?: {
    type: string
    imported?: { name: string }
    local?: { name: string }
  }[]
}

interface EsmNode {
  type: 'mdxjsEsm'
  data?: { estree?: { body: EsmStatement[] } }
}

function isEsm(node: unknown): node is EsmNode {
  return typeof node === 'object' && node !== null && 'type' in node && node.type === 'mdxjsEsm'
}

function isMappedComponentImport({ source, specifiers }: EsmStatement) {
  return Boolean(
    source?.value.startsWith('ixia-ui-react/') &&
    specifiers?.length &&
    specifiers.every(
      (specifier) =>
        specifier.type === 'ImportSpecifier' && /^[A-Z]/.test(specifier.local?.name ?? ''),
    ),
  )
}

function remarkLeanImports() {
  const iconEntry = fileURLToPath(import.meta.resolve('@phosphor-icons/react'))

  return (tree: Root) => {
    visit(tree, 'mdxjsEsm', (node: unknown, index, parent) => {
      if (!isEsm(node)) {
        return undefined
      }

      const estree = node.data?.estree
      if (!estree) {
        return undefined
      }

      estree.body = estree.body.flatMap((statement) => {
        if (statement.type === 'ImportDeclaration' && isMappedComponentImport(statement)) {
          return []
        }
        if (
          statement.type !== 'ImportDeclaration' ||
          statement.source?.value !== '@phosphor-icons/react'
        ) {
          return [statement]
        }

        const { specifiers } = statement
        if (
          !specifiers?.length ||
          specifiers.some(
            (specifier) =>
              specifier.type !== 'ImportSpecifier' ||
              !specifier.imported?.name.endsWith('Icon') ||
              specifier.imported.name.length <= 4,
          )
        ) {
          return [
            {
              ...statement,
              source: { ...statement.source, raw: JSON.stringify(iconEntry), value: iconEntry },
            },
          ]
        }

        const imports = []
        for (const specifier of specifiers) {
          const name = specifier.imported?.name
          if (!name) {
            throw new Error('Expected a named Phosphor icon import')
          }
          const entry = fileURLToPath(
            import.meta.resolve(`@phosphor-icons/react/${name.slice(0, -4)}`),
          )
          imports.push({
            ...statement,
            source: { ...statement.source, raw: JSON.stringify(entry), value: entry },
            specifiers: [specifier],
          })
        }
        return imports
      })

      if (estree.body.length === 0 && parent && index !== undefined) {
        ;(parent as { children: unknown[] }).children.splice(index, 1)
        return index
      }
      return undefined
    })
  }
}

function defineDocsCollection<TName extends string, TSchema extends typeof pageSchema>(collection: {
  name: TName
  locale: Locale
  folder: string
  schema: TSchema
}) {
  const { name, locale, folder, schema } = collection

  return defineCollection({
    directory: `${CONTENT_DIR}/${locale}/${folder}`,
    include: '*.mdx',
    name,
    schema,
    transform: async (document, context) => ({
      ...document,
      ...(await compileMdxDocument(context, document, compileOptions)),
      slug: document._meta.path,
    }),
  })
}

const CONTENT_DIR = 'src/features/docs/content',
  compileOptions = {
    cwd: process.cwd(),
    rehypePlugins: [highlightRehype],
    remarkPlugins: [remarkLeanImports],
  },
  PAGE_CATEGORIES = ['Component', 'Overview', 'Styling'],
  pageSchema = z.object({
    category: z.enum(PAGE_CATEGORIES),
    content: z.string(),
    description: z.string(),
    order: z.number().optional(),
    title: z.string(),
  }),
  componentPages = defineDocsCollection({
    folder: 'components',
    locale: 'en',
    name: 'componentPages',
    schema: pageSchema.extend({
      baseUI: z.string().optional(),
      source: z.string().optional(),
      storybook: z.string().optional(),
    }),
  }),
  componentPagesJa = defineDocsCollection({
    folder: 'components',
    locale: 'ja',
    name: 'componentPagesJa',
    schema: pageSchema.extend({
      baseUI: z.string().optional(),
      source: z.string().optional(),
      storybook: z.string().optional(),
    }),
  }),
  stylingPages = defineDocsCollection({
    folder: 'styling',
    locale: 'en',
    name: 'stylingPages',
    schema: pageSchema,
  }),
  stylingPagesJa = defineDocsCollection({
    folder: 'styling',
    locale: 'ja',
    name: 'stylingPagesJa',
    schema: pageSchema,
  }),
  overviewPages = defineDocsCollection({
    folder: 'overview',
    locale: 'en',
    name: 'overviewPages',
    schema: pageSchema,
  }),
  overviewPagesJa = defineDocsCollection({
    folder: 'overview',
    locale: 'ja',
    name: 'overviewPagesJa',
    schema: pageSchema,
  }),
  config = defineConfig({
    content: [
      componentPages,
      componentPagesJa,
      stylingPages,
      stylingPagesJa,
      overviewPages,
      overviewPagesJa,
    ],
  })

export { pageSchema }
export default config
