import type { COLOR_TONES } from './constants'

type SwatchKind = 'fill' | 'text' | 'border'
type ColorTone = (typeof COLOR_TONES)[number]

interface ColorSwatchItemProps {
  name: string
  kind?: SwatchKind
  on?: string
}

export type { ColorSwatchItemProps, ColorTone, SwatchKind }
