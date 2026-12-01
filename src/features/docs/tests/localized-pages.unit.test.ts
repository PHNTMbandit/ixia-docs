import {
  allComponentPages,
  allComponentPagesJas,
  allOverviewPages,
  allOverviewPagesJas,
  allStylingPages,
  allStylingPagesJas,
} from 'content-collections'
// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { describe, expect, it } from 'vite-plus/test'

import { getLocalizedPages } from '../utils/localized-pages'

describe('localized documentation pages', () => {
  it('uses Japanese pages when Japanese is selected', () => {
    expect.hasAssertions()

    const {
      components: componentPages,
      overview: overviewPages,
      styling: stylingPages,
    } = getLocalizedPages('ja')

    expect([
      overviewPages.find((page) => page.slug === 'introduction')?.title,
      overviewPages.find((page) => page.slug === 'frameworks')?.title,
      stylingPages.find((page) => page.slug === 'dark-mode')?.title,
      stylingPages.find((page) => page.slug === 'colors')?.title,
      componentPages.find((page) => page.slug === 'accordion')?.title,
      componentPages.find((page) => page.slug === 'alert')?.title,
      componentPages.find((page) => page.slug === 'alert-dialog')?.title,
      componentPages.find((page) => page.slug === 'badge')?.title,
      componentPages.find((page) => page.slug === 'button')?.title,
      componentPages.find((page) => page.slug === 'autocomplete')?.title,
    ]).toStrictEqual([
      'はじめる',
      'フレームワーク',
      'ダークテーマ',
      'カラー',
      'アコーディオン',
      'アラート',
      'アラートダイアログ',
      'バッジ',
      'ボタン',
      'オートコンプリート',
    ])
  })

  it.each([
    [
      'en',
      {
        components: allComponentPages,
        overview: allOverviewPages,
        styling: allStylingPages,
      },
    ],
    [
      'ja',
      {
        components: allComponentPagesJas,
        overview: allOverviewPagesJas,
        styling: allStylingPagesJas,
      },
    ],
  ] as const)('returns the original %s collections without fallbacks', (locale, expected) => {
    expect.hasAssertions()

    const pages = getLocalizedPages(locale)
    expect(pages.components).toBe(expected.components)
    expect(pages.overview).toBe(expected.overview)
    expect(pages.styling).toBe(expected.styling)
  })

  it.each([
    ['overview', allOverviewPages, allOverviewPagesJas],
    ['styling', allStylingPages, allStylingPagesJas],
    ['components', allComponentPages, allComponentPagesJas],
  ])('has a Japanese page for each English %s page', (_section, englishPages, japanesePages) => {
    expect.hasAssertions()

    expect(japanesePages.map((page) => page.slug).toSorted()).toStrictEqual(
      englishPages.map((page) => page.slug).toSorted(),
    )
  })

  it('uses only English pages when English is selected', () => {
    expect.hasAssertions()

    const pages = getLocalizedPages('en').overview

    expect(pages.find((page) => page.slug === 'introduction')?.title).toBe('Introduction')
  })
})
