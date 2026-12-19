import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Glyph } from './Glyph'

describe('Glyph', () => {
  it('renders paths, circles and rects as an inline svg', () => {
    const { container } = render(
      <Glyph
        paths={['M4 5h16']}
        circles={[{ cx: '12', cy: '12', r: '4' }]}
        rects={[{ x: '2', y: '6', width: '20', height: '12', rx: '2' }]}
        className="h-6 w-6"
      />,
    )

    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveClass('h-6 w-6')
    expect(container.querySelectorAll('path')).toHaveLength(1)
    expect(container.querySelector('path')).toHaveAttribute('d', 'M4 5h16')
    expect(container.querySelector('circle')).toHaveAttribute('r', '4')
    expect(container.querySelector('circle')).toHaveAttribute('fill', 'none')
    expect(container.querySelector('rect')).toHaveAttribute('rx', '2')
  })

  it('uses the default size and honours a circle fill override', () => {
    const { container } = render(
      <>
        <Glyph paths={['M20 6 9 17l-5-5']} />
        <Glyph circles={[{ cx: '1', cy: '1', r: '2', fill: 'currentColor' }]} />
      </>,
    )

    const svgs = container.querySelectorAll('svg')
    expect(svgs[0]).toHaveClass('h-5 w-5')
    expect(svgs[0]!.querySelectorAll('circle')).toHaveLength(0)
    expect(svgs[1]!.querySelector('circle')).toHaveAttribute('fill', 'currentColor')
  })
})
