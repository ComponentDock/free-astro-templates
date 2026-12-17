import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NavControls from './NavControls'

describe('NavControls', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark')
  })

  it('shows the dark-mode toggle and the hamburger control', () => {
    render(<NavControls />)
    expect(screen.getByRole('button', { name: /dark mode/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open menu' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Mobile menu' })).not.toBeInTheDocument()
  })

  it('toggles the .dark class on the document root', async () => {
    const user = userEvent.setup()
    render(<NavControls />)
    const toggle = screen.getByRole('button', { name: /dark mode/i })
    // starts in light mode (matches the original light design)
    expect(document.documentElement).not.toHaveClass('dark')
    expect(toggle).toHaveTextContent('Dark mode')
    await user.click(toggle)
    expect(document.documentElement).toHaveClass('dark')
    expect(toggle).toHaveTextContent('Light mode')
    await user.click(toggle)
    expect(document.documentElement).not.toHaveClass('dark')
    expect(toggle).toHaveTextContent('Dark mode')
  })

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    render(<NavControls />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('navigation', { name: 'Mobile menu' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile menu' })).not.toBeInTheDocument()
  })

  it('lists all six section links plus the quote link and closes on a link', async () => {
    const user = userEvent.setup()
    render(<NavControls />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const mobile = screen.getByRole('navigation', { name: 'Mobile menu' })
    for (const [label, href] of [
      ['Home', '#home'],
      ['About', '#about'],
      ['Projects', '#projects'],
      ['Team', '#team'],
      ['Blog', '#blog'],
      ['Contact', '#contact'],
      ['Request a quote', '#contact'],
    ] as const) {
      expect(within(mobile).getByRole('link', { name: label })).toHaveAttribute('href', href)
    }
    await user.click(within(mobile).getByRole('link', { name: 'Projects' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile menu' })).not.toBeInTheDocument()
  })

  it('closes the mobile menu when the quote link is chosen', async () => {
    const user = userEvent.setup()
    render(<NavControls />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const mobile = screen.getByRole('navigation', { name: 'Mobile menu' })
    await user.click(within(mobile).getByRole('link', { name: 'Request a quote' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile menu' })).not.toBeInTheDocument()
  })
})
