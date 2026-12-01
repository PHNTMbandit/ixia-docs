import type { ColorSwatchItemProps, SwatchKind } from './types'

const COLOR_TONES = ['brand', 'accent', 'neutral', 'success', 'info', 'warning', 'error'] as const,
  ROLE_TOKENS: ColorSwatchItemProps[] = [
    { kind: 'fill', name: 'default', on: 'on-default' },
    { kind: 'fill', name: 'muted', on: 'on-default' },
    { kind: 'fill', name: 'container-low', on: 'on-container' },
    { kind: 'fill', name: 'container', on: 'on-container' },
    { kind: 'fill', name: 'container-high', on: 'on-container' },
    { kind: 'text', name: 'on-container-muted', on: 'container' },
    { kind: 'border', name: 'border' },
    { kind: 'border', name: 'border-strong' },
  ],
  cssVar = (name: string) => `var(--ixia-${name})`,
  SWATCH_STYLES: Record<SwatchKind, (name: string, on?: string) => React.CSSProperties> = {
    border: (name) => ({ borderColor: cssVar(name), borderWidth: 2 }),
    fill: (name, on) => ({ backgroundColor: cssVar(name), color: on && cssVar(on) }),
    text: (name, on = 'surface') => ({ backgroundColor: cssVar(on), color: cssVar(name) }),
  },
  SWATCH_CLASSES: Record<SwatchKind, string> = {
    border: 'bg-surface',
    fill: 'border border-border',
    text: 'border border-border',
  }

export { COLOR_TONES, ROLE_TOKENS, SWATCH_CLASSES, SWATCH_STYLES }
