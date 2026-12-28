import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { BrandIcon } from './BrandIcon'
import { socials } from '../data'

describe('BrandIcon', () => {
  it('renders an svg for each supported brand', () => {
    render(
      <div>
        {socials.map((name) => (
          <BrandIcon key={name} name={name} />
        ))}
      </div>,
    )
    const icons = document.querySelectorAll('svg')
    expect(icons).toHaveLength(socials.length)
    for (const icon of icons) {
      expect(icon).toHaveAttribute('aria-hidden', 'true')
      expect(icon).toHaveAttribute('fill', 'currentColor')
    }
  })

  it('applies a custom className', () => {
    render(<BrandIcon name="facebook" className="h-8 w-8" />)
    expect(document.querySelector('svg')).toHaveClass('h-8', 'w-8')
  })

  it('falls back to the default size', () => {
    render(<BrandIcon name="twitter" />)
    expect(document.querySelector('svg')).toHaveClass('h-5', 'w-5')
  })
})
