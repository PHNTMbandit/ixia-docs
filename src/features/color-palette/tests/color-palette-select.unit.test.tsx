import { fireEvent, render, waitFor } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { describe, expect, it } from 'vite-plus/test'

import {
  ColorPaletteProvider,
  getColorPaletteScript,
  parsePaletteCookie,
  useColorPalette,
} from '@/features/color-palette/hooks/use-color-palette'

import { ColorPaletteSelect } from '../components/color-palette-select'

function Example({ initialPalette = 'venus' }: { initialPalette?: string }) {
  return (
    <ColorPaletteProvider initialPalette={initialPalette}>
      <ColorPaletteSelect />
      <ChangePalette />
    </ColorPaletteProvider>
  )
}

function ChangePalette() {
  const { setPalette } = useColorPalette()
  return (
    <button type="button" onClick={() => setPalette('hogarth')}>
      Change palette
    </button>
  )
}

describe('color palette select', () => {
  it('renders the server-selected palette without accessing the DOM snapshot', () => {
    expect.hasAssertions()
    expect(renderToString(<Example initialPalette="hogarth" />)).toContain('data-brand="hogarth"')
  })

  it('validates cookie preferences', () => {
    expect.hasAssertions()
    expect(parsePaletteCookie('theme=dark; color-palette=hogarth')).toBe('hogarth')
    expect(parsePaletteCookie('color-palette=unknown')).toBe('venus')
    expect(parsePaletteCookie('color-palette=%invalid')).toBe('venus')
    expect(parsePaletteCookie('')).toBe('venus')
  })

  it('initializes the palette before hydration', () => {
    expect.hasAssertions()
    expect(getColorPaletteScript('hogarth')).toContain('document.documentElement.dataset.brand=p')
    expect(getColorPaletteScript('hogarth')).toContain('"hogarth"')
  })

  it('persists palette changes and restores them on remount', async () => {
    expect.hasAssertions()

    const originalPalette = document.documentElement.getAttribute('data-brand'),
      originalStorage = localStorage.getItem('color-palette'),
      originalCookie = document.cookie,
      screen = render(<Example />)

    try {
      fireEvent.click(screen.getByRole('button', { name: 'Change palette' }))
      await waitFor(() => {
        expect(screen.getByRole('combobox').querySelector('[data-brand="hogarth"]')).not.toBeNull()
      })
      expect(document.documentElement.dataset.brand).toBe('hogarth')
      expect(localStorage.getItem('color-palette')).toBe('hogarth')
      expect(document.cookie).toContain('color-palette=hogarth')
      screen.unmount()

      const restored = render(<Example />)
      try {
        expect(
          restored.getByRole('combobox').querySelector('[data-brand="hogarth"]'),
        ).not.toBeNull()
      } finally {
        restored.unmount()
      }
    } finally {
      screen.unmount()
      if (originalPalette === null) {
        document.documentElement.removeAttribute('data-brand')
      } else {
        document.documentElement.setAttribute('data-brand', originalPalette)
      }
      if (originalStorage === null) {
        localStorage.removeItem('color-palette')
      } else {
        localStorage.setItem('color-palette', originalStorage)
      }
      document.cookie = 'color-palette=; path=/; max-age=0'
      const originalEntry = originalCookie
        .split(';')
        .find((part) => part.trim().startsWith('color-palette='))
      if (originalEntry) {
        document.cookie = `${originalEntry.trim()}; path=/`
      }
    }
  })
})
