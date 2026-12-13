import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mockMatchMedia, resetMatchMedia } from '../test/media'
import Hero from './Hero'

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  resetMatchMedia()
})

describe('Hero', () => {
  it('renders the badge, the two-line headline, controls, stats and photo', () => {
    mockMatchMedia(false)
    render(<Hero />)

    expect(screen.getByText('14,000 builders, one front porch')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Every good idea starts')
    expect(screen.getByTestId('hero-phrase')).toHaveTextContent('as a conversation')

    expect(screen.getByRole('link', { name: /Join the Community/ })).toHaveAttribute(
      'href',
      '#pricing',
    )
    expect(screen.getByRole('link', { name: 'Browse Discussions' })).toHaveAttribute(
      'href',
      '#discussions',
    )
    expect(screen.getByRole('button', { name: /Watch Demo/ })).toBeInTheDocument()

    for (const value of ['14.2k', '38', '1.4k', '92%']) {
      expect(screen.getByText(value)).toBeInTheDocument()
    }

    const photo = screen.getByRole('img')
    expect(photo).toHaveAttribute('src', 'https://picsum.photos/seed/veranda-1/1600/900')
    expect(photo.getAttribute('alt')).toContain('problem together')
  })

  it('cycles the three phrases every three seconds and wraps', () => {
    mockMatchMedia(false)
    vi.useFakeTimers()
    render(<Hero />)

    act(() => {
      vi.advanceTimersByTime(3000)
    })
    expect(screen.getByTestId('hero-phrase')).toHaveTextContent('as a half-formed question')

    act(() => {
      vi.advanceTimersByTime(3000)
    })
    expect(screen.getByTestId('hero-phrase')).toHaveTextContent("with someone else's reply")

    act(() => {
      vi.advanceTimersByTime(3000)
    })
    expect(screen.getByTestId('hero-phrase')).toHaveTextContent('as a conversation')
  })

  it('keeps the first phrase under reduced motion', () => {
    mockMatchMedia(true)
    vi.useFakeTimers()
    render(<Hero />)

    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(screen.getByTestId('hero-phrase')).toHaveTextContent('as a conversation')
  })

  it('drifts the two blobs with the scroll on top of their float animation', () => {
    mockMatchMedia(false)
    render(<Hero />)

    const blobA = document.querySelector('[data-parallax="0.15"]') as HTMLElement
    const blobB = document.querySelector('[data-parallax="-0.1"]') as HTMLElement
    expect(blobA).toHaveClass('animate-hero-float')
    expect(blobB).toHaveClass('animate-hero-float-reverse')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 200 })
    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })

    expect(blobA.style.transform).toBe('translateY(30px)')
    expect(blobB.style.transform).toBe('translateY(-20px)')
  })

  it('opens the demo modal from Watch Demo and closes it on the close control', () => {
    mockMatchMedia(false)
    render(<Hero />)

    expect(screen.queryByRole('dialog', { name: 'Veranda tour' })).toBeNull()
    // no third-party request before the visitor asks for it
    expect(document.querySelector('iframe')).toBeNull()

    const trigger = screen.getByRole('button', { name: /Watch Demo/ })
    fireEvent.click(trigger)

    const dialog = screen.getByRole('dialog', { name: 'Veranda tour' })
    expect(dialog).toBeInTheDocument()
    expect(screen.getByTitle('Veranda tour')).toHaveAttribute(
      'src',
      expect.stringContaining('youtube-nocookie.com/embed/'),
    )
    expect(screen.getByRole('button', { name: 'Close video' })).toHaveFocus()

    // a click inside the dialog does not dismiss it
    fireEvent.click(dialog)
    expect(screen.getByRole('dialog', { name: 'Veranda tour' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Close video' }))
    expect(screen.queryByRole('dialog', { name: 'Veranda tour' })).toBeNull()
    expect(trigger).toHaveFocus()
  })

  it('closes the modal on a backdrop click and on Escape, but not on other keys', () => {
    mockMatchMedia(false)
    render(<Hero />)

    const trigger = screen.getByRole('button', { name: /Watch Demo/ })
    fireEvent.click(trigger)
    fireEvent.click(screen.getByTestId('video-backdrop'))
    expect(screen.queryByRole('dialog', { name: 'Veranda tour' })).toBeNull()

    fireEvent.click(trigger)
    fireEvent.keyDown(document, { key: 'q' })
    expect(screen.getByRole('dialog', { name: 'Veranda tour' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog', { name: 'Veranda tour' })).toBeNull()
    expect(trigger).toHaveFocus()
  })
})
