import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Glyph } from './Glyph'

describe('Glyph', () => {
  it('renders paths, circles and rects as inline SVG geometry', () => {
    const { container } = render(
      <Glyph
        paths={['M2 3h20']}
        circles={[{ cx: '12', cy: '10', r: '3' }]}
        rects={[{ x: '3', y: '3', width: '18', height: '18', rx: '2' }]}
        className="h-4 w-4"
      />,
    )
    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('stroke-width', '2')
    expect(svg).toHaveClass('h-4 w-4')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('path')).toHaveAttribute('d', 'M2 3h20')
    const circle = container.querySelector('circle')!
    expect(circle).toHaveAttribute('cx', '12')
    expect(circle).toHaveAttribute('r', '3')
    expect(circle).toHaveAttribute('fill', 'none')
    const rect = container.querySelector('rect')!
    expect(rect).toHaveAttribute('width', '18')
    expect(rect).toHaveAttribute('rx', '2')
  })

  it('renders a filled circle when the geometry asks for one', () => {
    const { container } = render(
      <Glyph circles={[{ cx: '6', cy: '7', r: '2', fill: 'currentColor' }]} />,
    )
    expect(container.querySelector('circle')).toHaveAttribute('fill', 'currentColor')
  })

  it('renders empty defaults when no geometry is given', () => {
    const { container } = render(<Glyph />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-5 w-5')
    expect(container.querySelectorAll('path')).toHaveLength(0)
    expect(container.querySelectorAll('circle')).toHaveLength(0)
    expect(container.querySelectorAll('rect')).toHaveLength(0)
  })
})
