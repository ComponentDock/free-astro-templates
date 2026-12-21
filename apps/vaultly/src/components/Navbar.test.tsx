import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { Navbar, DARK_KEY } from './Navbar'

describe('Navbar', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('shows the brand, section links, Log In, Get Started Free, dark toggle and menu button', () => {
    render(<Navbar />)
    expect(screen.getByRole('link', { name: /Finley home/ })).toBeInTheDocument()
    expect(screen.getByText('Finley')).toBeInTheDocument()
    for (const link of ['Features', 'How It Works', 'Pricing', 'About']) {
      expect(screen.getAllByRole('link', { name: link }).length).toBeGreaterThan(0)
    }
    expect(screen.getAllByRole('link', { name: 'Log In' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Get Started Free' }).length).toBe(2)
    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Toggle mobile menu' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
  })

  it('renders the four desktop nav links in the reference order', () => {
    render(<Navbar />)
    const desktop = screen.getAllByRole('navigation', { name: 'Main' })[0]!
    const labels = [...desktop.querySelectorAll('a')].map((anchor) => anchor.textContent)
    // labels[0] is the brand link ("Finley home").
    expect(labels.slice(1, 5)).toEqual(['Features', 'How It Works', 'Pricing', 'About'])
  })

  it('toggles the dark class and persists the choice in window.localStorage', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem(DARK_KEY)).toBe('light')

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem(DARK_KEY)).toBe('dark')

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem(DARK_KEY)).toBe('light')
  })

  it('restores a persisted dark preference after hydration', () => {
    window.localStorage.setItem(DARK_KEY, 'dark')
    render(<Navbar />)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem(DARK_KEY)).toBe('dark')
  })

  it('expands and collapses the mobile menu', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle mobile menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-menu')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Pricing' }).length).toBeGreaterThan(1)

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu when a link, Log In or the CTA is activated', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle mobile menu' })

    await user.click(toggle)
    const mobilePricing = screen.getAllByRole('link', { name: 'Pricing' })[1]!
    await user.click(mobilePricing)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    const mobileLogin = screen.getAllByRole('link', { name: 'Log In' })[1]!
    await user.click(mobileLogin)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    const mobileCta = screen.getAllByRole('link', { name: 'Get Started Free' })[1]!
    await user.click(mobileCta)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu when Escape is pressed', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle mobile menu' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    // A non-Escape key leaves the menu open.
    await user.keyboard('{a}')
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
