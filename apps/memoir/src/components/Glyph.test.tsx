import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { calendarPaths, menuPaths, searchPaths, xPaths } from './glyphs'

describe('Glyph', () => {
  it('renders the hamburger geometry as an aria-hidden stroke svg', () => {
    const { container } = render(<Glyph entries={menuPaths} />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('path')).toHaveLength(3)
    expect(container.querySelectorAll('path')[0]).toHaveAttribute('d', 'M4 5h16')
  })

  it('renders the close-mark geometry', () => {
    const { container } = render(<Glyph entries={xPaths} />)

    expect(container.querySelectorAll('path')).toHaveLength(2)
    expect(container.querySelectorAll('path')[1]).toHaveAttribute('d', 'm6 6 12 12')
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

  it('honours an explicit className, strokeWidth and the default size', () => {
    const explicit = render(<Glyph entries={menuPaths} className="h-6 w-6" strokeWidth={1.5} />)
    const explicitSvg = explicit.container.querySelector('svg')!
    expect(explicitSvg).toHaveClass('h-6 w-6')
    expect(explicitSvg).toHaveAttribute('stroke-width', '1.5')
    explicit.unmount()

    const fallback = render(<Glyph entries={menuPaths} />)
    const fallbackSvg = fallback.container.querySelector('svg')!
    expect(fallbackSvg).toHaveClass('h-5 w-5')
    expect(fallbackSvg).toHaveAttribute('stroke-width', '2')
  })
})
