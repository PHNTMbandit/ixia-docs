import { fireEvent, render, screen } from '@testing-library/react'
import { allComponentPages } from 'content-collections'
// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { describe, expect, it, vi } from 'vite-plus/test'

import { ComponentCard, ComponentSearch } from '../components/catalog'

const { navigate } = vi.hoisted(() => ({
  navigate: vi.fn<(options: { from: string; search: { query: string } }) => void>(),
}))

function MockLink({
  to,
  params,
  children,
  ...props
}: React.ComponentProps<'a'> & {
  to: string
  params: { slug: string }
}) {
  return (
    <a href={to.replace('$slug', params.slug)} {...props}>
      {children}
    </a>
  )
}

// oxlint-disable-next-line vitest/prefer-import-in-mock -- A typed mock would require an unsafe cast of Link.
vi.mock('@tanstack/react-router', () => ({
  Link: MockLink,
  useNavigate: () => navigate,
  useSearch: () => ({ query: 'button' }),
}))

describe('component catalog', () => {
  it('renders a component card linking to its documentation', () => {
    expect.hasAssertions()

    const component = allComponentPages.find((item) => item.slug === 'button')
    if (!component) {
      throw new Error('Button component documentation is missing.')
    }

    render(
      <ComponentCard component={component}>
        <ComponentCard.Preview data-testid="preview" />
        <ComponentCard.Header>
          <ComponentCard.Title />
          <ComponentCard.Description />
        </ComponentCard.Header>
      </ComponentCard>,
    )

    expect(screen.getByRole('link', { name: /Button/u })).toHaveAttribute(
      'href',
      '/docs/components/button',
    )
    expect(screen.getByText(component.description)).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByRole('link')).not.toHaveAccessibleName(/Click me/u)
  })

  it('renders the registered example without disabled styling or interaction', () => {
    expect.hasAssertions()

    const component = allComponentPages.find((item) => item.slug === 'button')
    if (!component) {
      throw new Error('Button component documentation is missing.')
    }

    render(
      <ComponentCard component={component}>
        <ComponentCard.Preview />
      </ComponentCard>,
    )

    expect(screen.getByRole('button', { hidden: true })).toHaveTextContent('Click me')
    expect(screen.getByRole('button', { hidden: true })).not.toBeDisabled()
    expect(screen.getByRole('button', { hidden: true }).parentElement).toHaveAttribute('inert')
    expect(screen.getByRole('button', { hidden: true }).parentElement).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    expect(screen.getByRole('button', { hidden: true }).parentElement).toHaveClass(
      'pointer-events-none',
    )
  })

  it('keeps custom preview content non-interactive', () => {
    expect.hasAssertions()

    const component = allComponentPages.find((item) => item.slug === 'button')
    if (!component) {
      throw new Error('Button component documentation is missing.')
    }

    render(
      <ComponentCard component={component}>
        <ComponentCard.Preview>
          <button type="button">Custom preview</button>
        </ComponentCard.Preview>
      </ComponentCard>,
    )

    expect(screen.getByRole('button', { hidden: true })).toHaveTextContent('Custom preview')
    expect(screen.getByRole('button', { hidden: true }).parentElement).toHaveAttribute('inert')
    expect(screen.queryByText('Click me')).not.toBeInTheDocument()
  })

  it('leaves the preview empty when no example is registered', () => {
    expect.hasAssertions()

    const component = allComponentPages.find((item) => item.slug === 'alert')
    if (!component) {
      throw new Error('Alert component documentation is missing.')
    }

    render(
      <ComponentCard component={{ ...component, slug: 'unregistered', title: 'Unregistered' }}>
        <ComponentCard.Preview data-testid="preview" />
        <ComponentCard.Header>
          <ComponentCard.Title />
        </ComponentCard.Header>
      </ComponentCard>,
    )

    expect(screen.getByTestId('preview').firstElementChild).toBeEmptyDOMElement()
    expect(screen.getByRole('link', { name: 'Unregistered' })).toHaveAttribute(
      'href',
      '/docs/components/unregistered',
    )
  })

  it('renders the registered alert example', () => {
    expect.hasAssertions()

    const component = allComponentPages.find((item) => item.slug === 'alert')
    if (!component) {
      throw new Error('Alert component documentation is missing.')
    }

    render(
      <ComponentCard component={component}>
        <ComponentCard.Preview data-testid="preview" />
      </ComponentCard>,
    )

    expect(screen.getByTestId('preview')).toHaveTextContent('Deployment complete')
    expect(screen.getByText('Deployment complete').closest('[inert]')).not.toBeNull()
  })

  it('uses the current search query and navigates when it changes', () => {
    expect.hasAssertions()

    render(
      <ComponentSearch>
        <ComponentSearch.Icon />
        <ComponentSearch.Input />
      </ComponentSearch>,
    )

    const input = screen.getByRole('searchbox', { name: 'Filter components' })
    expect(input).toHaveValue('button')

    fireEvent.change(input, { target: { value: 'alert' } })
    expect(navigate).toHaveBeenCalledWith({
      from: '/docs/components/',
      search: { query: 'alert' },
    })
  })
})
