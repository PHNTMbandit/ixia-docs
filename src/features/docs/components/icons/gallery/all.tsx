import { ICON_NAMES } from './constants'
import { IconGalleryItem } from './item'

function IconGalleryAll() {
  return ICON_NAMES.map((name) => <IconGalleryItem key={name} name={name} />)
}

export { IconGalleryAll }
