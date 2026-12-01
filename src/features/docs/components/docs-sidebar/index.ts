import { DocsSidebarExternalLink } from './external-link'
import { DocsSidebarGroup } from './group'
import { DocsSidebarLink } from './link'
import { DocsSidebarRoot } from './root'

const DocsSidebar = Object.assign(DocsSidebarRoot, {
  ExternalLink: DocsSidebarExternalLink,
  Group: DocsSidebarGroup,
  Link: DocsSidebarLink,
})

export { DocsSidebar }
