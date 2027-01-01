import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Header from './Header'
import { navItems } from '../data'

describe('Header', () => {
  it('shows the site name, the tagline, the hamburger trigger, and the dark navigation', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: 'Sojourn' })).toHaveAttribute('href', '#top')
    expect(screen.getByText('Travel & Lifestyle Blog')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    for (const item of navItems) {
      const link = screen.getByRole('link', { name: item.label })
      expect(link).toHaveAttribute('href', '#top')
    }
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Features' })).not.toHaveAttribute('aria-current')
  })

  it('opens the slide-in panel with the nav links and closes it via the close button', async () => {
    const user = userEvent.setup()
    render(<Header />)
    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    const panel = screen.getByRole('dialog', { name: 'Slide-in navigation' })
    expect(panel).toBeInTheDocument()
    expect(panel).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toBeInTheDocument()
    for (const item of navItems) {
      expect(within(panel).getByRole('link', { name: item.label })).toHaveAttribute('href', '#top')
    }
    await user.click(screen.getByRole('button', { name: 'Close navigation menu' }))
    expect(screen.queryByRole('dialog', { name: 'Slide-in navigation' })).not.toBeInTheDocument()
  })

  it('closes the slide-in panel when the overlay is clicked', async () => {
    const user = userEvent.setup()
    render(<Header />)
    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    await user.click(screen.getByRole('button', { name: 'Close navigation overlay' }))
    expect(screen.queryByRole('dialog', { name: 'Slide-in navigation' })).not.toBeInTheDocument()
  })

  it('closes the slide-in panel when a link inside it is activated', async () => {
    const user = userEvent.setup()
    render(<Header />)
    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    const panel = screen.getByRole('dialog', { name: 'Slide-in navigation' })
    await user.click(within(panel).getByRole('link', { name: 'About' }))
    expect(screen.queryByRole('dialog', { name: 'Slide-in navigation' })).not.toBeInTheDocument()
  })

  it('locks body scroll while the panel is open and unlocks it on close', async () => {
    const user = userEvent.setup()
    render(<Header />)
    expect(document.body.style.overflow).not.toBe('hidden')
    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    expect(document.body.style.overflow).toBe('hidden')
    await user.click(screen.getByRole('button', { name: 'Close navigation menu' }))
    expect(document.body.style.overflow).toBe('')
  })

  it('restores body scroll when unmounted while open', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Header />)
    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    unmount()
    expect(document.body.style.overflow).toBe('')
  })
})
