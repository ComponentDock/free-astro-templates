import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'

describe('Navbar', () => {
  it('renders the site name, the section links and the get-the-app pill', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Blush' })).toBeInTheDocument()
    for (const label of ['Home', 'About', 'Features', 'Pricing', 'Contact']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Get the App' })).toHaveAttribute('href', '#pricing')
  })

  it('toggles the dark class on the document root and reflects the mode', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)

    const toggle = screen.getByRole('button', { name: 'Switch to dark mode' })
    await user.click(toggle)

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()

    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})
