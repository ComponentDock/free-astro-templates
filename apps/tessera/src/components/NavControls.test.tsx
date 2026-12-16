import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NavControls from './NavControls'

/**
 * NavControls owns the interactive subtree of the sticky navbar: the
 * dark-mode flip, the hamburger and the full-screen mobile menu. The
 * wordmark and the desktop link list are static `.astro` markup —
 * verified in `src/build-output.test.ts`.
 */
describe('NavControls', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark')
  })

  it('renders the dark-mode toggle and the menu control', () => {
    render(<NavControls />)
    expect(screen.getByRole('button', { name: /dark mode/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument()
    // The mobile menu ships closed.
    expect(screen.queryByRole('navigation', { name: /mobile menu/i })).not.toBeInTheDocument()
  })

  it('toggles the dark class on the document root', async () => {
    const user = userEvent.setup()
    render(<NavControls />)
    const toggle = screen.getByRole('button', { name: /dark mode/i })
    expect(document.documentElement).not.toHaveClass('dark')
    await user.click(toggle)
    expect(document.documentElement).toHaveClass('dark')
    expect(screen.getByRole('button', { name: /light mode/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /light mode/i }))
    expect(document.documentElement).not.toHaveClass('dark')
    expect(screen.getByRole('button', { name: /dark mode/i })).toBeInTheDocument()
  })

  it('opens the mobile menu with all seven links and closes it', async () => {
    const user = userEvent.setup()
    render(<NavControls />)
    await user.click(screen.getByRole('button', { name: /open menu/i }))
    const menu = screen.getByRole('navigation', { name: /mobile menu/i })
    for (const label of ['Home', 'About', 'Project', 'Services', 'Team', 'Blog', 'Contact']) {
      expect(within(menu).getByRole('link', { name: label })).toBeInTheDocument()
    }
    await user.click(screen.getByRole('button', { name: /close menu/i }))
    expect(screen.queryByRole('navigation', { name: /mobile menu/i })).not.toBeInTheDocument()
  })

  it('closes the mobile menu when a link is chosen', async () => {
    const user = userEvent.setup()
    render(<NavControls />)
    await user.click(screen.getByRole('button', { name: /open menu/i }))
    const menu = screen.getByRole('navigation', { name: /mobile menu/i })
    await user.click(within(menu).getByRole('link', { name: 'Project' }))
    expect(screen.queryByRole('navigation', { name: /mobile menu/i })).not.toBeInTheDocument()
    expect(document.documentElement).not.toHaveClass('dark')
  })
})
