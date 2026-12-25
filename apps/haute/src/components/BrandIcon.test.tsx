import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { BrandIcon } from './BrandIcon'

describe('BrandIcon', () => {
  it('renders the requested glyph with an explicit size', () => {
    const { container } = render(<BrandIcon name="pinterest" className="h-4 w-4" />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveClass('h-4', 'w-4')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg.querySelector('path')).toHaveAttribute('d', expect.stringContaining('M12.017 0'))
  })

  it('falls back to the default size', () => {
    const { container } = render(<BrandIcon name="behance" />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveClass('h-5', 'w-5')
    expect(svg.querySelector('path')).toHaveAttribute('d', expect.stringContaining('M14.442'))
  })
})
