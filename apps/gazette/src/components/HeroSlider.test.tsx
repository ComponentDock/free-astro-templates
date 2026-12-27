import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { HeroSlider } from './HeroSlider'
import { heroSlides } from '../data'

describe('HeroSlider', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the first slide with chip, meta, headline and excerpt', () => {
    render(<HeroSlider />)
    const first = heroSlides[0]!
    expect(screen.getAllByText(first.category).length).toBeGreaterThan(0)
    expect(screen.getAllByText(first.date).length).toBeGreaterThan(0)
    expect(screen.getByText(first.title)).toBeInTheDocument()
    expect(screen.getByText(first.excerpt)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to slide 1' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('auto-advances to the next slide after the interval', () => {
    render(<HeroSlider />)
    const second = heroSlides[1]!
    expect(screen.queryByText(second.title)).not.toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(screen.getByText(second.title)).toBeInTheDocument()
  })

  it('wraps around when advancing past the last slide', () => {
    render(<HeroSlider />)
    fireEvent.click(screen.getByRole('button', { name: 'Go to slide 3' }))
    expect(screen.getByText(heroSlides[2]!.title)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(screen.getByText(heroSlides[0]!.title)).toBeInTheDocument()
  })

  it('goes to a previous slide and wraps backwards', () => {
    render(<HeroSlider />)
    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }))
    expect(screen.getByText(heroSlides[2]!.title)).toBeInTheDocument()
  })

  it('jumps to a slide via the dots', () => {
    render(<HeroSlider />)
    const dot = screen.getByRole('button', { name: 'Go to slide 2' })
    fireEvent.click(dot)
    expect(dot).toHaveAttribute('aria-current', 'true')
    expect(screen.getByText(heroSlides[1]!.title)).toBeInTheDocument()
  })

  it('clears the autoplay interval on unmount', () => {
    const clearIntervalSpy = vi.spyOn(window, 'clearInterval')
    const { unmount } = render(<HeroSlider />)
    unmount()
    expect(clearIntervalSpy).toHaveBeenCalled()
    clearIntervalSpy.mockRestore()
  })
})
