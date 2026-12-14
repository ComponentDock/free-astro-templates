import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'

describe('Navbar', () => {
  it('renders the site name and a dark-mode toggle (no section links, like the reference)', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Zest.' })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('button', { name: 'Dark mode' })).toBeInTheDocument()

    // The reference navbar is brand + toggle only.
    expect(screen.queryByRole('navigation')).toBeNull()
  })

  it('toggles the dark class on the document root and reflects the mode', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)

    await user.click(screen.getByRole('button', { name: 'Dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(screen.getByRole('button', { name: 'Light mode' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Light mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(screen.getByRole('button', { name: 'Dark mode' })).toBeInTheDocument()

    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})
