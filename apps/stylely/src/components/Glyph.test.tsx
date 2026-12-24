import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Glyph } from './Glyph'
import { calendarCheckPaths, calendarCheckRects } from './glyphs'

describe('Glyph', () => {
  it('renders each path as an inline lucide-style SVG', () => {
    const { container } = render(<Glyph paths={['M4 5h16', 'M4 12h16']} className="h-6 w-6" />)
    const svg = container.querySelector('svg')!

    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('fill', 'none')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('stroke-width', '2')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveClass('h-6', 'w-6')
    expect(container.querySelectorAll('path')).toHaveLength(2)
    expect(container.querySelector('path')).toHaveAttribute('d', 'M4 5h16')
  })

  it('renders rect bodies — the island CalendarCheck geometry', () => {
    // The Appointment submit's CalendarCheck carries a rect body, so this
    // branch ships in real island markup.
    const { container } = render(<Glyph paths={calendarCheckPaths} rects={calendarCheckRects} />)
    const rect = container.querySelector('rect')!

    expect(container.querySelectorAll('rect')).toHaveLength(1)
    expect(rect).toHaveAttribute('x', '3')
    expect(rect).toHaveAttribute('y', '3')
    expect(rect).toHaveAttribute('width', '18')
    expect(rect).toHaveAttribute('height', '18')
    expect(rect).toHaveAttribute('rx', '2')
    expect(container.querySelectorAll('path')).toHaveLength(calendarCheckPaths.length)
  })

  it('renders circle bodies with their fill — disclosed literal geometry', () => {
    // This design's circle-carrying glyphs (Scissors handles, Palette dots,
    // MapPin dot) live in the static bands via Icon.astro; no island glyph
    // has a circle body, so this branch is covered here with a literal
    // geometry (disclosed, per repo convention).
    const { container } = render(
      <Glyph
        circles={[
          { cx: '6', cy: '6', r: '3' },
          { cx: '13.5', cy: '6.5', r: '.5', fill: 'currentColor' },
        ]}
      />,
    )
    const circles = container.querySelectorAll('circle')

    expect(circles).toHaveLength(2)
    expect(circles[0]).toHaveAttribute('cx', '6')
    expect(circles[0]).toHaveAttribute('fill', 'none')
    expect(circles[1]).toHaveAttribute('fill', 'currentColor')
  })

  it('defaults to an empty glyph with the default sizing', () => {
    const { container } = render(<Glyph />)
    const svg = container.querySelector('svg')!

    expect(svg).toHaveClass('h-5', 'w-5')
    expect(container.querySelectorAll('path')).toHaveLength(0)
    expect(container.querySelectorAll('circle')).toHaveLength(0)
    expect(container.querySelectorAll('rect')).toHaveLength(0)
  })
})
