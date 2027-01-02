import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SocialIcon from './SocialIcon'
import { socialLinks, socialPaths } from '../data'

describe('SocialIcon', () => {
  it('renders the simple-icons path for every rail social', () => {
    for (const social of socialLinks) {
      const { container, unmount } = render(<SocialIcon name={social.name} />)
      const svg = container.querySelector('svg')
      expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
      expect(svg).toHaveAttribute('aria-hidden', 'true')
      expect(container.querySelector('path')).toHaveAttribute('d', socialPaths[social.name])
      unmount()
    }
  })

  it('accepts a custom size class', () => {
    const { container } = render(<SocialIcon name="rss" className="h-6 w-6" />)

    expect(container.querySelector('svg')?.getAttribute('class')).toBe('h-6 w-6')
  })
})
