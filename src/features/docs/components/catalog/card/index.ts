import { ComponentCardDescription } from './description'
import { ComponentCardHeader } from './header'
import { ComponentPreview } from './preview'
import { ComponentCardRoot } from './root'
import { ComponentCardTitle } from './title'

const ComponentCard = Object.assign(ComponentCardRoot, {
  Description: ComponentCardDescription,
  Header: ComponentCardHeader,
  Preview: ComponentPreview,
  Title: ComponentCardTitle,
})

export { ComponentCard }
