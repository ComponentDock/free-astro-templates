import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import {
  calendarPaths,
  calendarRects,
  checkPaths,
  circleCheckPaths,
  mailPaths,
  mailRects,
  mapPinCircles,
  mapPinPaths,
  menuPaths,
  phonePaths,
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
      <Glyph
        paths={xPaths}
        rects={[{ width: '18', height: '18', x: '3', y: '3', rx: '2' }]}
        className="h-3.5 w-3.5"
      />,
    )

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-3.5 w-3.5')
    expect(svg).not.toHaveClass('h-5 w-5')
    expect(svg.querySelectorAll('rect')).toHaveLength(1)
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('width', '18')
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('rx', '2')
    expect(svg.querySelectorAll('path')).toHaveLength(xPaths.length)
  })

  it('renders the app geometries and passes extra props through', () => {
    const { container } = render(<Glyph paths={checkPaths} data-testid="glyph" />)

    const svg = screen.getByTestId('glyph')
    expect(svg).toBe(container.querySelector('svg'))
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg.querySelectorAll('path')).toHaveLength(checkPaths.length)

    // Real circles ship across the footer Scissors roundel and MapPin row;
    // the Mail envelope and the CalendarCheck body are real rects (the
    // calendar rect is live in the BookingForm island's submit button).
    const { container: scissors } = render(
      <Glyph paths={scissorsPaths} circles={scissorsCircles} />,
    )
    expect(scissors.querySelectorAll('circle')).toHaveLength(scissorsCircles.length)
    expect(scissors.querySelectorAll('path')).toHaveLength(scissorsPaths.length)

    const { container: mapPin } = render(<Glyph paths={mapPinPaths} circles={mapPinCircles} />)
    expect(mapPin.querySelectorAll('circle')).toHaveLength(mapPinCircles.length)
    expect(mapPin.querySelectorAll('path')).toHaveLength(mapPinPaths.length)

    const { container: mail } = render(<Glyph paths={mailPaths} rects={mailRects} />)
    expect(mail.querySelectorAll('rect')).toHaveLength(mailRects.length)
    expect(mail.querySelectorAll('path')).toHaveLength(mailPaths.length)

    const { container: calendar } = render(<Glyph paths={calendarPaths} rects={calendarRects} />)
    expect(calendar.querySelectorAll('rect')).toHaveLength(calendarRects.length)
    expect(calendar.querySelectorAll('path')).toHaveLength(calendarPaths.length)

    // The island-only and static-only path glyphs.
    const { container: phone } = render(<Glyph paths={phonePaths} />)
    expect(phone.querySelectorAll('path')).toHaveLength(phonePaths.length)
    expect(phone.querySelectorAll('circle')).toHaveLength(0)

    const { container: star } = render(<Glyph paths={starPaths} />)
    expect(star.querySelectorAll('path')).toHaveLength(starPaths.length)

    const { container: circleCheck } = render(<Glyph paths={circleCheckPaths} />)
    expect(circleCheck.querySelectorAll('path')).toHaveLength(circleCheckPaths.length)
  })
})
