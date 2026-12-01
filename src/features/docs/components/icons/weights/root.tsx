import type { IconName } from 'ixia-ui-react/icon'

import { IconGalleryRoot } from '../gallery/root'
import { IconWeightsContext } from './context'

function IconWeightsRoot({ name, ...props }: React.ComponentProps<'ul'> & { name: IconName }) {
  return (
    <IconWeightsContext value={name}>
      <IconGalleryRoot {...props} />
    </IconWeightsContext>
  )
}

export { IconWeightsRoot }
