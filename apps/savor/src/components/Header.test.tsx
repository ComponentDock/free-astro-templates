import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Header from './Header'
import {
  aboutBlurb,
  brandName,
  closeMenuLabel,
  dropdownToggleLabel,
  menuToggleLabel,
  mobileMenuLabel,
  mobilePagesHref,
  navLinks,
  pagesDropdown,
  pagesDropdownLabel,
  primaryNavLabel,
  searchLabel,
  searchPlaceholder,
  socialLabels,
  socialLinks,
  subscribeButtonLabel,
} from '../data'

describe('Header', () => {
  it('shows the hamburger, nav, search, subscribe button, wordmark and social icons', () => {
    render(<Header />)

    expect(screen.getByRole('button', { name: menuToggleLabel })).toBeInTheDocument()
    const primaryNav = screen.getByRole('navigation', { name: primaryNavLabel })
    navLinks.forEach((link) => {
      expect(within(primaryNav).getByRole('link', { name: link.label })).toHaveAttribute(
        'href',
        link.href,
      )
    })
    expect(
      within(primaryNav).getByRole('button', { name: dropdownToggleLabel }),
    ).toBeInTheDocument()
    expect(screen.getByRole('search')).toBeInTheDocument()
    expect(screen.getByPlaceholderText(searchPlaceholder)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: searchLabel })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: subscribeButtonLabel })).toHaveAttribute(
      'href',
      '#subscribe',
    )

    expect(screen.getByRole('heading', { level: 1, name: brandName })).toBeInTheDocument()
    socialLinks.forEach((name) => {
      expect(screen.getByRole('link', { name: socialLabels[name] })).toBeInTheDocument()
    })
  })

  it('opens and closes the Pages dropdown', () => {
    render(<Header />)

    const toggle = screen.getByRole('button', { name: dropdownToggleLabel })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    pagesDropdown.forEach((item) => {
      expect(screen.getByRole('link', { name: item.label })).toHaveAttribute('href', item.href)
    })

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: pagesDropdown[0]!.label })).not.toBeInTheDocument()
  })

  it('does not navigate when the search form is submitted', () => {
    render(<Header />)
    fireEvent.submit(screen.getByRole('search'))
    expect(screen.getByPlaceholderText(searchPlaceholder)).toBeInTheDocument()
  })

  it('opens the mobile menu and closes it with the close control', () => {
    render(<Header />)

    fireEvent.click(screen.getByRole('button', { name: menuToggleLabel }))
    const mobileNav = screen.getByRole('navigation', { name: mobileMenuLabel })
    expect(mobileNav).toBeInTheDocument()
    expect(within(mobileNav).getByText(aboutBlurb)).toBeInTheDocument()
    expect(within(mobileNav).getByText(brandName)).toBeInTheDocument()
    // five nav links: the four navLinks plus the Pages entry
    navLinks.forEach((link) => {
      expect(within(mobileNav).getByRole('link', { name: link.label })).toHaveAttribute(
        'href',
        link.href,
      )
    })
    expect(within(mobileNav).getByRole('link', { name: pagesDropdownLabel })).toHaveAttribute(
      'href',
      mobilePagesHref,
    )
    socialLinks.forEach((name) => {
      expect(within(mobileNav).getByRole('link', { name: socialLabels[name] })).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: closeMenuLabel }))
    expect(screen.queryByRole('navigation', { name: mobileMenuLabel })).not.toBeInTheDocument()
  })

  it('closes the mobile menu when a nav link or the subscribe action is chosen', () => {
    render(<Header />)

    fireEvent.click(screen.getByRole('button', { name: menuToggleLabel }))
    const mobileNav = screen.getByRole('navigation', { name: mobileMenuLabel })
    fireEvent.click(within(mobileNav).getByRole('link', { name: navLinks[0]!.label }))
    expect(screen.queryByRole('navigation', { name: mobileMenuLabel })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: menuToggleLabel }))
    const reopened = screen.getByRole('navigation', { name: mobileMenuLabel })
    fireEvent.click(within(reopened).getByRole('link', { name: subscribeButtonLabel }))
    expect(screen.queryByRole('navigation', { name: mobileMenuLabel })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: menuToggleLabel }))
    const third = screen.getByRole('navigation', { name: mobileMenuLabel })
    fireEvent.click(within(third).getByRole('link', { name: pagesDropdownLabel }))
    expect(screen.queryByRole('navigation', { name: mobileMenuLabel })).not.toBeInTheDocument()
  })

  it('renders the Menu glyph closed and the X glyph open', () => {
    const { container } = render(<Header />)
    const toggle = screen.getByRole('button', { name: menuToggleLabel })
    // socials (logo row) + burger + dropdown chevron + search = 6 + 1 + 1 + 1
    expect(container.querySelectorAll('svg')).toHaveLength(socialLinks.length + 3)
    fireEvent.click(toggle)
    // + X + the mobile menu's six social glyphs
    expect(container.querySelectorAll('svg')).toHaveLength(socialLinks.length * 2 + 4)
  })
})
