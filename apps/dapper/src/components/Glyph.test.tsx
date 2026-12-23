import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import {
  calendarDaysPaths,
  calendarDaysRects,
  heartPaths,
  menuPaths,
  messageCirclePaths,
  scissorsCircles,
  scissorsPaths,
  starPaths,
  xPaths,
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
    const { container } = render(
      <Glyph paths={calendarDaysPaths} rects={calendarDaysRects} className="h-3.5 w-3.5" />,
    )

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-3.5 w-3.5')
    expect(svg).not.toHaveClass('h-5 w-5')
    expect(svg.querySelectorAll('rect')).toHaveLength(calendarDaysRects.length)
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('width', '18')
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('rx', '2')
    expect(svg.querySelectorAll('path')).toHaveLength(calendarDaysPaths.length)
  })

  it('renders the app geometries and passes extra props through', () => {
    const { container } = render(<Glyph paths={starPaths} data-testid="glyph" />)

    const svg = screen.getByTestId('glyph')
    expect(svg).toBe(container.querySelector('svg'))
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg.querySelectorAll('path')).toHaveLength(starPaths.length)

    // The footer brand tile keeps the Scissors handles as circles, and the
    // blog meta glyphs ship their own path sets.
    const { container: scissors } = render(
      <Glyph paths={scissorsPaths} circles={scissorsCircles} />,
    )
    expect(scissors.querySelectorAll('circle')).toHaveLength(scissorsCircles.length)
    expect(scissors.querySelectorAll('path')).toHaveLength(scissorsPaths.length)

    const { container: heart } = render(<Glyph paths={heartPaths} />)
    expect(heart.querySelectorAll('path')).toHaveLength(heartPaths.length)

    const { container: message } = render(<Glyph paths={messageCirclePaths} />)
    expect(message.querySelectorAll('path')).toHaveLength(messageCirclePaths.length)

    const { container: x } = render(<Glyph paths={xPaths} />)
    expect(x.querySelectorAll('path')).toHaveLength(xPaths.length)
  })
})
