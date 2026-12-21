import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Glyph } from './Glyph'

describe('Glyph', () => {
  it('renders the given paths as an aria-hidden svg', () => {
    const { container } = render(<Glyph paths={['M4 5h16', 'M4 12h16']} />)

    const svg = container.querySelector('svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('class', 'h-5 w-5')
    expect(svg?.querySelectorAll('path')).toHaveLength(2)
    expect(svg?.querySelector('path')).toHaveAttribute('d', 'M4 5h16')
    expect(svg?.querySelector('circle')).toBeNull()
    expect(svg?.querySelector('rect')).toBeNull()
  })

  it('defaults to no geometry and a custom class', () => {
    const { container } = render(<Glyph className="h-4 w-4" />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('class', 'h-4 w-4')
    expect(svg?.querySelectorAll('path')).toHaveLength(0)
    expect(svg?.querySelectorAll('circle')).toHaveLength(0)
    expect(svg?.querySelectorAll('rect')).toHaveLength(0)
  })

  it('renders circles with the default none fill and an explicit fill', () => {
    const { container } = render(
      <Glyph
        paths={['M12 2v2']}
        circles={[
          { cx: '12', cy: '12', r: '4' },
          { cx: '18.5', cy: '16.5', r: '2.5', fill: 'currentColor' },
        ]}
        className="h-4 w-4"
      />,
    )

    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('class', 'h-4 w-4')
    const [first, second] = svg?.querySelectorAll('circle') ?? []
    expect(first).toHaveAttribute('cx', '12')
    expect(first).toHaveAttribute('cy', '12')
    expect(first).toHaveAttribute('r', '4')
    expect(first).toHaveAttribute('fill', 'none')
    expect(second).toHaveAttribute('fill', 'currentColor')
  })

  it('renders rect bodies (the Calendar / Mail / Banknote icons carry one)', () => {
    const { container } = render(
      <Glyph
        paths={['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']}
        rects={[{ x: '2', y: '4', width: '20', height: '16', rx: '2' }]}
      />,
    )

    const svg = container.querySelector('svg')
    expect(svg?.querySelectorAll('path')).toHaveLength(1)
    expect(svg?.querySelectorAll('rect')).toHaveLength(1)
    const [rect] = svg?.querySelectorAll('rect') ?? []
    expect(rect).toHaveAttribute('x', '2')
    expect(rect).toHaveAttribute('y', '4')
    expect(rect).toHaveAttribute('width', '20')
    expect(rect).toHaveAttribute('height', '16')
    expect(rect).toHaveAttribute('rx', '2')
    expect(rect).not.toHaveAttribute('ry')
  })
})
