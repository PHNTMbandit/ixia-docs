// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { describe, expect, it } from 'vite-plus/test'

import { componentSearchSchema } from '../schemas/component-search'

describe('component search schema', () => {
  it('accepts an optional string query', () => {
    expect.hasAssertions()

    expect(componentSearchSchema.parse({})).toStrictEqual({})
    expect(componentSearchSchema.parse({ query: '' })).toStrictEqual({ query: '' })
    expect(componentSearchSchema.parse({ other: 'ignored', query: 'button' })).toStrictEqual({
      query: 'button',
    })
  })

  it('rejects non-string queries', () => {
    expect.hasAssertions()

    expect(componentSearchSchema.safeParse({ query: 123 })).toMatchObject({ success: false })
    // oxlint-disable-next-line unicorn/no-null -- Null is distinct from an omitted query.
    expect(componentSearchSchema.safeParse({ query: null })).toMatchObject({ success: false })
  })
})
