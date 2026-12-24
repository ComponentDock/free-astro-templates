import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { calendarPaths, calendarRects, menuPaths, xPaths } from './glyphs'

/**
 * The islands render Menu / X / Calendar (with its rect) / Send, but Glyph
 * is the repo's shared island-glyph shape — this unit suite renders each
 * branch (the defaults, paths, rects) so the component stays at 100%
 * branches under the app-level coverage pre-check (see PIPELINE.md).
 */
describe('Glyph', () => {
  it('renders with defaults (no geometry, default size)', () => {
    const { container } = render(<Glyph />)

    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveClass('h-5 w-5')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg?.querySelectorAll('path')).toHaveLength(0)
    expect(svg?.querySelectorAll('rect')).toHaveLength(0)
  })

  it('renders the given lucide paths with the given class', () => {
    const { container } = render(<Glyph paths={menuPaths} className="h-6 w-6" />)

    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('h-6 w-6')
    const paths = [...(svg?.querySelectorAll('path') ?? [])].map((path) => path.getAttribute('d'))
    expect(paths).toEqual([...menuPaths])
    expect(svg?.querySelectorAll('rect')).toHaveLength(0)
  })

  it('renders the X geometry used by the open drawer', () => {
    const { container } = render(<Glyph paths={xPaths} />)

    const paths = [...(container.querySelectorAll('path') ?? [])].map((path) =>
      path.getAttribute('d'),
    )
    expect(paths).toEqual([...xPaths])
  })

  it('renders the rect body used by the appointment select', () => {
    const { container } = render(<Glyph paths={calendarPaths} rects={calendarRects} />)

    const svg = container.querySelector('svg')
    const paths = [...(svg?.querySelectorAll('path') ?? [])].map((path) => path.getAttribute('d'))
    expect(paths).toEqual([...calendarPaths])
    const rect = svg?.querySelector('rect')
    expect(rect).toHaveAttribute('x', '3')
    expect(rect).toHaveAttribute('y', '3')
    expect(rect).toHaveAttribute('width', '18')
    expect(rect).toHaveAttribute('height', '18')
    expect(rect).toHaveAttribute('rx', '2')
  })
})
