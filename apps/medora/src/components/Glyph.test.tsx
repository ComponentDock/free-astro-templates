import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import Glyph from './Glyph'

/**
 * The island ships Menu / X through Glyph — paths-only geometry, so the
 * circle and rect branches below are exercised with literal geometries of
 * the same shape the static bands ship (the circle- and rect-carrying
 * glyphs of this design live in `Icon.astro`, which the build-output test
 * measures in the exported HTML).
 */
describe('Glyph', () => {
  it('renders every path with the shared svg chrome', () => {
    const { container } = render(<Glyph paths={['M4 5h16', 'M4 12h16']} className="h-6 w-6" />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('fill', 'none')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveClass('h-6', 'w-6')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('path')).toHaveLength(2)
    expect(container.querySelectorAll('circle')).toHaveLength(0)
    expect(container.querySelectorAll('rect')).toHaveLength(0)
  })

  it('renders circle geometry with an explicit fill', () => {
    const { container } = render(
      <Glyph
        paths={['M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0']}
        circles={[{ cx: '12', cy: '10', r: '3' }]}
      />,
    )
    const circle = container.querySelector('circle')!
    expect(circle).toHaveAttribute('cx', '12')
    expect(circle).toHaveAttribute('cy', '10')
    expect(circle).toHaveAttribute('r', '3')
    expect(circle).toHaveAttribute('fill', 'none')
    expect(container.querySelectorAll('path')).toHaveLength(1)
  })

  it('renders rect geometry with its rx', () => {
    const { container } = render(
      <Glyph rects={[{ x: '3', y: '4', width: '18', height: '18', rx: '2' }]} />,
    )
    const rect = container.querySelector('rect')!
    expect(rect).toHaveAttribute('x', '3')
    expect(rect).toHaveAttribute('y', '4')
    expect(rect).toHaveAttribute('width', '18')
    expect(rect).toHaveAttribute('height', '18')
    expect(rect).toHaveAttribute('rx', '2')
    expect(container.querySelectorAll('path')).toHaveLength(0)
  })
})
