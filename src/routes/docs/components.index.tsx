import { createFileRoute } from '@tanstack/react-router'

import { ContentPageHeader } from '@/features/content-page'
import { ComponentCard, ComponentSearch } from '@/features/docs/components/catalog'
import { componentSearchSchema } from '@/features/docs/schemas/component-search'
import { getLocalizedPages } from '@/features/docs/utils/localized-pages'
import { docsHead } from '@/features/docs/utils/seo'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

export const Route = createFileRoute('/docs/components/')({
  component: ComponentsIndex,
  validateSearch: componentSearchSchema,
  loader: () => getLocalizedPages(getLocale()).components,
  head: () =>
    docsHead({
      description: m['docs.components.description'](),
      title: m['docs.components.title'](),
    }),
})

function ComponentsIndex() {
  const { query } = Route.useSearch(),
    componentPages = Route.useLoaderData(),
    pages = componentPages.filter((component) =>
      component.title.toLowerCase().includes(query?.toLowerCase() ?? ''),
    )

  return (
    <section className="flex flex-col gap-lg">
      <ContentPageHeader>
        <ContentPageHeader.Title>{m['docs.components.title']()}</ContentPageHeader.Title>
        <ContentPageHeader.Description>
          {m['docs.components.description']()}
        </ContentPageHeader.Description>
      </ContentPageHeader>
      <ComponentSearch>
        <ComponentSearch.Icon />
        <ComponentSearch.Input />
      </ComponentSearch>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(312px,100%),1fr))] gap-md">
        {pages.map((component) => (
          <li key={component.slug}>
            <ComponentCard component={component}>
              <ComponentCard.Header>
                <ComponentCard.Title />
              </ComponentCard.Header>
            </ComponentCard>
          </li>
        ))}
      </ul>
    </section>
  )
}
