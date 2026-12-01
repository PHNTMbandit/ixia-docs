import { createIsomorphicFn } from '@tanstack/react-start'
import { getRequestHeader } from '@tanstack/react-start/server'
import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'

import { COLOR_PALETTES } from '@/features/color-palette/constants/color-palettes'

const STORAGE_KEY = 'color-palette',
  CHANGE_EVENT = 'color-palette-change',
  DEFAULT_PALETTE = 'venus',
  ColorPaletteContext = createContext<
    | {
        palette: string
        setPalette: (palette: string) => void
      }
    | undefined
  >(undefined),
  getInitialColorPalette = createIsomorphicFn()
    .server(() => parsePaletteCookie(getRequestHeader('cookie') ?? ''))
    .client(() => parsePaletteCookie(document.cookie))

function isPalette(value: string | null | undefined) {
  return COLOR_PALETTES.some((palette) => palette.value === value)
}

function parsePaletteCookie(cookie: string) {
  const entry = cookie.split(';').find((part) => part.trim().startsWith(`${STORAGE_KEY}=`)),
    value = entry?.trim().slice(STORAGE_KEY.length + 1)
  if (value !== undefined && isPalette(value)) {
    return value
  }
  return DEFAULT_PALETTE
}

function subscribe(onChange: () => void) {
  globalThis.addEventListener('storage', onChange)
  globalThis.addEventListener(CHANGE_EVENT, onChange)
  return () => {
    globalThis.removeEventListener('storage', onChange)
    globalThis.removeEventListener(CHANGE_EVENT, onChange)
  }
}

function getSnapshot() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored !== null && isPalette(stored)) {
    return stored
  }
  return parsePaletteCookie(document.cookie)
}

function setPalette(palette: string) {
  if (!isPalette(palette)) {
    throw new Error(`Unknown color palette: ${palette}`)
  }
  localStorage.setItem(STORAGE_KEY, palette)
  document.cookie = `${STORAGE_KEY}=${palette}; path=/; max-age=31536000; samesite=lax`
  document.documentElement.dataset.brand = palette
  globalThis.dispatchEvent(new Event(CHANGE_EVENT))
}

function getColorPaletteScript(initialPalette: string) {
  const values = JSON.stringify(COLOR_PALETTES.map((palette) => palette.value)),
    fallback = JSON.stringify(initialPalette)
  return `(function(){var p=${fallback};try{var s=localStorage.getItem('${STORAGE_KEY}');if(${values}.includes(s)){p=s}}catch(e){console.error('Failed to read color palette:',e)}document.documentElement.dataset.brand=p;document.cookie='${STORAGE_KEY}='+p+';path=/;max-age=31536000;samesite=lax'})();`
}

function ColorPaletteProvider({
  children,
  initialPalette,
}: {
  children: React.ReactNode
  initialPalette: string
}) {
  const palette = useSyncExternalStore(subscribe, getSnapshot, () => initialPalette)

  useEffect(() => {
    document.documentElement.dataset.brand = palette
  }, [palette])

  return <ColorPaletteContext value={{ palette, setPalette }}>{children}</ColorPaletteContext>
}

function useColorPalette() {
  const context = useContext(ColorPaletteContext)
  if (context === undefined) {
    throw new Error('useColorPalette must be used within a ColorPaletteProvider')
  }
  return context
}

export {
  ColorPaletteProvider,
  getColorPaletteScript,
  getInitialColorPalette,
  parsePaletteCookie,
  useColorPalette,
}
