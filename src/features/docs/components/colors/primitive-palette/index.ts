import { PrimitivePaletteRoot } from './root'
import { PrimitivePaletteScale } from './scale'
import { PrimitivePaletteSteps } from './steps'

const PrimitivePalette = Object.assign(PrimitivePaletteRoot, {
  Scale: PrimitivePaletteScale,
  Steps: PrimitivePaletteSteps,
})

export { PrimitivePalette }
