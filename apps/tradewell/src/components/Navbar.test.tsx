import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Navbar } from './Navbar'

describe('Navbar', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('shows the wordmark, section links and the status/login chrome', () => {
    render(<Navbar />)

    expect(screen.getAllByRole('link', { name: /Tradewell/ }).length).toBeGreaterThanOrEqual(1)
    // Desktop + drawer copies of every nav link.
    for (const [label, href] of [
      ['Invest', '#invest'],
      ['Markets', '#markets'],
      ['Pricing', '#pricing'],
      ['Learn', '#faq'],
      ['About', '#'],
    ] as const) {
      const copies = screen.getAllByRole('link', { name: label })
      expect(copies).toHaveLength(2)
      for (const copy of copies) expect(copy).toHaveAttribute('href', href)
    }

    expect(screen.getByText('Markets Open')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '#login')
    // Desktop + drawer copies of the CTA
    expect(screen.getAllByRole('link', { name: 'Get Started' })).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
  })

  it('toggles dark mode, persists it and cleans up on unmount', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle dark mode' })
    await user.click(toggle)

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem('tradewell-theme')).toBe('dark')

    await user.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('tradewell-theme')).toBe('light')

    await user.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('restores the persisted dark preference on load', () => {
    window.localStorage.setItem('tradewell-theme', 'dark')
    render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('opens and closes the mobile drawer', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const menuButton = screen.getByRole('button', { name: 'Toggle mobile menu' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    // Desktop link + drawer link
    expect(screen.getAllByRole('link', { name: 'Markets' })).toHaveLength(2)

    const drawerLink = screen.getAllByRole('link', { name: 'Markets' })[1]!
    await user.click(drawerLink)
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the drawer when the drawer CTA is clicked', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const menuButton = screen.getByRole('button', { name: 'Toggle mobile menu' })
    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')

    const drawerCta = screen.getAllByRole('link', { name: 'Get Started' })[1]!
    expect(drawerCta).toHaveAttribute('href', '#pricing')
    await user.click(drawerCta)
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('starts in the closed, light state', () => {
    const { container } = render(<Navbar />)

    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    // The drawer ships hidden and the page ships without the dark class.
    expect(container.querySelector('#mobile-menu')).toHaveClass('hidden')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('removes the dark class on unmount even without a toggle', () => {
    const removeSpy = vi.spyOn(document.documentElement.classList, 'remove')
    const { unmount } = render(<Navbar />)
    unmount()

    expect(removeSpy).toHaveBeenCalledWith('dark')
    removeSpy.mockRestore()
  })
})
