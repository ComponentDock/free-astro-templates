import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'

describe('Navbar', () => {
  it('renders the site name, a Home link, and the Book Now CTA', () => {
    render(<Navbar />)
    expect(screen.getByRole('link', { name: /gilded/i })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('link', { name: /book now/i })).toHaveAttribute('href', '#contact')
    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument()
  })

  it('toggles the dark class on the document root when the toggle is pressed', async () => {
    const user = userEvent.setup()
    render(<Navbar />)
    const toggle = screen.getByRole('button', { name: /toggle dark mode/i })
    expect(document.documentElement).not.toHaveClass('dark')
    await user.click(toggle)
    expect(document.documentElement).toHaveClass('dark')
    await user.click(toggle)
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    render(<Navbar />)
    const openButton = screen.getByRole('button', { name: /open menu/i })
    expect(openButton).toHaveAttribute('aria-expanded', 'false')
    await user.click(openButton)
    const mobileNav = screen.getByRole('navigation', { name: /mobile/i })
    expect(within(mobileNav).getByRole('link', { name: /portfolio/i })).toBeInTheDocument()
    expect(openButton).toHaveAttribute('aria-expanded', 'true')
    await user.click(within(mobileNav).getByRole('link', { name: /services/i }))
    expect(screen.queryByRole('navigation', { name: /mobile/i })).not.toBeInTheDocument()
  })
})
