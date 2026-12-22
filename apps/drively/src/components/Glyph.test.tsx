import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { chevronRightPaths, usersCircles, usersPaths } from './glyphs'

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
    const { container, rerender } = render(<Glyph paths={usersPaths} circles={usersCircles} />)

    let circles = container.querySelectorAll('circle')
    expect(circles).toHaveLength(usersCircles.length)
    expect(circles[0]).toHaveAttribute('fill', 'none')

    // A geometry may carry its own fill (as lucide writes filled circles —
    // this app's KeyRound dot ships fill="currentColor").
    rerender(
      <Glyph paths={usersPaths} circles={[{ cx: '9', cy: '7', r: '4', fill: 'currentColor' }]} />,
    )
    circles = container.querySelectorAll('circle')
    expect(circles).toHaveLength(1)
    expect(circles[0]).toHaveAttribute('fill', 'currentColor')
    expect(container.querySelectorAll('path')).toHaveLength(usersPaths.length)
  })

  it('renders rect bodies and honors an explicit className', () => {
    // No glyph in this app's set carries a rect, so the rects branch is
    // exercised with a literal geometry of the same shape lucide writes.
    const { container } = render(
      <Glyph
        paths={chevronRightPaths}
        rects={[{ x: '3', y: '3', width: '18', height: '18', rx: '2' }]}
        className="h-4 w-4"
      />,
    )

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-4 w-4')
    expect(svg).not.toHaveClass('h-5 w-5')
    expect(svg.querySelectorAll('rect')).toHaveLength(1)
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('width', '18')
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('rx', '2')
  })

  it('passes extra SVG props through to the root element', () => {
    const { container } = render(<Glyph paths={chevronRightPaths} data-testid="glyph" />)

    expect(screen.getByTestId('glyph')).toBe(container.querySelector('svg'))
    expect(screen.getByTestId('glyph')).toHaveAttribute('viewBox', '0 0 24 24')
  })
})
