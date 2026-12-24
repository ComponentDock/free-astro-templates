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

  it('defaults to an empty glyph with the default sizing', () => {
    const { container } = render(<Glyph />)
    const svg = container.querySelector('svg')!

    expect(svg).toHaveClass('h-5', 'w-5')
    expect(container.querySelectorAll('path')).toHaveLength(0)
  })
})
