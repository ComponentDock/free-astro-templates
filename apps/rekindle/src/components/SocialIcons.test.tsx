import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SocialIcons } from './SocialIcons'

describe('SocialIcons', () => {
  it('renders only the requested brand links (source order)', () => {
    render(<SocialIcons names={['Pinterest', 'Facebook']} />)
    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(2)
    // the filter preserves socialLinks order, exactly like the reference
    expect(links[0]).toHaveAttribute('aria-label', 'Share on Facebook')
    expect(links[1]).toHaveAttribute('aria-label', 'Share on Pinterest')
  })

  it('drops names that carry no brand path', () => {
    render(<SocialIcons names={['Facebook', 'Nope']} className="extra" />)
    expect(screen.getAllByRole('link')).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Share on Facebook' }).parentElement).toHaveClass(
      'extra',
    )
  })

  it('renders an inline current-color path per link', () => {
    render(<SocialIcons names={['Dribbble']} />)
    const svg = screen.getByRole('link', { name: 'Share on Dribbble' }).querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('fill', 'currentColor')
    expect(svg.querySelector('path')!.getAttribute('d')!.length).toBeGreaterThan(50)
  })
})
