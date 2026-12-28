import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { BrandIcon } from './BrandIcon'
import { shareNames } from '../data'

describe('BrandIcon', () => {
  it('renders an inline svg with the brand path and aria-hidden', () => {
    render(
      <div>
        {shareNames.map((name) => (
          <BrandIcon key={name} name={name} />
        ))}
      </div>,
    )
    const icons = document.querySelectorAll('svg')
    expect(icons).toHaveLength(shareNames.length)
    for (const icon of icons) {
      expect(icon).toHaveAttribute('aria-hidden', 'true')
      expect(icon.querySelector('path')).toHaveAttribute('d')
    }
  })

  it('applies a custom className', () => {
    render(<BrandIcon name="facebook" className="h-4 w-4" />)
    expect(document.querySelector('svg')).toHaveClass('h-4', 'w-4')
  })
})
