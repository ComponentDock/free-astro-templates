import { afterEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'

describe('Navbar island', () => {
  afterEach(() => {
    document.documentElement.classList.remove('dark')
  })

  it('renders the brand, the five anchors, the services button and the toggle', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Craftora' })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    for (const [label, href] of [
      ['Home', '#home'],
      ['Work', '#work'],
      ['About', '#about'],
      ['Blog', '#blog'],
      ['Contact', '#contact'],
    ]) {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href)
    }

    const services = screen.getByRole('button', { name: /Services/ })
    expect(services).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Web Applications' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()
  })

  it('opens and closes the services dropdown', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: /Services/ }))
    expect(screen.getByRole('button', { name: /Services/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    for (const service of [
      'Web Applications',
      'WordPress Dev',
      'Mobile Applications',
      'eCommerce',
    ]) {
      expect(screen.getByRole('link', { name: service })).toHaveAttribute('href', '#services')
    }

    await user.click(screen.getByRole('button', { name: /Services/ }))
    expect(screen.getByRole('button', { name: /Services/ })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.queryByRole('link', { name: 'Web Applications' })).not.toBeInTheDocument()
  })

  it('toggles dark mode on and off on the document root', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()
  })

  it('removes the dark class from the document root on unmount', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})
