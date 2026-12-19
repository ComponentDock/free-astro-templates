import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Glyph } from './Glyph'

describe('Glyph', () => {
  it('renders the full geometry (paths, circles and rects)', () => {
    const { container } = render(
      <Glyph
        paths={['M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16']}
        circles={[
          { cx: '12', cy: '10', r: '3' },
          { cx: '13.5', cy: '6.5', r: '.5', fill: 'currentColor' },
        ]}
        rects={[{ x: '2', y: '6', width: '20', height: '14', rx: '2' }]}
        className="h-4 w-4"
      />,
    )

    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveClass('h-4 w-4')
    expect(svg.querySelectorAll('path')).toHaveLength(1)
    expect(svg.querySelectorAll('circle')).toHaveLength(2)
    expect(svg.querySelectorAll('rect')).toHaveLength(1)
    expect(svg.querySelector('rect')).toHaveAttribute('rx', '2')
    // Filled dot keeps its fill; the plain circle falls back to none.
    expect(svg.querySelectorAll('circle')[0]).toHaveAttribute('fill', 'none')
    expect(svg.querySelectorAll('circle')[1]).toHaveAttribute('fill', 'currentColor')
  })

  it('renders empty defaults with the default className', () => {
    const { container } = render(<Glyph />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-5 w-5')
    expect(svg.querySelectorAll('path')).toHaveLength(0)
    expect(svg.querySelectorAll('circle')).toHaveLength(0)
    expect(svg.querySelectorAll('rect')).toHaveLength(0)
  })
})
