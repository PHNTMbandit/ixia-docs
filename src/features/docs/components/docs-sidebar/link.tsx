import { Link } from '@tanstack/react-router'
import type { LinkOptions } from '@tanstack/react-router'
import { Sidebar } from 'ixia-ui-react/sidebar'

type DocsSidebarLinkProps = LinkOptions & {
  children: React.ReactNode
}

function DocsSidebarLink({ children, ...linkOptions }: DocsSidebarLinkProps) {
  return (
    <Link className="mr-md w-full" {...linkOptions}>
      {({ isActive }) => (
        <Sidebar.MenuItem>
          <Sidebar.MenuButton isActive={isActive}>{children}</Sidebar.MenuButton>
        </Sidebar.MenuItem>
      )}
    </Link>
  )
}

export { DocsSidebarLink }
