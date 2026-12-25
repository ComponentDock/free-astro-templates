import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Menu } from './Menu'

/**
 * Island tests — ported from the React reference's App/Header/NavOverlay
 * suites (the Astro island merges those three components). Static surfaces
 * (Hero, EditorialList, Footer) are `.astro` and are verified by the
 * build-output test instead (see docs/verification.md).
 */
describe('Menu (header + fullscreen overlay)', () => {
  it('shows the site name, tagline, and hamburger control', () => {
    render(<Menu />)

    expect(screen.getByRole('link', { name: /Pulp\s*Magazine/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open menu' })).toBeInTheDocument()
  })

  it('is hidden and inert when closed', () => {
    render(<Menu />)

    const overlay = document.querySelector('[data-state="closed"]')
    expect(overlay).toHaveAttribute('aria-hidden', 'true')
    expect(overlay).toHaveClass('opacity-0')
    expect(overlay).toHaveClass('pointer-events-none')
    expect(document.body.style.overflow).toBe('')
  })

  it('opens the fullscreen menu from the header and closes it via the close control', async () => {
    const user = userEvent.setup()
    render(<Menu />)

    expect(document.querySelector('[data-state="closed"]')).not.toBeNull()

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(document.querySelector('[data-state="open"]')).not.toBeNull()
    expect(screen.getByRole('navigation', { name: 'Overlay' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(document.querySelector('[data-state="open"]')).toBeNull()
  })

  it('shows the logo, tagline, and links when open', async () => {
    const user = userEvent.setup()
    render(<Menu />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(screen.getByRole('heading', { name: 'Pulp' })).toBeInTheDocument()
    // The tagline ships twice: header logo + overlay logo.
    expect(screen.getAllByText('Magazine')).toHaveLength(2)
    for (const label of ['Home', 'About', 'Blog', 'Contact']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: 'Close menu' })).toBeInTheDocument()
  })

  it('colors the active (Home) link in gold', async () => {
    const user = userEvent.setup()
    render(<Menu />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass('text-gold')
    expect(screen.getByRole('link', { name: 'About' })).toHaveClass('text-white')
  })

  it('locks body scroll while open and restores it on close', async () => {
    const user = userEvent.setup()
    render(<Menu />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(document.body.style.overflow).toBe('hidden')

    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(document.body.style.overflow).toBe('')
  })

  it('restores body scroll on unmount while open', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Menu />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(document.body.style.overflow).toBe('hidden')

    unmount()
    expect(document.body.style.overflow).toBe('')
  })

  it('closes when a navigation link is selected', async () => {
    const user = userEvent.setup()
    render(<Menu />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByRole('link', { name: 'Blog' }))
    expect(document.querySelector('[data-state="open"]')).toBeNull()
  })
})
