import { BooksIcon } from '@phosphor-icons/react'
import { ListIcon } from '@phosphor-icons/react/dist/ssr'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Sidebar, SidebarInset, SidebarProvider } from 'ixia-ui-react/sidebar'

import { DocsSidebar } from '@/features/docs/components/docs-sidebar'
import { overviewLinks, resourceLinks, stylingLinks } from '@/features/docs/navigation'
import { getLocalizedPages } from '@/features/docs/utils/localized-pages'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

export const Route = createFileRoute('/docs')({
  component: RouteComponent,
  loader: () => getLocalizedPages(getLocale()).components,
})

function RouteComponent() {
  const componentPages = Route.useLoaderData()

  return (
    <SidebarProvider className="[--docs-sidebar-width:250px]" collapsible="none" id="docs">
      <DocsSidebar>
        <Sidebar.Header className="w-full">
          {(isExpanded) => {
            if (!isExpanded) {
              return undefined
            }
            return (
              <span className="flex items-center gap-xs">
                <BooksIcon />
                Docs
              </span>
            )
          }}
        </Sidebar.Header>
        <DocsSidebar.Group label="Overview">
          {overviewLinks.map(({ label, icon: Icon, linkOptions }) => (
            <DocsSidebar.Link key={label} {...linkOptions}>
              <Icon />
              {label}
            </DocsSidebar.Link>
          ))}
        </DocsSidebar.Group>
        <DocsSidebar.Group label="Styling">
          {stylingLinks.map(({ label, icon: Icon, linkOptions }) => (
            <DocsSidebar.Link key={label} {...linkOptions}>
              <Icon />
              {label}
            </DocsSidebar.Link>
          ))}
        </DocsSidebar.Group>
        <DocsSidebar.Group label="Components">
          {componentPages.map((component) => (
            <DocsSidebar.Link
              key={component.slug}
              params={{ slug: component.slug }}
              to="/docs/components/$slug"
            >
              {component.title}
            </DocsSidebar.Link>
          ))}
        </DocsSidebar.Group>
        <DocsSidebar.Group label="Resources">
          {resourceLinks.map(({ label, href }) => (
            <DocsSidebar.ExternalLink key={label} href={href}>
              {label}
            </DocsSidebar.ExternalLink>
          ))}
        </DocsSidebar.Group>
      </DocsSidebar>
      <SidebarInset>
        <div className="sticky top-0 z-20 flex items-center gap-xs border-b border-border bg-surface-background/90 px-sm py-2xs backdrop-blur-sm md:hidden">
          <Sidebar.Toggle aria-label={m['docs.navigation']()}>
            <ListIcon aria-hidden />
          </Sidebar.Toggle>
          <span className="style-text-default--1 text-on-surface-variant">
            {m['docs.navigation']()}
          </span>
        </div>
        <div className="mx-auto max-w-[60rem] p-xl">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
