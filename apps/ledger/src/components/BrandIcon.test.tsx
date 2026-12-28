import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { BrandIcon } from './BrandIcon'
import { socialNames } from '../data'

describe('BrandIcon', () => {
  it('renders an inline svg with the brand path and aria-hidden', () => {
    render(
      <div>
        {socialNames.map((name) => (
          <BrandIcon key={name} name={name} />
        ))}
      </div>,
    )
    const icons = document.querySelectorAll('svg')
    expect(icons).toHaveLength(socialNames.length)
    for (const icon of icons) {
      expect(icon).toHaveAttribute('aria-hidden', 'true')
      expect(icon.querySelector('path')).toHaveAttribute('d')
    }
  })

  it('falls back to the default className and honours a custom one', () => {
    const { container } = render(<BrandIcon name="facebook" />)
    expect(container.querySelector('svg')).toHaveClass('h-5', 'w-5')
    render(<BrandIcon name="twitter" className="h-4 w-4" />)
    expect(document.querySelectorAll('svg')[1]!).toHaveClass('h-4', 'w-4')
  })
})
