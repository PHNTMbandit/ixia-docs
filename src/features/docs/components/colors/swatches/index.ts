import { ColorSwatchesItem } from './item'
import { ColorSwatchesRole } from './role'
import { ColorSwatchesRoot } from './root'

const ColorSwatches = Object.assign(ColorSwatchesRoot, {
  Item: ColorSwatchesItem,
  Role: ColorSwatchesRole,
})

export { ColorSwatches }
export type { ColorTone } from './types'
