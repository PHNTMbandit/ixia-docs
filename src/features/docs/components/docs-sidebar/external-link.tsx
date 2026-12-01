import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr'
import { Sidebar } from 'ixia-ui-react/sidebar'

type DocsSidebarExternalLinkProps = React.ComponentProps<typeof Sidebar.MenuButton> & {
  href: string
}

function DocsSidebarExternalLink({ href, children, ...props }: DocsSidebarExternalLinkProps) {
  const handleClick = () => {
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  return (
    <Sidebar.MenuItem>
      <Sidebar.MenuButton onClick={handleClick} {...props}>
        {children} <ArrowUpRightIcon className="mr-xs ml-auto text-on-surface-variant" />
      </Sidebar.MenuButton>
    </Sidebar.MenuItem>
  )
}

export { DocsSidebarExternalLink }
