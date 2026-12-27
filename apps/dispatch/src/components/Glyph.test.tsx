import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Glyph } from './Glyph'
import type { GlyphEntry } from './glyphs'
import {
  arrowRightPaths,
  cloudPaths,
  chevronLeftPaths,
  chevronRightPaths,
  menuPaths,
  moonPaths,
  playPaths,
  searchPaths,
  sunPaths,
  xPaths,
} from './glyphs'

describe('Glyph', () => {
  it('renders path-only geometry with the default size', () => {
    const { container } = render(<Glyph entries={moonPaths} />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveClass('h-5 w-5')
    expect(svg).toHaveAttribute('stroke-width', '2')
    expect(svg.querySelectorAll('path')).toHaveLength(1)
    expect(svg.querySelector('circle')).not.toBeInTheDocument()
  })

  it('renders circle geometry with a custom className', () => {
    const { container } = render(
      <Glyph entries={searchPaths} className="h-4 w-4" strokeWidth={1} />,
    )
    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-4 w-4')
    expect(svg).toHaveAttribute('stroke-width', '1')
    expect(svg.querySelectorAll('path')).toHaveLength(1)
    expect(svg.querySelector('circle')).toHaveAttribute('r', '8')
  })

  it('renders every glyph entry the islands use', () => {
    const cases: [readonly GlyphEntry[], number][] = [
      [cloudPaths, 1],
      [menuPaths, 3],
      [moonPaths, 1],
      [sunPaths, 9],
      [xPaths, 2],
      [arrowRightPaths, 2],
      [chevronLeftPaths, 1],
      [chevronRightPaths, 1],
      [playPaths, 1],
    ]
    for (const [entries, expected] of cases) {
      const { container, unmount } = render(<Glyph entries={entries} />)
      expect(container.querySelectorAll('svg > *')).toHaveLength(expected)
      unmount()
    }
  })
})
