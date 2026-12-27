import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { arrowUpPaths, calendarPaths, moonPaths, searchPaths, share2Paths } from './glyphs'

describe('Glyph', () => {
  it('renders the arrow geometry as an aria-hidden stroke svg', () => {
    const { container } = render(<Glyph entries={arrowUpPaths} />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('path')).toHaveLength(2)
    expect(container.querySelectorAll('path')[0]).toHaveAttribute('d', 'm5 12 7-7 7 7')
  })

  it('renders a single-path glyph (the moon)', () => {
    const { container } = render(<Glyph entries={moonPaths} />)

    expect(container.querySelectorAll('path')).toHaveLength(1)
    expect(container.querySelectorAll('path')[0]).toHaveAttribute(
      'd',
      'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
    )
  })

  it('renders circle shapes with their attributes (the search lens)', () => {
    const { container } = render(<Glyph entries={searchPaths} />)

    expect(container.querySelectorAll('path')).toHaveLength(1)
    const circle = container.querySelector('circle')!
    expect(circle).toHaveAttribute('cx', '11')
    expect(circle).toHaveAttribute('cy', '11')
    expect(circle).toHaveAttribute('r', '8')
  })

  it('renders rect shapes with their attributes (the calendar body)', () => {
    const { container } = render(<Glyph entries={calendarPaths} />)

    expect(container.querySelectorAll('path')).toHaveLength(3)
    const rect = container.querySelector('rect')!
    expect(rect).toHaveAttribute('x', '3')
    expect(rect).toHaveAttribute('width', '18')
    expect(rect).toHaveAttribute('rx', '2')
  })

  it('renders multiple circles in one glyph (the share mark)', () => {
    const { container } = render(<Glyph entries={share2Paths} />)

    expect(container.querySelectorAll('circle')).toHaveLength(3)
    expect(container.querySelectorAll('path')).toHaveLength(2) // the folded lines
  })

  it('honours an explicit className, strokeWidth and the default size', () => {
    const explicit = render(<Glyph entries={moonPaths} className="h-6 w-6" strokeWidth={1.5} />)
    const explicitSvg = explicit.container.querySelector('svg')!
    expect(explicitSvg).toHaveClass('h-6 w-6')
    expect(explicitSvg).toHaveAttribute('stroke-width', '1.5')
    explicit.unmount()

    const fallback = render(<Glyph entries={moonPaths} />)
    const fallbackSvg = fallback.container.querySelector('svg')!
    expect(fallbackSvg).toHaveClass('h-5 w-5')
    expect(fallbackSvg).toHaveAttribute('stroke-width', '2')
  })
})
