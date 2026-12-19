import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Glyph } from './Glyph'

describe('Glyph', () => {
  it('renders stroke paths as an aria-hidden svg with the default size', () => {
    const { container } = render(<Glyph />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('xmlns', 'http://www.w3.org/2000/svg')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('fill', 'none')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('stroke-width', '2')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveClass('h-5 w-5')
    expect(svg.querySelectorAll('path')).toHaveLength(0)
    expect(svg.querySelectorAll('circle')).toHaveLength(0)
    expect(svg.querySelectorAll('rect')).toHaveLength(0)
  })

  it('renders the given paths with a custom class', () => {
    const { container } = render(<Glyph paths={['M4 5h16', 'M4 12h16']} className="h-6 w-6" />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-6 w-6')
    const paths = svg.querySelectorAll('path')
    expect(paths).toHaveLength(2)
    expect(paths[0]).toHaveAttribute('d', 'M4 5h16')
    expect(paths[1]).toHaveAttribute('d', 'M4 12h16')
  })

  it('renders circles with fill defaulting to none', () => {
    render(
      <Glyph
        paths={['M1 1']}
        circles={[
          { cx: '12', cy: '12', r: '4' },
          { cx: '2', cy: '2', r: '1', fill: 'currentColor' },
        ]}
      />,
    )
    const circles = document.querySelectorAll('circle')
    expect(circles).toHaveLength(2)
    expect(circles[0]).toHaveAttribute('cx', '12')
    expect(circles[0]).toHaveAttribute('fill', 'none')
    expect(circles[1]).toHaveAttribute('fill', 'currentColor')
  })

  it('renders rects with and without rx', () => {
    render(
      <Glyph
        rects={[
          { x: '3', y: '3', width: '18', height: '18', rx: '2' },
          { x: '5', y: '5', width: '14', height: '14' },
        ]}
      />,
    )
    const rects = document.querySelectorAll('rect')
    expect(rects).toHaveLength(2)
    expect(rects[0]).toHaveAttribute('rx', '2')
    expect(rects[0]).toHaveAttribute('width', '18')
    expect(rects[1]).not.toHaveAttribute('rx')
    expect(rects[1]).toHaveAttribute('height', '14')
  })
})
