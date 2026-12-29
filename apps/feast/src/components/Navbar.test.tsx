import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Navbar from './Navbar'
import {
  blogDropdown,
  brandName,
  ctaLabel,
  desktopNavLabel,
  homeLinkLabel,
  mobileNavLabel,
  navLinks,
  openMenuLabel,
  closeMenuLabel,
  pagesDropdown,
} from '../data'

describe('Navbar', () => {
  it('renders the wordmark, the desktop nav with all links and the CTA', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: homeLinkLabel })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('link', { name: `${brandName} home` })).toHaveAttribute(
      'aria-label',
      homeLinkLabel,
    )
    const main = screen.getByRole('navigation', { name: desktopNavLabel })
    for (const link of navLinks) {
      expect(within(main).getByRole('link', { name: link.label })).toHaveAttribute(
        'href',
        link.href,
      )
    }
    expect(within(main).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#footer')
    expect(screen.getByRole('button', { name: ctaLabel })).toBeInTheDocument()
  })

  it('opens the Blog dropdown on click and closes it when an item is chosen', () => {
    render(<Navbar />)

    const blogButton = screen.getByRole('button', { name: /Blog/ })
    expect(blogButton).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Single Post')).not.toBeInTheDocument()

    fireEvent.click(blogButton)
    expect(blogButton).toHaveAttribute('aria-expanded', 'true')
    for (const item of blogDropdown) {
      expect(screen.getByRole('link', { name: item.label })).toHaveAttribute('href', item.href)
    }

    fireEvent.click(screen.getByRole('link', { name: 'Single Post' }))
    expect(screen.queryByText('Single Post')).not.toBeInTheDocument()
    expect(blogButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('opens the Pages dropdown and closes the Blog dropdown', () => {
    render(<Navbar />)

    fireEvent.click(screen.getByRole('button', { name: /Blog/ }))
    fireEvent.click(screen.getByRole('button', { name: /Pages/ }))

    expect(screen.queryByText('Single Post')).not.toBeInTheDocument()
    for (const item of pagesDropdown) {
      const link = screen.getByRole('link', { name: item.label })
      expect(link).toHaveAttribute('href', item.href)
    }

    fireEvent.click(screen.getByRole('link', { name: 'Elements' }))
    expect(screen.queryByText('Elements')).not.toBeInTheDocument()
  })

  it('toggles the mobile menu with the label swap', () => {
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: openMenuLabel })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('navigation', { name: mobileNavLabel })).not.toBeInTheDocument()

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveAccessibleName(closeMenuLabel)
    const mobile = screen.getByRole('navigation', { name: mobileNavLabel })
    for (const link of navLinks) {
      expect(within(mobile).getByRole('link', { name: link.label })).toHaveAttribute(
        'href',
        link.href,
      )
    }
    expect(within(mobile).getByRole('link', { name: 'Contact' })).toBeInTheDocument()
    expect(within(mobile).getByRole('button', { name: ctaLabel })).toBeInTheDocument()

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('navigation', { name: mobileNavLabel })).not.toBeInTheDocument()
  })

  it('closes the mobile menu when a link is chosen', () => {
    render(<Navbar />)

    fireEvent.click(screen.getByRole('button', { name: openMenuLabel }))
    let mobile = screen.getByRole('navigation', { name: mobileNavLabel })
    fireEvent.click(within(mobile).getByRole('link', { name: 'Services' }))
    expect(screen.queryByRole('navigation', { name: mobileNavLabel })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: openMenuLabel }))
    mobile = screen.getByRole('navigation', { name: mobileNavLabel })
    fireEvent.click(within(mobile).getByRole('link', { name: 'Contact' }))
    expect(screen.queryByRole('navigation', { name: mobileNavLabel })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: openMenuLabel })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })
})
