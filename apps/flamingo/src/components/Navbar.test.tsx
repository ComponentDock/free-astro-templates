import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Navbar from './Navbar'
import { menuToggleLabel, navLinks, pagesDropdown, searchLabel } from '../data'

describe('Navbar', () => {
  it('renders the script wordmark, the magenta bar and its five links', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Flamingo' })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    const primary = screen.getByRole('navigation', { name: 'Primary' })
    for (const link of navLinks) {
      const node = within(primary).getByText(link.label)
      if (link.label === 'Pages') {
        expect(node.closest('button')).toHaveAttribute('aria-haspopup', 'true')
        continue
      }
      expect(node.closest('a')).toHaveAttribute('href', link.href)
    }
    const home = within(primary).getByText('Home').closest('a')!
    expect(home).toHaveAttribute('aria-current', 'page')
    expect(home).toHaveClass('bg-hover-pink')
    expect(screen.getByRole('button', { name: searchLabel })).toBeInTheDocument()
  })

  it('keeps the Pages dropdown in the DOM with its two items', () => {
    render(<Navbar />)

    const pagesButton = screen.getByRole('button', { name: /Pages/ })
    expect(pagesButton).toHaveAttribute('aria-haspopup', 'true')
    expect(pagesButton).toHaveAttribute('aria-expanded', 'false')
    const primary = screen.getByRole('navigation', { name: 'Primary' })
    for (const item of pagesDropdown) {
      const link = within(primary).getByRole('link', { name: item.label })
      expect(link).toHaveAttribute('href', item.href)
    }
  })

  it('opens and closes the mobile menu, reflecting aria-expanded', () => {
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: menuToggleLabel })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-menu')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    const mobile = screen.getByRole('navigation', { name: 'Mobile' })
    for (const link of navLinks) {
      expect(within(mobile).getByText(link.label).closest('a')).toHaveAttribute('href', link.href)
    }

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu when a link is chosen', () => {
    render(<Navbar />)

    fireEvent.click(screen.getByRole('button', { name: menuToggleLabel }))
    const contactLinks = screen.getAllByRole('link', { name: 'Contact' })
    fireEvent.click(contactLinks[contactLinks.length - 1]!)

    expect(screen.getByRole('button', { name: menuToggleLabel })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })
})
