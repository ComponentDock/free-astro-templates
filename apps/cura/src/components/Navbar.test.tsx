import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { DARK_KEY, Navbar } from './Navbar'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('Navbar', () => {
  it('renders the brand, all links, the Book Appointment CTA, and the dark-mode toggle', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Cura home' })).toBeInTheDocument()
    for (const label of ['Home', 'Services', 'Doctors', 'About', 'Contact']) {
      expect(screen.getAllByRole('link', { name: label }).length).toBeGreaterThanOrEqual(1)
    }
    expect(screen.getAllByRole('link', { name: 'Book Appointment' }).length).toBeGreaterThanOrEqual(
      1,
    )
    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Home' })[0]).toHaveAttribute('aria-current', 'page')
  })

  it('ships light by default and toggles dark mode on the document root, persisting the preference', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    // Light is the default experience (the exported HTML ships no `dark` class).
    expect(document.documentElement.classList.contains('dark')).toBe(false)

    const toggle = screen.getByRole('button', { name: 'Toggle dark mode' })
    await user.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem(DARK_KEY)).toBe('1')
    // The toggle reflects the current mode: the Sun glyph (has a circle body).
    expect(toggle.querySelector('circle')).not.toBeNull()

    await user.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem(DARK_KEY)).toBe('0')
    expect(toggle.querySelector('circle')).toBeNull()
  })

  it('restores a persisted dark choice on mount', () => {
    window.localStorage.setItem(DARK_KEY, '1')
    render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(
      screen.getByRole('button', { name: 'Toggle dark mode' }).querySelector('circle'),
    ).not.toBeNull()
    expect(window.localStorage.getItem(DARK_KEY)).toBe('1')
  })

  it('leaves a persisted light choice alone', () => {
    window.localStorage.setItem(DARK_KEY, '0')
    render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem(DARK_KEY)).toBe('0')
  })

  it('opens and closes the mobile menu with aria-expanded', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle mobile menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu when Escape is pressed', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle mobile menu' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('keeps the mobile menu open when another key is pressed', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle mobile menu' })
    await user.click(toggle)
    await user.keyboard('a')
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })

  it('closes the mobile menu after following a link in it', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle mobile menu' })
    await user.click(toggle)
    const drawer = document.getElementById('mobile-menu')
    expect(drawer).not.toBeNull()
    const drawerLink = within(drawer as HTMLElement).getByRole('link', { name: 'Services' })
    await user.click(drawerLink)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu after pressing the drawer CTA', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle mobile menu' })
    await user.click(toggle)
    const drawer = document.getElementById('mobile-menu') as HTMLElement
    const drawerCta = within(drawer).getByRole('link', { name: 'Book Appointment' })
    await user.click(drawerCta)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
