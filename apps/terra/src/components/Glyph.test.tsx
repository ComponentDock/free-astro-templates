import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Glyph } from './Glyph'

describe('Glyph', () => {
  it('renders each path as an inline lucide-style SVG', () => {
    const { container } = render(<Glyph paths={['M4 5h16', 'M4 12h16']} className="h-6 w-6" />)
    const svg = container.querySelector('svg')!

    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('fill', 'none')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('stroke-width', '2')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveClass('h-6', 'w-6')
    expect(container.querySelectorAll('path')).toHaveLength(2)
    expect(container.querySelector('path')).toHaveAttribute('d', 'M4 5h16')
  })

  it('renders rect bodies — disclosed literal geometry', () => {
    // This design's rect-carrying glyph (the Mail envelope) lives in the
    // static footer via Icon.astro; no island glyph has a rect body, so
    // this branch is covered here with a literal geometry (disclosed, per
    // repo convention).
    const { container } = render(
      <Glyph
        paths={['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']}
        rects={[{ x: '2', y: '4', width: '20', height: '16', rx: '2' }]}
      />,
    )
    const rect = container.querySelector('rect')!

    expect(container.querySelectorAll('rect')).toHaveLength(1)
    expect(rect).toHaveAttribute('x', '2')
    expect(rect).toHaveAttribute('y', '4')
    expect(rect).toHaveAttribute('width', '20')
    expect(rect).toHaveAttribute('height', '16')
    expect(rect).toHaveAttribute('rx', '2')
    expect(container.querySelectorAll('path')).toHaveLength(1)
  })

  it('renders circle bodies with their fill — disclosed literal geometry', () => {
    // This design's circle-carrying glyphs (the Sparkles dot, Flower2
    // center, Eye pupil, Smile face, MapPin dot) live in the static bands
    // via Icon.astro; no island glyph has a circle body, so this branch is
    // covered here with a literal geometry (disclosed, per repo
    // convention).
    const { container } = render(
      <Glyph
        circles={[
          { cx: '12', cy: '12', r: '3' },
          { cx: '4', cy: '20', r: '2', fill: 'currentColor' },
        ]}
      />,
    )
    const circles = container.querySelectorAll('circle')

    expect(circles).toHaveLength(2)
    expect(circles[0]).toHaveAttribute('cx', '12')
    expect(circles[0]).toHaveAttribute('fill', 'none')
    expect(circles[1]).toHaveAttribute('fill', 'currentColor')
  })

  it('defaults to an empty glyph with the default sizing', () => {
    const { container } = render(<Glyph />)
    const svg = container.querySelector('svg')!

    expect(svg).toHaveClass('h-5', 'w-5')
    expect(container.querySelectorAll('path')).toHaveLength(0)
    expect(container.querySelectorAll('circle')).toHaveLength(0)
    expect(container.querySelectorAll('rect')).toHaveLength(0)
  })
})
