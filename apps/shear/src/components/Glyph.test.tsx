import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import {
  mailPaths,
  mailRects,
  mapPinCircles,
  menuPaths,
  scissorsCircles,
  scissorsPaths,
  sprayCanPaths,
  sprayCanRects,
} from './glyphs'

describe('Glyph', () => {
  it('renders a paths-only glyph with the default size', () => {
    const { container } = render(<Glyph paths={menuPaths} />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-5 w-5')
    expect(svg).toHaveAttribute('fill', 'none')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg.querySelectorAll('path')).toHaveLength(menuPaths.length)
    expect(svg.querySelectorAll('circle')).toHaveLength(0)
    expect(svg.querySelectorAll('rect')).toHaveLength(0)
  })

  it('renders circle bodies with the default fill and with an explicit fill', () => {
    const { container, rerender } = render(<Glyph circles={scissorsCircles} />)

    let circles = container.querySelectorAll('circle')
    expect(circles).toHaveLength(scissorsCircles.length)
    expect(circles[0]).toHaveAttribute('fill', 'none')

    // A geometry may carry its own fill (as lucide writes filled circles —
    // no glyph in this app's set ships one, so this exercises the branch).
    rerender(<Glyph circles={[{ cx: '9', cy: '7', r: '4', fill: 'currentColor' }]} />)
    circles = container.querySelectorAll('circle')
    expect(circles).toHaveLength(1)
    expect(circles[0]).toHaveAttribute('fill', 'currentColor')
    expect(container.querySelectorAll('path')).toHaveLength(0)
  })

  it('renders rect bodies and honors an explicit className', () => {
    const { container } = render(<Glyph paths={mailPaths} rects={mailRects} className="h-4 w-4" />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-4 w-4')
    expect(svg).not.toHaveClass('h-5 w-5')
    expect(svg.querySelectorAll('rect')).toHaveLength(mailRects.length)
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('width', '20')
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('rx', '2')
    expect(svg.querySelectorAll('path')).toHaveLength(mailPaths.length)
  })

  it('renders a mixed paths + circles + rects glyph and passes extra props through', () => {
    const { container } = render(
      <Glyph
        paths={sprayCanPaths}
        circles={mapPinCircles}
        rects={sprayCanRects}
        data-testid="glyph"
      />,
    )

    const svg = screen.getByTestId('glyph')
    expect(svg).toBe(container.querySelector('svg'))
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg.querySelectorAll('path')).toHaveLength(sprayCanPaths.length)
    expect(svg.querySelectorAll('circle')).toHaveLength(mapPinCircles.length)
    expect(svg.querySelectorAll('rect')).toHaveLength(sprayCanRects.length)
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('width', '4')
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('height', '4')
    // The scissors geometry (the footer brand tile's glyph) keeps its two
    // handles as circles.
    const { container: scissors } = render(
      <Glyph paths={scissorsPaths} circles={scissorsCircles} />,
    )
    expect(scissors.querySelectorAll('circle')).toHaveLength(scissorsCircles.length)
    expect(scissors.querySelectorAll('path')).toHaveLength(scissorsPaths.length)
  })
})
