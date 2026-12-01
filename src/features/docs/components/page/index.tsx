import { Link } from '@tanstack/react-router'
import { cn } from 'ixia-ui-react/utils'

import { ContentPage } from '@/features/content-page'
import type { ContentPageData } from '@/features/content-page'
import { Mdx } from '@/features/markdown-full'

import { docsMdxComponents } from '../mdx/components'

type DocsPageRoute = '/docs/components/$slug' | '/docs/overview/$slug' | '/docs/styling/$slug'

function docsPageLink(to: DocsPageRoute) {
  return function DocsPageNeighborLink(page: ContentPageData) {
    return <Link to={to} params={{ slug: page.slug }} />
  }
}

function DocsPageContent({ components, ...props }: React.ComponentProps<typeof Mdx>) {
  return <Mdx components={{ ...docsMdxComponents, ...components }} {...props} />
}

function DocsPageTableOfContents({
  className,
  ...props
}: React.ComponentProps<typeof ContentPage.TableOfContents>) {
  return (
    <ContentPage.TableOfContents
      className={cn('fixed top-[119px] right-[8rem] hidden 2xl:block', className)}
      {...props}
    />
  )
}

export { DocsPageContent, DocsPageTableOfContents, docsPageLink, type DocsPageRoute }
