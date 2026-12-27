import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { checkCircle2Paths, menuPaths, xPaths } from './glyphs'

describe('Glyph', () => {
  it('renders the hamburger geometry as an aria-hidden stroke svg', () => {
    const { container } = render(<Glyph entries={menuPaths} />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('path')).toHaveLength(3)
    expect(container.querySelectorAll('path')[0]).toHaveAttribute('d', 'M4 5h16')
  })

  it('renders the close-mark geometry', () => {
    const { container } = render(<Glyph entries={xPaths} />)

    expect(container.querySelectorAll('path')).toHaveLength(2)
    expect(container.querySelectorAll('path')[1]).toHaveAttribute('d', 'm6 6 12 12')
  })

  it('renders circle shapes with their attributes (the check ring)', () => {
    const { container } = render(<Glyph entries={checkCircle2Paths} />)

    expect(container.querySelectorAll('path')).toHaveLength(1)
    const circle = container.querySelector('circle')!
    expect(circle).toHaveAttribute('cx', '12')
    expect(circle).toHaveAttribute('cy', '12')
    expect(circle).toHaveAttribute('r', '10')
  })

  it('renders rect shapes with their attributes', () => {
    const { container } = render(
      <Glyph entries={[{ tag: 'rect', attrs: { x: '2', y: '4', width: '20', rx: '2' } }]} />,
    )

    expect(container.querySelectorAll('path')).toHaveLength(0)
    const rect = container.querySelector('rect')!
    expect(rect).toHaveAttribute('x', '2')
    expect(rect).toHaveAttribute('width', '20')
    expect(rect).toHaveAttribute('rx', '2')
  })

  it('honours an explicit className, strokeWidth and the default size', () => {
    const explicit = render(<Glyph entries={menuPaths} className="h-6 w-6" strokeWidth={1.5} />)
    const explicitSvg = explicit.container.querySelector('svg')!
    expect(explicitSvg).toHaveClass('h-6 w-6')
    expect(explicitSvg).toHaveAttribute('stroke-width', '1.5')
    explicit.unmount()

    const fallback = render(<Glyph entries={menuPaths} />)
    const fallbackSvg = fallback.container.querySelector('svg')!
    expect(fallbackSvg).toHaveClass('h-5 w-5')
    expect(fallbackSvg).toHaveAttribute('stroke-width', '2')
  })
})
