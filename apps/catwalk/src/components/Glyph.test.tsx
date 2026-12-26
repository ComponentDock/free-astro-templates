import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { chevronRightPaths, searchCircles, searchPaths } from './glyphs'

describe('Glyph', () => {
  it('renders stroke paths as an aria-hidden svg', () => {
    const { container } = render(<Glyph paths={chevronRightPaths} />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('path')).toHaveLength(1)
    expect(container.querySelector('path')).toHaveAttribute('d', 'm9 18 6-6-6-6')
  })

  it('renders circles with their geometry', () => {
    const { container } = render(<Glyph paths={searchPaths} circles={searchCircles} />)

    expect(container.querySelectorAll('path')).toHaveLength(1)
    expect(container.querySelector('path')).toHaveAttribute('d', 'm21 21-4.34-4.34')
    const circle = container.querySelector('circle')!
    expect(container.querySelectorAll('circle')).toHaveLength(1)
    expect(circle).toHaveAttribute('cx', '11')
    expect(circle).toHaveAttribute('cy', '11')
    expect(circle).toHaveAttribute('r', '8')
    expect(circle).toHaveAttribute('fill', 'none')
  })

  it('renders rects from a literal of the same shape', () => {
    const { container } = render(
      <Glyph
        rects={[{ x: '2', y: '6', width: '14', height: '12', rx: '2' }]}
        className="h-6 w-6"
      />,
    )

    const rect = container.querySelector('rect')!
    expect(container.querySelectorAll('rect')).toHaveLength(1)
    expect(rect).toHaveAttribute('x', '2')
    expect(rect).toHaveAttribute('y', '6')
    expect(rect).toHaveAttribute('width', '14')
    expect(rect).toHaveAttribute('height', '12')
    expect(rect).toHaveAttribute('rx', '2')
    expect(container.querySelector('svg')).toHaveClass('h-6 w-6')
  })
})
