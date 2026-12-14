import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'

describe('Navbar', () => {
  it('shows the site name, the five section links and the dark toggle', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Boost.' })).toHaveAttribute('href', '#home')

    const nav = screen.getByRole('navigation', { name: 'Primary' })
    for (const [label, href] of [
      ['Home', '#home'],
      ['Features', '#features'],
      ['Pricing', '#pricing'],
      ['Blog', '#blog'],
      ['Contact', '#contact'],
    ]) {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href)
      expect(nav).toContainElement(screen.getByRole('link', { name: label }))
    }

    expect(screen.getByRole('button', { name: 'Dark mode' })).toBeInTheDocument()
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
