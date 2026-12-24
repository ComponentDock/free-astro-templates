import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { menuPaths, searchCircles, searchPaths, userCircles, xPaths } from './glyphs'

/**
 * The islands render Menu / X (the Navbar drawer), Search / User (circle
 * bodies — live in island markup) and ShoppingBag, but Glyph is the repo's
 * shared island-glyph shape — this unit suite renders each branch (the
 * defaults, the given paths, the given circles, the given class) so the
 * component stays at 100% branches under the app-level coverage pre-check
 * (see PIPELINE.md).
 */
describe('Glyph', () => {
  it('renders with defaults (no geometry, default size)', () => {
    const { container } = render(<Glyph />)

    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveClass('h-5 w-5')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('stroke-width', '2')
    expect(svg?.querySelectorAll('path')).toHaveLength(0)
    expect(svg?.querySelectorAll('circle')).toHaveLength(0)
  })

  it('renders the given lucide paths with the given class', () => {
    const { container } = render(<Glyph paths={menuPaths} className="h-6 w-6" />)

    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('h-6 w-6')
    const paths = [...(svg?.querySelectorAll('path') ?? [])].map((path) => path.getAttribute('d'))
    expect(paths).toEqual([...menuPaths])
  })

  it('renders the X geometry used by the open drawer', () => {
    const { container } = render(<Glyph paths={xPaths} />)

    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('h-5 w-5')
    const paths = [...(svg?.querySelectorAll('path') ?? [])].map((path) => path.getAttribute('d'))
    expect(paths).toEqual([...xPaths])
  })

  it('renders the search geometry (path + circle body)', () => {
    const { container } = render(<Glyph paths={searchPaths} circles={searchCircles} />)

    const svg = container.querySelector('svg')
    const paths = [...(svg?.querySelectorAll('path') ?? [])].map((path) => path.getAttribute('d'))
    expect(paths).toEqual([...searchPaths])
    const circle = svg?.querySelector('circle')
    expect(circle).toHaveAttribute('cx', '11')
    expect(circle).toHaveAttribute('cy', '11')
    expect(circle).toHaveAttribute('r', '8')
  })

  it('renders the user geometry (path + circle body)', () => {
    const { container } = render(
      <Glyph paths={['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2']} circles={userCircles} />,
    )

    const svg = container.querySelector('svg')
    const circle = svg?.querySelector('circle')
    expect(circle).toHaveAttribute('cx', '12')
    expect(circle).toHaveAttribute('cy', '7')
    expect(circle).toHaveAttribute('r', '4')
  })
})
