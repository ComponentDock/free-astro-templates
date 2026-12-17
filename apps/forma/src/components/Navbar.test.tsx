import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'

const labels = ['About', 'Portfolio', 'Services', 'Pricing', 'Blog', 'Contact']

describe('Navbar island', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark')
  })

  it('renders the site name, section links, Book Consultation button and dark-mode toggle', () => {
    render(<Navbar />)
    expect(screen.getByRole('link', { name: /Forma/ })).toBeInTheDocument()
    for (const label of labels) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'Book Consultation' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()
    // The reference ships no mobile menu — only the desktop nav.
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument()
  })

  it('toggles the dark class on the document root when the toggle is pressed', async () => {
    const user = userEvent.setup()
    render(<Navbar />)
    expect(document.documentElement.classList.contains('dark')).toBe(false)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('cleans the dark class from the document root on unmount', () => {
    const { unmount } = render(<Navbar />)
    document.documentElement.classList.add('dark')
    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})
