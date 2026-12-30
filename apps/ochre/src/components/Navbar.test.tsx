import { afterEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Navbar } from './Navbar'
import {
  brandName,
  menuCloseLabel,
  menuOpenLabel,
  navLinks,
  searchLabel,
  toggleDarkLabel,
} from '../data'

describe('Navbar', () => {
  afterEach(() => {
    document.documentElement.classList.remove('dark')
    window.localStorage.clear()
  })

  it('renders the site name, nav links, search button and social icons', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: brandName })).toHaveAttribute('href', '#top')
    const main = screen.getByRole('navigation', { name: 'Main' })
    for (const link of navLinks) {
      expect(within(main).getByRole('link', { name: link })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: searchLabel })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Facebook' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'X' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Instagram' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Pinterest' })).toBeInTheDocument()
  })

  it('marks Home as the current page', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Archive' })).not.toHaveAttribute('aria-current')
  })

  it('starts collapsed with the hamburger labelled Open menu', () => {
    render(<Navbar />)

    const trigger = screen.getByRole('button', { name: menuOpenLabel })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument()
  })

  it('toggles dark mode and persists the preference', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: toggleDarkLabel })
    await user.click(toggle)
    expect(document.documentElement).toHaveClass('dark')
    expect(window.localStorage.getItem('ochre-theme')).toBe('dark')

    await user.click(toggle)
    expect(document.documentElement).not.toHaveClass('dark')
    expect(window.localStorage.getItem('ochre-theme')).toBe('light')
  })

  it('applies a persisted dark preference after mount', () => {
    window.localStorage.setItem('ochre-theme', 'dark')
    render(<Navbar />)

    expect(document.documentElement).toHaveClass('dark')
    expect(window.localStorage.getItem('ochre-theme')).toBe('dark')
  })

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: menuOpenLabel }))
    const mobile = screen.getByRole('navigation', { name: 'Mobile' })
    for (const link of navLinks) {
      expect(within(mobile).getByRole('link', { name: link })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: menuCloseLabel })).toHaveAttribute(
      'aria-expanded',
      'true',
    )

    await user.click(screen.getByRole('button', { name: menuCloseLabel }))
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: menuOpenLabel })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('closes the mobile menu when a link is chosen', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: menuOpenLabel }))
    const mobile = screen.getByRole('navigation', { name: 'Mobile' })
    await user.click(within(mobile).getByRole('link', { name: 'Archive' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument()
  })
})
