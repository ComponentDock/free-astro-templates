import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Navbar from './Navbar'

class Observer {
  static last: Observer | null = null
  callback: IntersectionObserverCallback
  observed: Element[] = []
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    Observer.last = this
  }
  observe(element: Element) {
    this.observed.push(element)
  }
  disconnect() {
    this.observed = []
  }
  unobserve() {}
  takeRecords() {
    return []
  }
  root = null
  rootMargin = ''
  thresholds = []
}

afterEach(() => {
  Observer.last = null
  vi.unstubAllGlobals()
})

function setScroll(scrollY: number) {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: scrollY })
  act(() => {
    window.dispatchEvent(new Event('scroll'))
  })
}

describe('Navbar', () => {
  it('renders the wordmark, nine links and the CTA', () => {
    render(<Navbar />)

    expect(screen.getByLabelText('Veranda home')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    for (const label of [
      'About',
      'Channels',
      'Discussions',
      'Events',
      'Members',
      'Membership',
      'Guidelines',
      'Blog',
      'Contact',
    ]) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'Join the Community' })).toBeInTheDocument()
  })

  it('solidifies with a shadow past 50 px', () => {
    render(<Navbar />)
    const header = screen.getByTestId('site-header')
    expect(header).not.toHaveClass('shadow-lg')

    setScroll(51)
    expect(header).toHaveClass('shadow-lg')

    setScroll(20)
    expect(header).not.toHaveClass('shadow-lg')
  })

  it('opens the disclosure below lg and closes it again', () => {
    render(<Navbar />)
    const toggle = screen.getByRole('button', { name: 'Open menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).toBeNull()

    fireEvent.click(toggle)
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    const mobileNav = screen.getByRole('navigation', { name: 'Mobile navigation' })
    expect(mobileNav).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Channels' })).toHaveLength(2)

    // a link in the panel closes it
    fireEvent.click(within(mobileNav).getByRole('link', { name: 'About' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).toBeNull()

    // so does the panel's full-width CTA
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    const reopened = screen.getByRole('navigation', { name: 'Mobile navigation' })
    fireEvent.click(within(reopened).getByRole('link', { name: 'Join the Community' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).toBeNull()
  })

  it('closes the disclosure on Escape but not on other keys', () => {
    render(<Navbar />)
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))

    fireEvent.keyDown(window, { key: 'a' })
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).toBeNull()
  })

  it('marks the band in view with the active style', () => {
    vi.stubGlobal('IntersectionObserver', Observer)
    render(<Navbar />)

    const channels = screen.getByRole('link', { name: 'Channels' })
    expect(channels).not.toHaveClass('nav-active')
    expect(channels).not.toHaveAttribute('aria-current')

    act(() => {
      Observer.last?.callback(
        [
          {
            isIntersecting: true,
            target: { id: 'channels' },
          } as unknown as IntersectionObserverEntry,
        ],
        Observer.last as unknown as IntersectionObserver,
      )
    })

    expect(channels).toHaveClass('nav-active')
    expect(channels).toHaveAttribute('aria-current', 'page')
    // the label without a spy id never takes the active style
    expect(screen.getByRole('link', { name: 'Membership' })).not.toHaveClass('nav-active')
  })
})
