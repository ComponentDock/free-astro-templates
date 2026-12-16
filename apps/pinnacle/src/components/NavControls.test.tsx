import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NavControls from './NavControls'

describe('NavControls', () => {
  it('shows the dark-mode toggle and the hamburger control', () => {
    render(<NavControls />)
    expect(screen.getByRole('button', { name: /dark mode|light mode/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open menu' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Mobile menu' })).not.toBeInTheDocument()
  })

  it('toggles the .dark class on the document root', async () => {
    const user = userEvent.setup()
    render(<NavControls />)
    const toggle = screen.getByRole('button', { name: /dark mode|light mode/i })
    // starts in dark mode (matches the original dark design)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(toggle).toHaveTextContent('Light mode')
    await user.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(toggle).toHaveTextContent('Dark mode')
    await user.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(toggle).toHaveTextContent('Light mode')
  })

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    render(<NavControls />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('navigation', { name: 'Mobile menu' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile menu' })).not.toBeInTheDocument()
  })

  it('lists all five section links and closes the menu when one is pressed', async () => {
    const user = userEvent.setup()
    render(<NavControls />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const mobile = screen.getByRole('navigation', { name: 'Mobile menu' })
    for (const label of ['Home', 'About', 'Projects', 'Service', 'Contact']) {
      expect(within(mobile).getByRole('link', { name: label })).toHaveAttribute(
        'href',
        `#${label === 'About' ? 'about' : label.toLowerCase()}`,
      )
    }
    await user.click(within(mobile).getByRole('link', { name: 'Projects' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile menu' })).not.toBeInTheDocument()
  })
})
