import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { Navbar } from './Navbar'

describe('Navbar', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark')
    window.localStorage.clear()
    // jsdom reports scrollY 0 forever; pin it for the scroll-state test.
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true })
  })

  afterEach(() => {
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true })
  })

  it('shows the site name, section links, phone, CTA and dark toggle', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Freightly home' })).toBeInTheDocument()
    for (const label of ['Services', 'Why Us', 'Calculator', 'Testimonials', 'Contact']) {
      // Desktop + mobile drawer copies
      expect(screen.getAllByRole('link', { name: label }).length).toBeGreaterThan(0)
    }
    const phones = screen.getAllByRole('link', { name: /1-800-SWIFT-GO/ })
    expect(phones.length).toBeGreaterThan(0)
    for (const phone of phones) expect(phone).toHaveAttribute('href', 'tel:+180****3846')
    expect(screen.getAllByRole('link', { name: 'Get a Quote' }).length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
  })

  it('toggles the dark class on the document root and persists the choice', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem('freightly-dark')).toBe('1')

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('freightly-dark')).toBe('0')
  })

  it('restores the saved dark preference on first render', () => {
    window.localStorage.setItem('freightly-dark', '1')
    render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Open menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    const mobileMenu = document.getElementById('mobile-menu')!
    await user.click(within(mobileMenu).getByRole('link', { name: 'Testimonials' }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu from the Get a Quote CTA', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Open menu' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    const mobileMenu = document.getElementById('mobile-menu')!
    await user.click(within(mobileMenu).getAllByRole('link', { name: 'Get a Quote' })[0]!)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('flips the header chrome once scrolled past 8 pixels', () => {
    render(<Navbar />)

    const header = document.querySelector('header')!
    expect(header.className).toContain('border-transparent')
    expect(header.className).not.toContain('backdrop-blur-sm')

    Object.defineProperty(window, 'scrollY', { value: 12, configurable: true, writable: true })
    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })

    expect(header.className).toContain('backdrop-blur-sm')
    expect(header.className).not.toContain('border-transparent')
  })
})
