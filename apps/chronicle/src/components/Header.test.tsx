import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Header } from './Header'
import { navItems, searchPlaceholder, siteName, subMenuLinks } from '../data'

describe('Header', () => {
  it('renders the sign-in link, wordmark, search toggle and burger', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: /sign in/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: new RegExp(siteName) })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /open search/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument()
  })

  it('renders the desktop menu with the active link and dropdown submenus', () => {
    render(<Header />)
    expect(screen.getByRole('navigation', { name: /main/i })).toBeInTheDocument()
    for (const item of navItems) {
      expect(
        screen.getAllByRole('link', { name: new RegExp(`^${item.label}`) }).length,
      ).toBeGreaterThan(0)
    }
    for (const sub of subMenuLinks) {
      expect(screen.getByRole('link', { name: sub })).toBeInTheDocument()
    }
  })

  it('expands the search input and keeps the query on submit', async () => {
    const user = userEvent.setup()
    render(<Header />)
    expect(screen.queryByRole('searchbox', { name: /search/i })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /open search/i }))
    const input = screen.getByRole('searchbox', { name: /search/i })
    expect(input).toHaveAttribute('placeholder', searchPlaceholder)
    await user.type(input, 'mountains')
    await user.keyboard('{Enter}')
    expect(input).toHaveValue('mountains')
  })

  it('opens the mobile menu with links, submenu entries and a search form', async () => {
    const user = userEvent.setup()
    render(<Header />)
    expect(screen.queryByRole('complementary', { name: 'Menu' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /open menu/i }))
    const panel = screen.getByRole('complementary', { name: 'Menu' })
    expect(panel).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Travel' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Sub Menu One' }).length).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', { name: /close menu/i }))
    expect(screen.queryByRole('complementary', { name: 'Menu' })).not.toBeInTheDocument()
  })

  it('keeps the query when the mobile search form is submitted', async () => {
    const user = userEvent.setup()
    render(<Header />)
    await user.click(screen.getByRole('button', { name: /open menu/i }))
    const input = screen.getByRole('searchbox', { name: /search/i })
    await user.type(input, 'coffee')
    await user.keyboard('{Enter}')
    expect(input).toHaveValue('coffee')
  })
})
