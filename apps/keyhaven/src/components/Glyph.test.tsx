import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Glyph } from './Glyph'

describe('Glyph', () => {
  it('renders paths, lines, circles and rects with the lucide svg chrome', () => {
    const { container } = render(
      <Glyph
        paths={['M1 1h4']}
        lines={[{ x1: 1, y1: 2, x2: 3, y2: 4 }]}
        circles={[
          { cx: 5, cy: 6, r: 7 },
          { cx: 8, cy: 9, r: 0.5, fill: 'currentColor' },
        ]}
        rects={[{ x: 2, y: 4, width: 20, height: 16, rx: 2 }]}
        className="h-7 w-7"
      />,
    )
    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('stroke-width', '2')
    expect(svg).toHaveClass('h-7 w-7')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('path')).toHaveAttribute('d', 'M1 1h4')
    expect(container.querySelector('line')).toHaveAttribute('x2', '3')
    const circles = container.querySelectorAll('circle')
    expect(circles).toHaveLength(2)
    expect(circles[0]).toHaveAttribute('fill', 'none')
    expect(circles[1]).toHaveAttribute('fill', 'currentColor')
    const rect = container.querySelector('rect')!
    expect(rect).toHaveAttribute('width', '20')
    expect(rect).toHaveAttribute('rx', '2')
  })

  it('renders the empty default svg when no geometry is passed', () => {
    const { container } = render(<Glyph />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-5 w-5')
    expect(container.querySelectorAll('path, line, circle, rect')).toHaveLength(0)
  })
})
