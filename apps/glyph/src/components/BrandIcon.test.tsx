import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrandIcon } from './BrandIcon'

describe('BrandIcon', () => {
  it('renders a labelled link wrapping an inline svg', () => {
    render(<BrandIcon name="facebook" label="Facebook" />)

    const link = screen.getByRole('link', { name: 'Facebook' })
    expect(link.className).toContain('text-ink')
    const svg = link.querySelector('svg')
    expect(svg).not.toBeNull()
    expect(svg!.getAttribute('viewBox')).toBe('0 0 24 24')
    expect(svg!.getAttribute('fill')).toBe('currentColor')
    expect(svg!.getAttribute('aria-hidden')).toBe('true')
    expect(svg!.querySelector('path')).not.toBeNull()
  })

  it('renders the muted footer tone when asked', () => {
    render(<BrandIcon name="github" label="GitHub" color="muted" />)

    const link = screen.getByRole('link', { name: 'GitHub' })
    expect(link.className).toContain('text-[#777777]')
    expect(link.className).toContain('hover:text-accent')
  })

  it('maps every social name to its own path', () => {
    const { container } = render(
      <>
        <BrandIcon name="facebook" label="Facebook" />
        <BrandIcon name="twitter" label="Twitter" />
        <BrandIcon name="behance" label="Behance" />
        <BrandIcon name="dribbble" label="Dribbble" />
        <BrandIcon name="github" label="GitHub" />
      </>,
    )

    const paths = [...container.querySelectorAll('path')].map(
      (path) => path.getAttribute('d') ?? '',
    )
    expect(paths).toHaveLength(5)
    expect(new Set(paths).size).toBe(5)
    for (const d of paths) expect(d.length).toBeGreaterThan(0)
  })
})
