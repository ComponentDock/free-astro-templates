import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import {
  calendarCheckPaths,
  calendarCheckRects,
  chevronRightPaths,
  mapPinCircles,
  mapPinPaths,
} from './glyphs'

describe('Glyph', () => {
  it('renders a paths-only glyph with the default size', () => {
    const { container } = render(<Glyph paths={chevronRightPaths} />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-5 w-5')
    expect(svg).toHaveAttribute('fill', 'none')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg.querySelectorAll('path')).toHaveLength(chevronRightPaths.length)
    expect(svg.querySelectorAll('circle')).toHaveLength(0)
    expect(svg.querySelectorAll('rect')).toHaveLength(0)
  })

  it('renders circle bodies with the default fill and with an explicit fill', () => {
    const { container, rerender } = render(<Glyph paths={mapPinPaths} circles={mapPinCircles} />)

    let circles = container.querySelectorAll('circle')
    expect(circles).toHaveLength(mapPinCircles.length)
    expect(circles[0]).toHaveAttribute('fill', 'none')

    // A geometry may carry its own fill (as lucide writes filled circles).
    rerender(
      <Glyph
        paths={mapPinPaths}
        circles={[{ cx: '12', cy: '10', r: '3', fill: 'currentColor' }]}
      />,
    )
    circles = container.querySelectorAll('circle')
    expect(circles).toHaveLength(1)
    expect(circles[0]).toHaveAttribute('fill', 'currentColor')
    expect(container.querySelectorAll('path')).toHaveLength(mapPinPaths.length)
  })

  it('renders rect bodies and honors an explicit className', () => {
    const { container } = render(
      <Glyph paths={calendarCheckPaths} rects={calendarCheckRects} className="h-4 w-4" />,
    )

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-4 w-4')
    expect(svg).not.toHaveClass('h-5 w-5')
    expect(svg.querySelectorAll('rect')).toHaveLength(calendarCheckRects.length)
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('width', '18')
  })

  it('passes extra SVG props through to the root element', () => {
    const { container } = render(<Glyph paths={chevronRightPaths} data-testid="glyph" />)

    expect(screen.getByTestId('glyph')).toBe(container.querySelector('svg'))
    expect(screen.getByTestId('glyph')).toHaveAttribute('viewBox', '0 0 24 24')
  })
})
