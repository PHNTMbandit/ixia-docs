import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react/dist/ssr'
import { Button } from 'ixia-ui-react/button'

import { useContentPage } from '../context'
import type { ContentPageData } from '../types'

type PaginationLinkProps = Omit<React.ComponentProps<typeof Button>, 'render'>

function PageNavigationRoot(props: React.ComponentProps<'div'>) {
  return <div className="flex items-center justify-between py-xl" {...props} />
}

function PageNavigationLink({ page, ...props }: PaginationLinkProps & { page?: ContentPageData }) {
  const { link } = useContentPage()
  if (!page) {
    return <Button {...props} disabled nativeButton />
  }
  if (!link) {
    throw new Error('ContentPage.PageNavigation requires a `link` prop on <ContentPage>.')
  }
  return (
    <Button
      title={page.title}
      nativeButton={false}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- The rendered element is a navigation link.
      role="link"
      variant="secondary"
      tone="neutral"
      render={link(page)}
      {...props}
    />
  )
}

function Next(props: PaginationLinkProps) {
  const { next } = useContentPage()

  return (
    <PageNavigationLink page={next} {...props}>
      {next?.title}
      <CaretRightIcon />
    </PageNavigationLink>
  )
}

function Previous(props: PaginationLinkProps) {
  const { previous } = useContentPage()

  return (
    <PageNavigationLink page={previous} {...props}>
      <CaretLeftIcon />
      {previous?.title}
    </PageNavigationLink>
  )
}

const ContentPageNavigation = Object.assign(PageNavigationRoot, { Next, Previous })

export { ContentPageNavigation }
