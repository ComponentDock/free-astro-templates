import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Navbar } from './Navbar'

describe('Navbar', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark')
    window.localStorage.clear()
  })

  afterEach(() => {
    document.documentElement.classList.remove('dark')
  })

  it('shows the site name, the eight section links, CTA and dark-mode toggle', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Zenith home' })).toBeInTheDocument()
    expect(screen.getByText('Zenith')).toBeInTheDocument()

    for (const label of [
      'Features',
      'Pricing',
      'Testimonials',
      'Resources',
      'Documentation',
      'Blog',
      'Help Center',
      'Contact',
    ]) {
      // Desktop + mobile drawer copies
      expect(screen.getAllByRole('link', { name: label }).length).toBeGreaterThan(0)
    }

    expect(screen.getAllByRole('link', { name: 'Get Started' }).length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Toggle mobile menu' })).toBeInTheDocument()
  })

  it('toggles the .dark class on the document root and persists the preference', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem('zenith-dark')).toBe('1')

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('zenith-dark')).toBe('0')

    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('restores a persisted dark preference on first render', () => {
    window.localStorage.setItem('zenith-dark', '1')
    render(<Navbar />)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('expands the mobile menu and reflects aria-expanded', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const menuButton = screen.getByRole('button', { name: 'Toggle mobile menu' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(menuButton).toHaveAttribute('aria-controls', 'mobile-menu')

    // Clicking a drawer link closes the menu (the drawer copy comes last).
    const pricingLinks = screen.getAllByRole('link', { name: 'Pricing' })
    expect(pricingLinks.length).toBeGreaterThan(0)
    await user.click(pricingLinks[pricingLinks.length - 1]!)
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    // The drawer "Get Started" CTA also closes the menu.
    await user.click(menuButton)
    const ctaLinks = screen.getAllByRole('link', { name: 'Get Started' })
    await user.click(ctaLinks[ctaLinks.length - 1]!)
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('toggles the menu open again with the same control', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const menuButton = screen.getByRole('button', { name: 'Toggle mobile menu' })
    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')

    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })
})
