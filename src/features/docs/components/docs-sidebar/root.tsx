import { Sidebar } from 'ixia-ui-react/sidebar'

function DocsSidebarRoot({ children, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar width={250} {...props}>
      <Sidebar.Content>{children}</Sidebar.Content>
    </Sidebar>
  )
}

export { DocsSidebarRoot }
