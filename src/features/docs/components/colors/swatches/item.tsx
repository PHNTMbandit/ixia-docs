import { cn } from 'ixia-ui-react/utils'

import { SWATCH_CLASSES, SWATCH_STYLES } from './constants'
import type { ColorSwatchItemProps } from './types'

function ColorSwatchesItem({ name, kind = 'fill', on }: ColorSwatchItemProps) {
  const showSample = kind === 'text' || (kind === 'fill' && Boolean(on))

  return (
    <figure className="m-0 flex min-w-0 flex-col gap-xs">
      <div
        aria-hidden="true"
        style={SWATCH_STYLES[kind](name, on)}
        className={cn(
          'flex aspect-4/3 items-center justify-center rounded-md style-text-strong-1',
          SWATCH_CLASSES[kind],
        )}
      >
        {showSample && 'Aa'}
      </div>
      <figcaption className="truncate text-xs text-on-surface-variant" title={name}>
        {name}
      </figcaption>
    </figure>
  )
}

export { ColorSwatchesItem }
