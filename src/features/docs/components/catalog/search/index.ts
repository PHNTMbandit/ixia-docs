import { ComponentSearchIcon } from './icon'
import { ComponentSearchInput } from './input'
import { ComponentSearchRoot } from './root'

const ComponentSearch = Object.assign(ComponentSearchRoot, {
  Icon: ComponentSearchIcon,
  Input: ComponentSearchInput,
})

export { ComponentSearch }
