import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Chrome from './Chrome'

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
  Object.defineProperty(document, 'readyState', { configurable: true, value: 'complete' })
})

function setScroll(scrollY: number, scrollHeight = 2000) {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: scrollY })
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: scrollHeight,
  })
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: 1000 })
  act(() => {
    window.dispatchEvent(new Event('scroll'))
  })
}

describe('Chrome', () => {
  it('is zero at the top and tracks the scrolled ratio', () => {
    render(<Chrome />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')

    setScroll(500)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50')
    expect(screen.getByRole('progressbar')).toHaveStyle({ width: '50%' })

    setScroll(2000)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100')
  })

  it('stays at zero on a page shorter than the viewport', () => {
    render(<Chrome />)
    setScroll(100, 900)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')
  })

  it('renders no preloader once the document is already complete', () => {
    Object.defineProperty(document, 'readyState', { configurable: true, value: 'complete' })
    render(<Chrome />)
    expect(screen.queryByTestId('preloader')).toBeNull()
  })

  it('covers the page while loading and leaves on load', () => {
    Object.defineProperty(document, 'readyState', { configurable: true, value: 'loading' })
    render(<Chrome />)
    expect(screen.getByTestId('preloader')).toBeInTheDocument()

    Object.defineProperty(document, 'readyState', { configurable: true, value: 'complete' })
    act(() => {
      window.dispatchEvent(new Event('load'))
    })
    expect(screen.queryByTestId('preloader')).toBeNull()
  })

  it('appears past 300 px and scrolls home when activated', () => {
    const scrollTo = vi.fn()
    Object.defineProperty(window, 'scrollTo', { configurable: true, value: scrollTo })
    render(<Chrome />)

    const button = screen.getByRole('button', { name: 'Back to top' })
    expect(button).toHaveClass('opacity-0', 'pointer-events-none')

    setScroll(301)
    expect(button).toHaveClass('opacity-100')

    fireEvent.click(button)
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })

    setScroll(120)
    expect(button).toHaveClass('opacity-0')
  })

  it('shows the mobile action bar until the cookie strip arrives, then hides it', () => {
    vi.useFakeTimers()
    render(<Chrome />)

    expect(screen.getByTestId('mobile-cta')).toBeInTheDocument()
    expect(screen.queryByRole('dialog', { name: 'Cookie notice' })).toBeNull()

    act(() => {
      vi.advanceTimersByTime(1500)
    })
    expect(screen.getByRole('dialog', { name: 'Cookie notice' })).toBeInTheDocument()
    expect(screen.queryByTestId('mobile-cta')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Decline' }))

    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(screen.queryByRole('dialog', { name: 'Cookie notice' })).toBeNull()
    expect(screen.getByTestId('mobile-cta')).toBeInTheDocument()
  })

  it('also leaves when accepted', () => {
    vi.useFakeTimers()
    render(<Chrome />)

    act(() => {
      vi.advanceTimersByTime(1500)
    })
    fireEvent.click(screen.getByRole('button', { name: 'Accept All' }))
    expect(screen.queryByRole('dialog', { name: 'Cookie notice' })).toBeNull()
  })
})
