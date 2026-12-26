import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'
import { BOOK_EVENT } from './events'

describe('Navbar', () => {
  it('shows the site name, navigation links, book button and dark-mode toggle', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: /Lustre hair/ })).toHaveAttribute('href', '#home')
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    for (const label of ['Home', 'About Us', 'Services', 'Articles', 'Contact']) {
      expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: 'Book an Appointment' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()
  })

  it('toggles the dark class on the document root and reflects the mode', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('persists nothing and removes the dark class from the root on unmount', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.length).toBe(0)

    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('darkens the header once the page is scrolled past 40px', () => {
    render(<Navbar />)
    const header = screen.getByRole('banner')

    expect(header.className).toContain('bg-transparent')

    Object.defineProperty(window, 'scrollY', { value: 200, writable: true })
    fireEvent.scroll(window)
    expect(header.className).toContain('bg-black/85')

    Object.defineProperty(window, 'scrollY', { value: 0, writable: true })
    fireEvent.scroll(window)
    expect(header.className).toContain('bg-transparent')
  })

  it('opens the mobile menu and closes it when a link is chosen', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument()

    const hamburger = screen.getByRole('button', { name: 'Open menu' })
    expect(hamburger).toHaveAttribute('aria-expanded', 'false')
    await user.click(hamburger)
    const mobile = screen.getByRole('navigation', { name: 'Mobile navigation' })
    expect(within(mobile).getByRole('link', { name: 'Services' })).toBeInTheDocument()
    expect(hamburger).toHaveAttribute('aria-expanded', 'true')

    await user.click(within(mobile).getByRole('link', { name: 'Contact' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument()
  })

  it('publishes lustre:book from the desktop and mobile book buttons', async () => {
    const user = userEvent.setup()
    const onBook = vi.fn()
    window.addEventListener(BOOK_EVENT, onBook)
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Book an Appointment' }))
    expect(onBook).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const mobile = screen.getByRole('navigation', { name: 'Mobile navigation' })
    await user.click(within(mobile).getByRole('button', { name: 'Book an Appointment' }))
    expect(onBook).toHaveBeenCalledTimes(2)
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument()

    window.removeEventListener(BOOK_EVENT, onBook)
  })
})
