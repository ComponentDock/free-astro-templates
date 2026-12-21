import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { DARK_KEY, Navbar } from './Navbar'
import { menuPaths, moonPaths, sunPaths, xPaths } from './glyphs'

const glyphPath = (paths: readonly string[]) => paths[0] ?? 'MISSING'

describe('Navbar', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  afterEach(() => {
    cleanup()
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('renders the brand, the five links, the phone action and the I’m New button', () => {
    render(<Navbar />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    const brand = screen.getByRole('link', { name: 'Ignite Youth home' })
    expect(brand).toHaveAttribute('href', '#home')
    expect(brand).toHaveTextContent('Ignite Youth')

    // Each link exists twice: the desktop row and the mobile drawer.
    for (const label of ['Events', 'Groups', 'Watch', 'About', 'Parents']) {
      expect(screen.getAllByRole('link', { name: label })).toHaveLength(2)
    }

    const phone = screen.getByRole('link', { name: 'Call Ignite Youth' })
    expect(phone).toHaveAttribute('href', 'tel:+155****0123')

    const cta = screen.getAllByRole('link', { name: "I'm New" })
    expect(cta).toHaveLength(2)
    for (const anchor of cta) expect(anchor).toHaveAttribute('href', '#about')

    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Toggle mobile menu' })).toBeInTheDocument()
    // Light default: the Moon glyph ships, the Sun does not.
    expect(document.body.innerHTML).toContain(glyphPath(moonPaths))
    expect(document.body.innerHTML).not.toContain(glyphPath(sunPaths))
  })

  it('opens the mobile drawer and closes it on a link, the CTA and Escape', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const hamburger = screen.getByRole('button', { name: 'Toggle mobile menu' })
    expect(hamburger).toHaveAttribute('aria-expanded', 'false')
    expect(hamburger).toHaveAttribute('aria-controls', 'mobile-menu')

    await user.click(hamburger)
    expect(hamburger).toHaveAttribute('aria-expanded', 'true')
    // The X glyph replaces the hamburger lines while open.
    expect(document.body.innerHTML).toContain(glyphPath(xPaths))
    expect(document.body.innerHTML).not.toContain(glyphPath(menuPaths))

    // Closing via a drawer link.
    const drawer = document.getElementById('mobile-menu')!
    await user.click(within(drawer).getByRole('link', { name: 'Groups' }))
    expect(hamburger).toHaveAttribute('aria-expanded', 'false')

    // Closing via the drawer CTA.
    await user.click(hamburger)
    await user.click(within(drawer).getByRole('link', { name: "I'm New" }))
    expect(hamburger).toHaveAttribute('aria-expanded', 'false')

    // A non-Escape key leaves the drawer open; Escape closes it.
    await user.click(hamburger)
    expect(hamburger).toHaveAttribute('aria-expanded', 'true')
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(hamburger).toHaveAttribute('aria-expanded', 'true')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(hamburger).toHaveAttribute('aria-expanded', 'false')
    // The hamburger lines ship again, the X does not.
    expect(document.body.innerHTML).toContain(glyphPath(menuPaths))
    expect(document.body.innerHTML).not.toContain(glyphPath(xPaths))
  })

  it('toggles dark mode on <html> and persists the theme key', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Toggle dark mode' })
    expect(window.localStorage.getItem(DARK_KEY)).toBe('light')

    await user.click(toggle)
    expect(document.documentElement).toHaveClass('dark')
    expect(window.localStorage.getItem(DARK_KEY)).toBe('dark')
    expect(document.body.innerHTML).toContain(glyphPath(sunPaths))
    expect(document.body.innerHTML).not.toContain(glyphPath(moonPaths))

    await user.click(toggle)
    expect(document.documentElement).not.toHaveClass('dark')
    expect(window.localStorage.getItem(DARK_KEY)).toBe('light')
    expect(document.body.innerHTML).toContain(glyphPath(moonPaths))
    expect(document.body.innerHTML).not.toContain(glyphPath(sunPaths))
  })

  it('restores a persisted dark preference on mount', async () => {
    window.localStorage.setItem(DARK_KEY, 'dark')
    render(<Navbar />)

    // The restore effect runs before hydration settles: dark wins over the
    // light-first SSR render and the stored value is re-persisted.
    expect(document.documentElement).toHaveClass('dark')
    expect(window.localStorage.getItem(DARK_KEY)).toBe('dark')
    expect(document.body.innerHTML).toContain(glyphPath(sunPaths))
  })

  it('restores the translucent header styling while scrolled', () => {
    render(<Navbar />)

    const header = screen.getByRole('banner')
    expect(header).toHaveClass('bg-transparent')
    expect(header).not.toHaveClass('backdrop-blur-lg')

    Object.defineProperty(window, 'scrollY', { value: 40, configurable: true, writable: true })
    fireEvent.scroll(window)
    expect(header).toHaveClass('bg-white/80', 'backdrop-blur-lg')

    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true })
    fireEvent.scroll(window)
    expect(header).toHaveClass('bg-transparent')
    expect(header).not.toHaveClass('backdrop-blur-lg')
  })
})
