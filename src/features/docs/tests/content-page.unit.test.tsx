import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { allStylingPages } from 'content-collections'
import { StrictMode } from 'react'
// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { describe, expect, it, vi } from 'vite-plus/test'

import { ContentCodeBlock, ContentPage, ContentTableOfContents } from '../../content-page'
import type { ContentPageData } from '../../content-page'

function link(page: ContentPageData) {
  // The pagination button renders its label inside this anchor.
  // oxlint-disable-next-line jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label
  return <a href={`/styling/${page.slug}`} />
}

// Pages are real collection output; only their ordering is overridden per test.
function getPage(slug: string, order?: number): ContentPageData {
  const page = allStylingPages.find((item) => item.slug === slug)
  if (!page) {
    throw new Error(`Styling page "${slug}" is required for content page tests.`)
  }
  return { ...page, order }
}

function PageContents() {
  return (
    <>
      <ContentPage.Header>
        <ContentPage.Header.Category />
      </ContentPage.Header>
      <ContentPage.Pagination>
        <ContentPage.Pagination.Previous />
        <ContentPage.Pagination.Next />
      </ContentPage.Pagination>
      <ContentPage.TableOfContents aria-label="Contents" />
    </>
  )
}

describe('content page', () => {
  it('keeps the header reusable outside a page provider', () => {
    expect.hasAssertions()
    render(
      <ContentPage.Header>
        <ContentPage.Header.Title>Catalog</ContentPage.Header.Title>
      </ContentPage.Header>,
    )
    expect(screen.getByRole('heading', { name: 'Catalog' })).toBeInTheDocument()
  })

  it('composes metadata and navigation across non-consecutive order values', () => {
    expect.hasAssertions()
    const first = getPage('colors', 10),
      middle = getPage('theming', 30),
      last = getPage('typography', 90),
      pages = [last, first, middle]
    render(
      <ContentPage page={middle} pages={pages} link={link}>
        <PageContents />
      </ContentPage>,
    )

    expect(screen.getByText(middle.category ?? '')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Previous page' })).toHaveAttribute(
      'href',
      '/styling/colors',
    )
    expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute(
      'href',
      '/styling/typography',
    )
    expect(screen.queryByRole('navigation', { name: 'Contents' })).not.toBeInTheDocument()
    expect(pages).toStrictEqual([last, first, middle])
  })

  it('updates boundary navigation and the TOC when the page changes', () => {
    expect.hasAssertions()
    const first = getPage('colors', 10),
      middle = getPage('theming', 30),
      last = getPage('typography', 90),
      pages = [last, first, middle],
      { rerender } = render(
        <ContentPage page={middle} pages={pages} link={link}>
          <PageContents />
        </ContentPage>,
      )

    rerender(
      <ContentPage page={first} pages={pages} link={link}>
        <PageContents />
      </ContentPage>,
    )
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled()
    expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute(
      'href',
      '/styling/theming',
    )
    expect(
      within(screen.getByRole('navigation', { name: 'Contents' })).getByRole('button', {
        name: 'Brand',
      }),
    ).toBeInTheDocument()

    rerender(
      <ContentPage page={last} pages={pages} link={link}>
        <PageContents />
      </ContentPage>,
    )
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled()
  })

  it('preserves collection order when pages have no explicit order', () => {
    expect.hasAssertions()
    const first = getPage('theming'),
      second = getPage('typography')
    render(
      <ContentPage page={second} pages={[second, first]} link={link}>
        <PageContents />
      </ContentPage>,
    )
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled()
    expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute(
      'href',
      '/styling/theming',
    )
  })

  it('reports missing setup instead of rendering broken navigation', () => {
    expect.hasAssertions()
    const errors = vi.spyOn(console, 'error').mockReturnValue(undefined),
      page = getPage('theming')

    expect(() =>
      render(
        <ContentPage page={page} pages={[getPage('colors')]} link={link}>
          <PageContents />
        </ContentPage>,
      ),
    ).toThrow(/missing from its page collection/)
    expect(() =>
      render(
        <ContentPage page={page} pages={[page, getPage('colors')]}>
          <PageContents />
        </ContentPage>,
      ),
    ).toThrow(/requires a `link` prop/)
    errors.mockRestore()
  })

  it('takes headings from the caller and hides the TOC when there are none', () => {
    expect.hasAssertions()
    const { rerender } = render(<ContentTableOfContents headings={[]} aria-label="Contents" />)

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    rerender(
      <ContentPage
        page={getPage('theming')}
        headings={[{ id: 'custom', level: 2, text: 'Custom' }]}
      >
        <ContentPage.TableOfContents aria-label="Contents" className="my-lg" />
      </ContentPage>,
    )
    expect(screen.getByRole('navigation', { name: 'Contents' })).toHaveClass('my-lg')
    expect(screen.getByRole('button', { name: 'Custom' })).toBeInTheDocument()
  })

  it('copies the page source with the library copy button', async () => {
    expect.hasAssertions()
    const writeText = vi.fn<(text: string) => Promise<void>>().mockResolvedValue(undefined),
      page = getPage('theming')
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    render(
      <ContentPage page={page}>
        <ContentPage.Copy />
      </ContentPage>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Copy page' }))
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(page.content))
    vi.restoreAllMocks()
  })
})

function tsxCode(source: string) {
  // oxlint-disable-next-line tailwindcss/no-unknown-classes -- This is MDX's semantic language marker.
  return <code className="language-tsx">{source}</code>
}

describe('content code block', () => {
  it('renders repeated TSX fences as headerless code windows', () => {
    expect.hasAssertions()
    const source = '<Button variant="primary">Click Me</Button>\n'
    render(
      <StrictMode>
        <ContentCodeBlock>{tsxCode(source)}</ContentCodeBlock>
        <ContentCodeBlock>{tsxCode(source)}</ContentCodeBlock>
      </StrictMode>,
    )

    expect(screen.queryByRole('tablist')).not.toBeInTheDocument()
    expect(screen.getAllByText(source.trimEnd())).toHaveLength(2)
    expect(screen.queryByRole('button', { name: 'Click Me' })).not.toBeInTheDocument()
  })

  it('updates the displayed source when the fenced code changes', () => {
    expect.hasAssertions()
    const { rerender } = render(<ContentCodeBlock>{tsxCode('const first = 1\n')}</ContentCodeBlock>)

    rerender(<ContentCodeBlock>{tsxCode('const second = 2\n')}</ContentCodeBlock>)

    expect(screen.queryByText('const first = 1')).not.toBeInTheDocument()
    expect(screen.getByText('const second = 2')).toBeInTheDocument()
  })

  it('copies fenced JSX as literal source without the final newline', async () => {
    expect.hasAssertions()
    const writeText = vi.fn<(text: string) => Promise<void>>().mockResolvedValue(undefined),
      source = '<Button disabled>Copy me</Button>\n'
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    render(<ContentCodeBlock>{tsxCode(source)}</ContentCodeBlock>)

    fireEvent.click(screen.getByRole('button', { name: 'Copy code' }))
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(source.trimEnd()))
    expect(screen.getByText(source.trimEnd())).toBeInTheDocument()
    vi.restoreAllMocks()
  })
})
