import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NavBar from './NavBar'
import { closeMenuLabel, dropdownPages, navItems, openMenuLabel } from '../data'

describe('NavBar', () => {
  it('renders the ten desktop menu items', () => {
    render(<NavBar />)
    for (const item of navItems) {
      expect(screen.getAllByRole('link', { name: new RegExp(item) }).length).toBeGreaterThan(0)
    }
  })

  it('shows PAGE 1 / PAGE 2 in every dropdown', () => {
    render(<NavBar />)
    const pageLinks = screen.getAllByRole('link', { name: 'PAGE 1' })
    const pageTwoLinks = screen.getAllByRole('link', { name: 'PAGE 2' })
    expect(pageLinks).toHaveLength(navItems.length)
    expect(pageTwoLinks).toHaveLength(navItems.length)
    expect(dropdownPages).toEqual(['PAGE 1', 'PAGE 2'])
  })

  it('starts collapsed with the closed-state hamburger', () => {
    render(<NavBar />)
    const toggle = screen.getByRole('button', { name: openMenuLabel })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    // the desktop menu (with its dropdowns) is always mounted
    expect(screen.getAllByRole('link', { name: 'PAGE 1' })).toHaveLength(navItems.length)
  })

  it('toggles the slide-down mobile menu with aria-expanded and Menu ⇄ X', async () => {
    const user = userEvent.setup()
    render(<NavBar />)
    const toggle = screen.getByRole('button', { name: openMenuLabel })

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveAttribute('aria-label', closeMenuLabel)
    // the open block repeats all ten items with their dropdowns
    expect(screen.getAllByRole('link', { name: /HOME/ }).length).toBeGreaterThan(1)

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-label', openMenuLabel)
  })

  it('closes the mobile menu when one of its links is pressed', async () => {
    const user = userEvent.setup()
    render(<NavBar />)
    const toggle = screen.getByRole('button', { name: openMenuLabel })
    await user.click(toggle)

    const mobileHome = screen.getAllByRole('link', { name: /HOME/ }).at(-1)
    expect(mobileHome).toBeDefined()
    await user.click(mobileHome!)

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-label', openMenuLabel)
  })

  it('closes the mobile menu when one of its dropdown links is pressed', async () => {
    const user = userEvent.setup()
    render(<NavBar />)
    const toggle = screen.getByRole('button', { name: openMenuLabel })
    await user.click(toggle)

    const mobilePageOne = screen.getAllByRole('link', { name: 'PAGE 1' }).at(-1)
    expect(mobilePageOne).toBeDefined()
    await user.click(mobilePageOne!)

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-label', openMenuLabel)
  })
})
