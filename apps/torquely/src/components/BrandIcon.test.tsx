import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BrandIcon from './BrandIcon'

describe('BrandIcon', () => {
  it('renders a fill-based brand mark with the default size', () => {
    const { container } = render(<BrandIcon name="facebook" />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-5 w-5')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('fill', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg.querySelectorAll('path')).toHaveLength(1)
    expect(svg.querySelector('path')).toHaveAttribute('d', expect.stringContaining('M24 12.073'))
  })

  it('renders the requested mark with an explicit className', () => {
    const { container } = render(<BrandIcon name="dribbble" className="h-4 w-4" />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-4 w-4')
    expect(svg).not.toHaveClass('h-5 w-5')
    expect(svg.querySelector('path')).toHaveAttribute('d', expect.stringContaining('M12 24C5.385'))
  })
})
