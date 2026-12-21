import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { DARK_KEY, Navbar } from './Navbar'

describe('Navbar', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('shows the Deskly brand, section links, Book a Tour button and dark-mode toggle', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: /Deskly home/ })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    for (const link of ['About', 'Spaces', 'Amenities', 'Community', 'Pricing', 'Contact']) {
      expect(screen.getAllByRole('link', { name: link })).toHaveLength(2)
    }
    expect(screen.getAllByRole('link', { name: 'Book a Tour' })).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Toggle mobile menu' })).toBeInTheDocument()
  })

  it('renders the six desktop nav links in the reference order', () => {
    render(<Navbar />)
    const desktop = screen.getAllByRole('navigation', { name: 'Main' })[0]!
    const labels = [...desktop.querySelectorAll('a')].map((anchor) => anchor.textContent)
    // labels[0] is the brand link ("Deskly home").
    expect(labels.slice(1, 7)).toEqual([
      'About',
      'Spaces',
      'Amenities',
      'Community',
      'Pricing',
      'Contact',
    ])
  })

  it('toggles the dark class on the document root and persists the preference', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    expect(document.documentElement).not.toHaveClass('dark')
    expect(window.localStorage.getItem(DARK_KEY)).toBe('light')

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))

    expect(document.documentElement).toHaveClass('dark')
    expect(window.localStorage.getItem(DARK_KEY)).toBe('dark')

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))

    expect(document.documentElement).not.toHaveClass('dark')
    expect(window.localStorage.getItem(DARK_KEY)).toBe('light')
  })

  it('restores a persisted dark preference after hydration', () => {
    window.localStorage.setItem(DARK_KEY, 'dark')
    render(<Navbar />)
    expect(document.documentElement).toHaveClass('dark')
    expect(window.localStorage.getItem(DARK_KEY)).toBe('dark')
  })

  it('cleans up the dark class when unmounted', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))
    expect(document.documentElement).toHaveClass('dark')

    unmount()
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('opens and closes the mobile menu, and closes on Escape', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle mobile menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-menu')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeVisible()

    // A non-Escape key leaves the menu open.
    await user.keyboard('{ArrowDown}')
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu when a link is activated', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Toggle mobile menu' }))
    const mobileNav = screen.getByRole('navigation', { name: 'Mobile' })
    await user.click(within(mobileNav).getByRole('link', { name: 'Pricing' }))
    expect(screen.getByRole('button', { name: 'Toggle mobile menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('closes the mobile menu when the Book a Tour CTA is activated', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Toggle mobile menu' }))
    const menu = document.getElementById('mobile-menu')
    expect(menu).not.toBeNull()

    await user.click(within(menu as HTMLElement).getByRole('link', { name: 'Book a Tour' }))
    expect(screen.getByRole('button', { name: 'Toggle mobile menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })
})
