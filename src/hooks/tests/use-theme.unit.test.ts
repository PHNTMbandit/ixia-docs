// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { describe, expect, it, vi } from 'vite-plus/test'

import { applyTheme } from '@/hooks/use-theme'

function withPrefersDark(matches: boolean, run: (root: HTMLElement) => void) {
  const root = document.documentElement
  vi.stubGlobal('matchMedia', () => ({ matches }))

  try {
    run(root)
  } finally {
    vi.unstubAllGlobals()
    root.className = ''
    delete root.dataset.theme
    root.style.colorScheme = ''
  }
}

describe('theme application', () => {
  it('sets the class, data-theme, and color-scheme for an explicit theme', () => {
    expect.hasAssertions()

    withPrefersDark(false, (root) => {
      applyTheme('dark')

      expect(root.className).toBe('dark')
      expect(root.dataset.theme).toBe('dark')
      expect(root.style.colorScheme).toBe('dark')
    })
  })

  it('resolves the system theme from the operating system preference', () => {
    expect.hasAssertions()

    withPrefersDark(true, (root) => {
      applyTheme('system')

      expect(root.dataset.theme).toBe('dark')
    })
  })

  it('replaces the previous theme', () => {
    expect.hasAssertions()

    withPrefersDark(false, (root) => {
      applyTheme('dark')
      applyTheme('light')

      expect(root.className).toBe('light')
      expect(root.dataset.theme).toBe('light')
    })
  })
})
