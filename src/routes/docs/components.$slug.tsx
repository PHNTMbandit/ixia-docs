import { createFileRoute, notFound } from '@tanstack/react-router'

import { ContentPage } from '@/features/content-page'
import { BaseUIIcon, StorybookIcon } from '@/features/docs/components/brand-icons'
import {
  DocsPageContent,
  DocsPageTableOfContents,
  docsPageLink,
} from '@/features/docs/components/page'
import { getLocalizedPages } from '@/features/docs/utils/localized-pages'
import { docsHead } from '@/features/docs/utils/seo'
import { getLocale } from '@/paraglide/runtime'

export const Route = createFileRoute('/docs/components/$slug')({
  component: ComponentPage,
  loader: ({ params }) => {
    const pages = getLocalizedPages(getLocale()).components,
      page = pages.find((item) => item.slug === params.slug)

    if (!page) {
      throw notFound()
    }
    return { page, pages }
  },
  head: ({ loaderData }) =>
    docsHead({ description: loaderData?.page.description, title: loaderData?.page.title }),
})

function ComponentPage() {
  const { page, pages } = Route.useLoaderData()

  return (
    <ContentPage page={page} pages={pages} link={docsPageLink('/docs/components/$slug')}>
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
        <ContentPage.Header.Links>
          {page.baseUI && (
            <ContentPage.ExternalLink href={page.baseUI}>
              <BaseUIIcon />
              Base UI
            </ContentPage.ExternalLink>
          )}
          {page.storybook && (
            <ContentPage.ExternalLink href={page.storybook}>
              <StorybookIcon />
              Storybook
            </ContentPage.ExternalLink>
          )}
        </ContentPage.Header.Links>
      </ContentPage.Header>
      <DocsPageContent code={page.mdx} />
      <DocsPageTableOfContents />
      <ContentPage.PageNavigation>
        <ContentPage.PageNavigation.Previous />
        <ContentPage.PageNavigation.Next />
      </ContentPage.PageNavigation>
    </ContentPage>
  )
}
