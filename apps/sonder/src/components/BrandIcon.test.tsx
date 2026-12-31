import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BrandIcon from './BrandIcon'
import { socialLabels, socialLinks } from '../data'

describe('BrandIcon', () => {
  it('renders an inline svg for every social name with an accessible link name', () => {
    for (const name of socialLinks) {
      const { unmount } = render(
        <a href="#top" aria-label={socialLabels[name]}>
          <BrandIcon name={name} />
        </a>,
      )
      const svg = screen.getByRole('link', { name: socialLabels[name] }).querySelector('svg')
      expect(svg).not.toBeNull()
      expect(svg!.getAttribute('viewBox')).toBe('0 0 24 24')
      expect(svg!.querySelector('path')!.getAttribute('d')).toBeTruthy()
      unmount()
    }
  })

  it('applies the given className (default h-5 w-5)', () => {
    const { container } = render(<BrandIcon name="facebook" />)
    expect(container.querySelector('svg')!.getAttribute('class')).toBe('h-5 w-5')
    const { container: sized } = render(<BrandIcon name="facebook" className="h-4 w-4" />)
    expect(sized.querySelector('svg')!.getAttribute('class')).toBe('h-4 w-4')
  })
})
