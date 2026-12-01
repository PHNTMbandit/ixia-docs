import { use } from 'react'

import { IconGalleryItem } from '../gallery/item'
import { ICON_WEIGHTS } from './constants'
import { IconWeightsContext } from './context'

function IconWeightsAll() {
  const name = use(IconWeightsContext)

  return ICON_WEIGHTS.map((weight) => (
    <IconGalleryItem key={weight} name={name} weight={weight}>
      {weight}
    </IconGalleryItem>
  ))
}

export { IconWeightsAll }
