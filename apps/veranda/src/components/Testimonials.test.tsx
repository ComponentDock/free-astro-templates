import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockMatchMedia, resetMatchMedia } from '../test/media'
import Testimonials from './Testimonials'

function setViewport(width: number) {
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width })
  act(() => {
    window.dispatchEvent(new Event('resize'))
  })
}

function track() {
  return document.querySelector('[data-testid="carousel"] ul') as HTMLElement
}

function activeDot(): string | null {
  const current = document.querySelector('[data-testid="carousel"] [aria-current="true"]')
  return current === null ? null : current.getAttribute('aria-label')
}

beforeEach(() => {
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1024 })
  mockMatchMedia(false)
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  resetMatchMedia()
})

describe('Testimonials', () => {
  it('renders the band head, three slides with stars and the initial disc', () => {
    render(<Testimonials />)

    expect(screen.getByRole('heading', { name: /Small enough to be known/ })).toBeInTheDocument()
    expect(screen.getByText('Why people stay')).toBeInTheDocument()
    expect(screen.getAllByRole('img', { name: 'Five out of five stars' })).toHaveLength(3)

    for (const name of ['Dan Whitfield', 'Nadia Ferreira', 'Marcus Hale']) {
      expect(screen.getByText(name)).toBeInTheDocument()
    }
    expect(screen.getByText('Engineering lead, Northgate')).toBeInTheDocument()
    expect(screen.getByText('Founder, Hale & Co')).toBeInTheDocument()
  })

  it('shows all three at desktop width with one dot and no arrows', () => {
    render(<Testimonials />)

    expect(track().style.transform).toBe('translateX(-0%)')
    expect(screen.queryByRole('button', { name: 'Next testimonials' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Previous testimonials' })).toBeNull()
    expect(activeDot()).toBe('Go to testimonial page 1')
    expect(screen.queryByRole('button', { name: 'Go to testimonial page 2' })).toBeNull()
  })

  it('pages with arrows and dots below the desktop breakpoint', () => {
    render(<Testimonials />)
    setViewport(500)

    const next = screen.getByRole('button', { name: 'Next testimonials' })
    const previous = screen.getByRole('button', { name: 'Previous testimonials' })

    fireEvent.click(next)
    expect(track().style.transform).toBe('translateX(-100%)')
    expect(activeDot()).toBe('Go to testimonial page 2')

    // wraps forward past the last page
    fireEvent.click(next)
    fireEvent.click(next)
    expect(activeDot()).toBe('Go to testimonial page 1')

    // wraps backward from the first page
    fireEvent.click(previous)
    expect(track().style.transform).toBe('translateX(-200%)')
    expect(activeDot()).toBe('Go to testimonial page 3')

    // a dot jumps straight to its page
    fireEvent.click(screen.getByRole('button', { name: 'Go to testimonial page 2' }))
    expect(track().style.transform).toBe('translateX(-100%)')
    expect(screen.getByRole('button', { name: 'Go to testimonial page 1' })).not.toHaveAttribute(
      'aria-current',
    )

    // two cards per view at tablet width means two pages, starting over
    setViewport(800)
    expect(activeDot()).toBe('Go to testimonial page 1')
    expect(screen.getByRole('button', { name: 'Go to testimonial page 2' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Go to testimonial page 3' })).toBeNull()
    expect(track().style.transform).toBe('translateX(-0%)')
  })

  it('advances every five seconds and pauses while hovered', () => {
    vi.useFakeTimers()
    render(<Testimonials />)
    setViewport(500)

    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(track().style.transform).toBe('translateX(-100%)')

    fireEvent.mouseEnter(screen.getByTestId('carousel'))
    act(() => {
      vi.advanceTimersByTime(15_000)
    })
    expect(track().style.transform).toBe('translateX(-100%)')

    fireEvent.mouseLeave(screen.getByTestId('carousel'))
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(track().style.transform).toBe('translateX(-200%)')
  })

  it('never autoplays under reduced motion', () => {
    mockMatchMedia(true)
    vi.useFakeTimers()
    render(<Testimonials />)
    setViewport(500)

    act(() => {
      vi.advanceTimersByTime(30_000)
    })
    expect(track().style.transform).toBe('translateX(-0%)')
    expect(activeDot()).toBe('Go to testimonial page 1')
  })
})
