import { createFileRoute, notFound } from '@tanstack/react-router'

import { ContentPage } from '@/features/content-page'
import {
  DocsPageContent,
  DocsPageTableOfContents,
  docsPageLink,
} from '@/features/docs/components/page'
import { getLocalizedPages } from '@/features/docs/utils/localized-pages'
import { docsHead } from '@/features/docs/utils/seo'
import { getLocale } from '@/paraglide/runtime'

export const Route = createFileRoute('/docs/overview/$slug')({
  component: RouteComponent,
  loader: ({ params }) => {
    const pages = getLocalizedPages(getLocale()).overview,
      page = pages.find((item) => item.slug === params.slug)
    if (!page) {
      throw notFound()
    }
    return { page, pages }
  },
  head: ({ loaderData }) =>
    docsHead({ description: loaderData?.page.description, title: loaderData?.page.title }),
})

function RouteComponent() {
  const { page, pages } = Route.useLoaderData()

  return (
    <ContentPage page={page} pages={pages} link={docsPageLink('/docs/overview/$slug')}>
      <ContentPage.Header>
        <ContentPage.Header.Category />
        <ContentPage.Header.Heading>
          <ContentPage.Header.Title>{page.title}</ContentPage.Header.Title>
          <ContentPage.Header.Actions>
            <ContentPage.Copy />
            <ContentPage.Pagination>
              <ContentPage.Pagination.Previous />
              <ContentPage.Pagination.Next />
            </ContentPage.Pagination>
          </ContentPage.Header.Actions>
        </ContentPage.Header.Heading>
        <ContentPage.Header.Description>{page.description}</ContentPage.Header.Description>
      </ContentPage.Header>
      <DocsPageContent code={page.mdx} />
      <DocsPageTableOfContents />
    </ContentPage>
  )
}
