import { Sidebar } from 'ixia-ui-react/sidebar'

type DocsSidebarGroupProps = React.ComponentProps<typeof Sidebar.Group> & {
  label: React.ReactNode
}

function DocsSidebarGroup({ label, children, ...props }: DocsSidebarGroupProps) {
  return (
    <Sidebar.Group {...props}>
      <Sidebar.GroupLabel>{label}</Sidebar.GroupLabel>
      <Sidebar.GroupContent>
        <Sidebar.Menu>{children}</Sidebar.Menu>
      </Sidebar.GroupContent>
    </Sidebar.Group>
  )
}

export { DocsSidebarGroup }
