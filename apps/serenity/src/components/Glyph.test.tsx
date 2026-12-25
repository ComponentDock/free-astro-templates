import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { menuPaths, moonPaths, sunCircles, sunPaths, xPaths } from './glyphs'

/**
 * The island renders Moon / Sun (the dark toggle) and Menu / X (the
 * drawer), but Glyph is the repo's shared island-glyph shape — this unit
 * suite renders each branch (the defaults, the given paths, the given
 * circles with and without a fill, the given class) so the component stays
 * at 100% branches under the app-level coverage pre-check (see
 * PIPELINE.md).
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

  it('renders the moon geometry with the given class', () => {
    const { container } = render(<Glyph paths={moonPaths} className="h-4 w-4" />)

    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('h-4 w-4')
    const paths = [...(svg?.querySelectorAll('path') ?? [])].map((path) => path.getAttribute('d'))
    expect(paths).toEqual([...moonPaths])
    expect(svg?.querySelectorAll('circle')).toHaveLength(0)
  })

  it('renders the sun geometry (paths + circle body, no fill)', () => {
    const { container } = render(<Glyph paths={sunPaths} circles={sunCircles} />)

    const svg = container.querySelector('svg')
    const paths = [...(svg?.querySelectorAll('path') ?? [])].map((path) => path.getAttribute('d'))
    expect(paths).toEqual([...sunPaths])
    const circle = svg?.querySelector('circle')
    expect(circle).toHaveAttribute('cx', '12')
    expect(circle).toHaveAttribute('cy', '12')
    expect(circle).toHaveAttribute('r', '4')
    expect(circle).toHaveAttribute('fill', 'none')
  })

  it('renders circle geometry with an explicit fill', () => {
    const { container } = render(
      <Glyph circles={[{ cx: '7.5', cy: '7.5', r: '.5', fill: 'currentColor' }]} />,
    )

    const circle = container.querySelector('svg')?.querySelector('circle')
    expect(circle).toHaveAttribute('fill', 'currentColor')
  })

  it('renders the drawer glyphs (Menu and X)', () => {
    const menu = render(<Glyph paths={menuPaths} />)
    const menuPathsRendered = [...(menu.container.querySelectorAll('path') ?? [])].map((path) =>
      path.getAttribute('d'),
    )
    expect(menuPathsRendered).toEqual([...menuPaths])
    menu.unmount()

    const x = render(<Glyph paths={xPaths} />)
    const xPathsRendered = [...(x.container.querySelectorAll('path') ?? [])].map((path) =>
      path.getAttribute('d'),
    )
    expect(xPathsRendered).toEqual([...xPaths])
  })
})
