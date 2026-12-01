import { cn } from 'ixia-ui-react/utils'

import type { ColorPalette } from '@/features/color-palette/constants/color-palettes'

type ColorPaletteSwatchProps = React.ComponentProps<'div'> & {
  palette: ColorPalette
}

export function ColorPaletteSwatch({ palette, className, ref, ...props }: ColorPaletteSwatchProps) {
  return (
    <div
      data-brand={palette.value}
      aria-label={palette.label}
      style={{
        backgroundImage:
          'linear-gradient(180deg, var(--ixia-brand-default), var(--ixia-accent-default))',
      }}
      className={cn('aspect-square size-md rounded-full', className)}
      ref={ref}
      {...props}
    />
  )
}
