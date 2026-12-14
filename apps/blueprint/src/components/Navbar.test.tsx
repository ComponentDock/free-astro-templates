import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'

describe('Navbar', () => {
  it('shows the site name, the six section links and the premium pill', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Blueprint' })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('link', { name: 'Get premium' })).toHaveAttribute('href', '#pricing')

    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    for (const [label, href] of [
      ['Home', '#home'],
      ['Works', '#works'],
      ['Services', '#services'],
      ['Blog', '#blog'],
      ['Pricing', '#pricing'],
      ['Contact', '#contact'],
    ]) {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href)
      expect(nav).toContainElement(screen.getByRole('link', { name: label }))
    }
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
