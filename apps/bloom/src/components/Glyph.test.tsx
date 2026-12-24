import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Glyph } from './Glyph'
import {
  calendarCheckPaths,
  calendarCheckRects,
  checkCircleCircles,
  checkCirclePaths,
} from './glyphs'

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

  it('renders circle bodies — the island CheckCircle2 ring geometry', () => {
    // The Appointment success state's CheckCircle2 carries a circle body, so
    // this branch ships in real island markup.
    const { container } = render(<Glyph paths={checkCirclePaths} circles={checkCircleCircles} />)
    const circle = container.querySelector('circle')!

    expect(container.querySelectorAll('circle')).toHaveLength(1)
    expect(circle).toHaveAttribute('cx', '12')
    expect(circle).toHaveAttribute('cy', '12')
    expect(circle).toHaveAttribute('r', '10')
    expect(circle).toHaveAttribute('fill', 'none')
    expect(container.querySelectorAll('path')).toHaveLength(checkCirclePaths.length)
  })

  it('renders circle fill overrides', () => {
    // Disclosed literal geometry for the `fill` prop branch (the island's
    // real circles are all stroke-only; the filled dot styling lives in the
    // static bands' markup).
    const { container } = render(
      <Glyph circles={[{ cx: '13.5', cy: '6.5', r: '.5', fill: 'currentColor' }]} />,
    )
    const circle = container.querySelector('circle')!

    expect(circle).toHaveAttribute('cx', '13.5')
    expect(circle).toHaveAttribute('fill', 'currentColor')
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
