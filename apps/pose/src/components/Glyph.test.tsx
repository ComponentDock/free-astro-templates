import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { menuPaths, moonPaths, sparklesCircles, sparklesPaths, sunCircles } from './glyphs'

describe('Glyph', () => {
  it('renders stroke paths as an aria-hidden svg', () => {
    const { container } = render(<Glyph paths={menuPaths} />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('path')).toHaveLength(3)
    expect(container.querySelector('path')).toHaveAttribute('d', 'M4 5h16')
  })

  it('renders circles with their geometry', () => {
    const { container } = render(<Glyph paths={sparklesPaths} circles={sparklesCircles} />)

    const circle = container.querySelector('circle')!
    expect(container.querySelectorAll('path')).toHaveLength(3)
    expect(circle).toHaveAttribute('cx', '4')
    expect(circle).toHaveAttribute('cy', '20')
    expect(circle).toHaveAttribute('r', '2')
    expect(circle).toHaveAttribute('fill', 'none')
  })

  it('renders rects from a literal of the same shape', () => {
    const { container } = render(
      <Glyph
        paths={moonPaths}
        circles={sunCircles}
        rects={[{ x: '2', y: '4', width: '20', height: '16', rx: '2' }]}
        className="h-6 w-6"
      />,
    )

    const rect = container.querySelector('rect')!
    expect(rect).toHaveAttribute('x', '2')
    expect(rect).toHaveAttribute('y', '4')
    expect(rect).toHaveAttribute('width', '20')
    expect(rect).toHaveAttribute('height', '16')
    expect(rect).toHaveAttribute('rx', '2')
    expect(container.querySelector('svg')).toHaveClass('h-6 w-6')
  })
})
