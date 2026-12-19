import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Glyph } from './Glyph'

describe('Glyph', () => {
  it('renders the full geometry (paths and circles)', () => {
    const { container } = render(
      <Glyph
        paths={['M10 9h4', 'M12 7v5']}
        circles={[
          { cx: '12', cy: '12', r: '4' },
          { cx: '13.5', cy: '6.5', r: '.5', fill: 'currentColor' },
        ]}
        className="h-5 w-5"
      />,
    )

    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveClass('h-5 w-5')
    expect(svg.querySelectorAll('path')).toHaveLength(2)
    expect(svg.querySelectorAll('circle')).toHaveLength(2)
    // The plain circle falls back to none; the filled dot keeps its fill.
    expect(svg.querySelectorAll('circle')[0]).toHaveAttribute('fill', 'none')
    expect(svg.querySelectorAll('circle')[1]).toHaveAttribute('fill', 'currentColor')
  })

  it('renders empty defaults with the default className', () => {
    const { container } = render(<Glyph />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-5 w-5')
    expect(svg.querySelectorAll('path')).toHaveLength(0)
    expect(svg.querySelectorAll('circle')).toHaveLength(0)
  })
})
