import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import Glyph from './Glyph'

/**
 * The islands ship ChevronDown / Search / Heart / ShoppingBag / Menu / X
 * (Navbar) and ChevronLeft / ChevronRight / Star (Most Rated) through
 * Glyph — including circle geometry (the search lens), so both branches
 * below are exercised with the app's own literals; the rect branch is
 * covered with a literal of the same shape (no icon package ships; the
 * static bands' star glyph lives in `Icon.astro`).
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
      <Glyph paths={['m21 21-4.34-4.34']} circles={[{ cx: '11', cy: '11', r: '8' }]} />,
    )
    const circle = container.querySelector('circle')!
    expect(circle).toHaveAttribute('cx', '11')
    expect(circle).toHaveAttribute('cy', '11')
    expect(circle).toHaveAttribute('r', '8')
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
