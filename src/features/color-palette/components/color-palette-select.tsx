import { Select } from 'ixia-ui-react/select'
import type { SelectTrigger } from 'ixia-ui-react/select'
import { cn } from 'ixia-ui-react/utils'

import { COLOR_PALETTES } from '@/features/color-palette/constants/color-palettes'
import type { ColorPalette } from '@/features/color-palette/constants/color-palettes'
import { useColorPalette } from '@/features/color-palette/hooks/use-color-palette'

import { ColorPaletteSwatch } from './color-palette-swatch'

type ColorPaletteSelectProps = React.ComponentProps<typeof SelectTrigger>

export function ColorPaletteSelect({
  className,
  children,
  ref,
  ...props
}: ColorPaletteSelectProps) {
  const { palette: currentPalette, setPalette } = useColorPalette()

  return (
    <Select<ColorPalette>
      // oxlint-disable-next-line unicorn/no-null -- Base UI uses null for a controlled empty selection.
      value={COLOR_PALETTES.find((palette) => palette.value === currentPalette) ?? null}
      onValueChange={(palette) => {
        if (palette) {
          setPalette(palette.value)
        }
      }}
    >
      <Select.Trigger variant="ghost" className={cn('', className)} ref={ref} {...props}>
        <Select.Value>
          {(value: ColorPalette | null) => {
            if (value === null) {
              return undefined
            }
            return <ColorPaletteSwatch palette={value} />
          }}
        </Select.Value>
      </Select.Trigger>
      <Select.Popup>
        <Select.List>
          {COLOR_PALETTES.map((palette) => (
            <Select.Item key={palette.value} value={palette}>
              <Select.Title>
                <ColorPaletteSwatch palette={palette} />
                {palette.label}
              </Select.Title>
            </Select.Item>
          ))}
        </Select.List>
      </Select.Popup>
      {children}
    </Select>
  )
}
