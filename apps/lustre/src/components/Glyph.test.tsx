import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { chevronRightPaths, mousePaths, mouseRects, sunCircles, sunPaths } from './glyphs'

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
    const { container } = render(<Glyph paths={sunPaths} circles={sunCircles} />)

    expect(container.querySelectorAll('path')).toHaveLength(8)
    expect(container.querySelectorAll('circle')).toHaveLength(1)
    const circle = container.querySelector('circle')!
    expect(circle).toHaveAttribute('cx', '12')
    expect(circle).toHaveAttribute('cy', '12')
    expect(circle).toHaveAttribute('r', '4')
    expect(circle).toHaveAttribute('fill', 'none')
  })

  it('renders rects with their geometry and honours className', () => {
    const { container } = render(
      <Glyph paths={mousePaths} rects={mouseRects} className="h-6 w-6" />,
    )

    expect(container.querySelectorAll('path')).toHaveLength(1)
    expect(container.querySelector('path')).toHaveAttribute('d', 'M12 6v4')
    expect(container.querySelectorAll('rect')).toHaveLength(1)
    const rect = container.querySelector('rect')!
    expect(rect).toHaveAttribute('x', '5')
    expect(rect).toHaveAttribute('y', '2')
    expect(rect).toHaveAttribute('width', '14')
    expect(rect).toHaveAttribute('height', '20')
    expect(rect).toHaveAttribute('rx', '7')
    expect(container.querySelector('svg')).toHaveClass('h-6 w-6')
  })
})
