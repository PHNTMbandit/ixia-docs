import { render, screen } from '@testing-library/react'
import { IconProvider } from 'ixia-ui-react/icon'
// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { describe, expect, it } from 'vite-plus/test'

import { IconGallery, IconWeights } from '../components/icons'

function CustomIcon(props: React.ComponentProps<'svg'>) {
  return <svg data-testid="custom-icon" {...props} />
}

describe('icon gallery', () => {
  it('renders the complete icon registry', () => {
    expect.hasAssertions()

    render(
      <IconGallery>
        <IconGallery.All />
      </IconGallery>,
    )

    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(39)
    expect(new Set(items.map((item) => item.textContent)).size).toBe(39)
    expect(screen.getByRole('list').querySelectorAll('li > svg')).toHaveLength(39)
    expect(screen.getByText('3d')).toBeInTheDocument()
    expect(screen.getByText('layers')).toBeInTheDocument()
  })

  it('renders all weights with the requested icon and provider overrides', () => {
    expect.hasAssertions()

    render(
      <IconProvider icons={{ layers: CustomIcon }}>
        <IconWeights name="layers">
          <IconWeights.All />
        </IconWeights>
      </IconProvider>,
    )

    expect(screen.getAllByTestId('custom-icon')).toHaveLength(6)
    for (const weight of ['thin', 'light', 'regular', 'bold', 'fill', 'duotone']) {
      expect(screen.getByText(weight)).toBeInTheDocument()
    }
  })
})
