import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import {
  chevronLeftPaths,
  chevronRightPaths,
  clockCircles,
  clockPaths,
  mapPinCircles,
  mapPinPaths,
  menuPaths,
  moonPaths,
  playPaths,
  scissorsCircles,
  scissorsPaths,
  sendPaths,
  sparklesCircles,
  sparklesPaths,
  sunCircles,
  sunPaths,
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

  it('renders circle-bearing glyphs with paths and honors an explicit className', () => {
    const { container } = render(
      <Glyph paths={sunPaths} circles={sunCircles} className="h-5 w-5 text-leaf-500" />,
    )

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-5 w-5', 'text-leaf-500')
    expect(svg.querySelectorAll('circle')).toHaveLength(sunCircles.length)
    expect(svg.querySelectorAll('path')).toHaveLength(sunPaths.length)
  })

  it('renders every geometry of the app set', () => {
    const geometries: {
      paths: readonly string[]
      circles?: readonly { cx: string; cy: string; r: string }[]
    }[] = [
      { paths: menuPaths },
      { paths: xPaths },
      { paths: moonPaths },
      { paths: sunPaths, circles: sunCircles },
      { paths: chevronLeftPaths },
      { paths: chevronRightPaths },
      { paths: scissorsPaths, circles: scissorsCircles },
      { paths: mapPinPaths, circles: mapPinCircles },
      { paths: clockPaths, circles: clockCircles },
      { paths: sparklesPaths, circles: sparklesCircles },
      { paths: playPaths },
      { paths: sendPaths },
    ]

    for (const geometry of geometries) {
      const { container, unmount } = render(
        <Glyph paths={geometry.paths} circles={geometry.circles} data-testid="glyph" />,
      )
      const svg = screen.getByTestId('glyph')
      expect(svg).toBe(container.querySelector('svg'))
      expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
      expect(svg.querySelectorAll('path')).toHaveLength(geometry.paths.length)
      expect(svg.querySelectorAll('circle')).toHaveLength(geometry.circles?.length ?? 0)
      unmount()
    }
  })
})
