import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from './Header'
import {
  closeMenuLabel,
  followUsLabel,
  gameSingleLabel,
  loginLabel,
  navItems,
  openMenuLabel,
  siteName,
  socialLabels,
  socials,
} from '../data'

describe('Header', () => {
  it('renders the Follow us row with five aria-labelled chips', () => {
    render(<Header />)
    expect(screen.getByText(followUsLabel)).toBeInTheDocument()
    const chips = socials.map((name) => screen.getByRole('link', { name: socialLabels[name] }))
    expect(chips).toHaveLength(5)
  })

  it('renders the navy bar with the wordmark, login link and five-item menu', () => {
    render(<Header />)
    expect(screen.getAllByRole('link', { name: siteName }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: loginLabel })).toBeInTheDocument()
    const main = screen.getByRole('navigation', { name: 'Main' })
    for (const item of navItems) {
      expect(main).toHaveTextContent(item)
    }
    // the Games CSS dropdown ships present in the SSR markup
    expect(screen.getAllByRole('link', { name: gameSingleLabel }).length).toBeGreaterThan(0)
    // Home carries the magenta underline marker class
    const homeLink = main.querySelector('a')
    expect(homeLink).toHaveClass('after:bg-magenta')
  })

  it('starts collapsed with the closed-state hamburger', () => {
    render(<Header />)
    const toggle = screen.getByRole('button', { name: openMenuLabel })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument()
  })

  it('toggles the mobile menu with aria-expanded and Menu ⇄ X', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const toggle = screen.getByRole('button', { name: openMenuLabel })

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveAttribute('aria-label', closeMenuLabel)
    const mobile = screen.getByRole('navigation', { name: 'Mobile' })
    expect(mobile).toHaveTextContent('Home')
    expect(mobile).toHaveTextContent('Contact')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-label', openMenuLabel)
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument()
  })

  it('expands the mobile Games submenu', async () => {
    const user = userEvent.setup()
    render(<Header />)
    await user.click(screen.getByRole('button', { name: openMenuLabel }))

    const gamesButton = screen.getByRole('button', { name: 'Games' })
    expect(gamesButton).toHaveAttribute('aria-expanded', 'false')
    const mobile = screen.getByRole('navigation', { name: 'Mobile' })
    expect(mobile).not.toHaveTextContent(gameSingleLabel)

    await user.click(gamesButton)
    expect(gamesButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toHaveTextContent(gameSingleLabel)

    await user.click(gamesButton)
    expect(gamesButton).toHaveAttribute('aria-expanded', 'false')
  })
})
