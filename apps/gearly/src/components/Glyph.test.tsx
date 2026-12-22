import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { clock3Circles, clipboardListPaths, clipboardListRects, menuPaths } from './glyphs'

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
    const { container, rerender } = render(<Glyph circles={clock3Circles} />)

    let circles = container.querySelectorAll('circle')
    expect(circles).toHaveLength(clock3Circles.length)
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
      <Glyph paths={clipboardListPaths} rects={clipboardListRects} className="h-4 w-4" />,
    )

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-4 w-4')
    expect(svg).not.toHaveClass('h-5 w-5')
    expect(svg.querySelectorAll('rect')).toHaveLength(clipboardListRects.length)
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('width', '8')
    expect(svg.querySelectorAll('rect')[0]).toHaveAttribute('rx', '1')
    expect(svg.querySelectorAll('path')).toHaveLength(clipboardListPaths.length)
  })

  it('passes extra SVG props through to the root element', () => {
    const { container } = render(<Glyph paths={menuPaths} data-testid="glyph" />)

    expect(screen.getByTestId('glyph')).toBe(container.querySelector('svg'))
    expect(screen.getByTestId('glyph')).toHaveAttribute('viewBox', '0 0 24 24')
  })
})
