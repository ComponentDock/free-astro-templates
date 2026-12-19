import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Glyph } from './Glyph'

describe('Glyph', () => {
  it('renders the given paths as an aria-hidden svg', () => {
    const { container } = render(<Glyph paths={['M4 5h16', 'M4 12h16']} />)

    const svg = container.querySelector('svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg?.querySelectorAll('path')).toHaveLength(2)
    expect(svg?.querySelector('path')).toHaveAttribute('d', 'M4 5h16')
    expect(svg?.querySelector('circle')).toBeNull()
  })

  it('renders circles with the default none fill', () => {
    const { container } = render(
      <Glyph paths={['M12 2v2']} circles={[{ cx: '12', cy: '12', r: '4' }]} />,
    )

    const circle = container.querySelector('circle')
    expect(circle).toHaveAttribute('cx', '12')
    expect(circle).toHaveAttribute('cy', '12')
    expect(circle).toHaveAttribute('r', '4')
    expect(circle).toHaveAttribute('fill', 'none')
  })
})
