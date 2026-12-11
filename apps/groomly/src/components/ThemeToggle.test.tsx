import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ThemeToggle from './ThemeToggle'

describe('ThemeToggle island', () => {
  it('renders the dark-mode toggle with its initial label and Moon icon', () => {
    render(<ThemeToggle />)
    const button = screen.getByRole('button', { name: 'Switch to dark mode' })
    expect(button).toBeInTheDocument()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    // Moon glyph (light mode) — Sun glyph appears only after toggling.
    expect(button.querySelector('[data-icon="moon"]')).toBeInTheDocument()
    expect(button.querySelector('[data-icon="sun"]')).not.toBeInTheDocument()
  })

  it('toggles dark mode on and off on the document root', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    const darkButton = screen.getByRole('button', { name: 'Switch to light mode' })
    expect(darkButton.querySelector('[data-icon="sun"]')).toBeInTheDocument()
    expect(darkButton.querySelector('[data-icon="moon"]')).not.toBeInTheDocument()

    await user.click(darkButton)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()
  })

  it('removes the dark class from the document root on unmount', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<ThemeToggle />)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})
