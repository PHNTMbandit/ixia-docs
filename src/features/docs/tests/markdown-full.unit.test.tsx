import { render, screen } from '@testing-library/react'
import { allComponentPages } from 'content-collections'
// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { describe, expect, it } from 'vite-plus/test'

import { Mdx } from '../../markdown-full'
import { extractMdxHeadings } from '../../markdown-full/utils/mdx-headings'

const CodeExample = Object.assign(
    ({ children }: React.ComponentProps<'div'>) => <div>{children}</div>,
    { Preview: 'div' },
  ),
  tags = { Button: 'button', ButtonGroup: 'div', CodeExample }

describe('markdown full', () => {
  it('extracts unique, GitHub-style heading ids and ignores code fences', () => {
    expect.hasAssertions()
    expect(
      extractMdxHeadings(
        '# Title\n\n## Repeated\n\n### Repeated\n\n```md\n## Not a heading\n```\n\n## `Code` & more',
      ),
    ).toStrictEqual([
      { id: 'title', level: 1, text: 'Title' },
      { id: 'repeated', level: 2, text: 'Repeated' },
      { id: 'repeated-1', level: 3, text: 'Repeated' },
      { id: 'code--more', level: 2, text: 'Code & more' },
    ])
  })

  it('renders compiled output with heading ids and default styling', () => {
    expect.hasAssertions()
    const page = allComponentPages.find((item) => item.slug === 'button')
    if (!page) {
      throw new Error('The button page is required for this test.')
    }
    const { container } = render(<Mdx code={page.mdx} components={tags} className="my-lg" />)

    expect(container.firstElementChild).toHaveClass('my-lg')
    expect(screen.getByRole('heading', { level: 2, name: 'Import' })).toHaveAttribute(
      'id',
      'import',
    )
    expect(screen.getByRole('heading', { level: 2, name: 'Import' })).toHaveClass('text-xl')
    expect(screen.getByRole('button', { name: 'Fill' })).toBeInTheDocument()
  })

  it('overrides components while preserving heading ids when rerendered', () => {
    expect.hasAssertions()
    const page = allComponentPages.find((item) => item.slug === 'button')
    if (!page) {
      throw new Error('The button page is required for this test.')
    }
    const { rerender } = render(<Mdx code={page.mdx} components={tags} />)

    rerender(
      <Mdx
        code={page.mdx}
        components={{
          ...tags,
          h2: ({ children, ...props }: React.ComponentProps<'h2'>) => (
            <h2 data-custom="" {...props}>
              {children}
            </h2>
          ),
        }}
      />,
    )
    expect(screen.getByRole('heading', { level: 2, name: 'Import' })).toHaveAttribute('data-custom')
    expect(screen.getByRole('heading', { level: 2, name: 'Import' })).toHaveAttribute(
      'id',
      'import',
    )
  })
})
