import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Header } from './Header'
import { menuCloseLabel, menuOpenLabel, navLabel, siteName } from '../data'

describe('Header', () => {
  it('renders the site name as a level-1 heading link', () => {
    render(<Header />)
    expect(screen.getByRole('heading', { level: 1, name: siteName })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: siteName })).toHaveAttribute('href', '#')
  })

  it('renders the plain links with Home marked active', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getAllByRole('link', { name: 'Business' }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: navLabel })).toBeInTheDocument()
  })

  it('toggles the Travel dropdown open and closed', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const travel = screen.getByRole('button', { name: 'Travel' })
    expect(travel).toHaveAttribute('aria-expanded', 'false')

    await user.click(travel)
    expect(travel).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Asia' })).toBeInTheDocument()

    await user.click(travel)
    expect(travel).toHaveAttribute('aria-expanded', 'false')
  })

  it('switches between the two dropdowns', async () => {
    const user = userEvent.setup()
    render(<Header />)
    await user.click(screen.getByRole('button', { name: 'Categories' }))
    expect(screen.getByRole('button', { name: 'Categories' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByRole('link', { name: 'Lifestyle' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Travel' }))
    expect(screen.getByRole('button', { name: 'Travel' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Categories' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('opens and closes the mobile navigation via the hamburger', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const toggle = screen.getByRole('button', { name: menuOpenLabel })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', 'site-nav')
    // Collapsed: the mobile collapse is absent, one copy of every link.
    expect(screen.getAllByRole('link', { name: 'Asia' })).toHaveLength(1)

    await user.click(toggle)
    expect(screen.getByRole('button', { name: menuCloseLabel })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    // The mobile collapse adds a second copy of every link.
    expect(screen.getAllByRole('link', { name: 'Asia' })).toHaveLength(2)
    expect(screen.getAllByRole('link', { name: 'Home' })).toHaveLength(2)
    expect(screen.getAllByRole('link', { name: 'South America' })).toHaveLength(2)

    await user.click(screen.getByRole('button', { name: menuCloseLabel }))
    expect(screen.getByRole('button', { name: menuOpenLabel })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.getAllByRole('link', { name: 'Asia' })).toHaveLength(1)
  })
})
