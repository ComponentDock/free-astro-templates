import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HeroSlider } from './HeroSlider'
import { heroIntervalMs, heroSlides, slideLabel } from '../data'

describe('HeroSlider', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the first slide with its photo, category tag and headline', () => {
    const { container } = render(<HeroSlider />)

    const section = screen.getByRole('region', { name: 'Featured slides' })
    expect(section).toBeInTheDocument()

    const first = heroSlides[0]!
    expect(screen.getByText(first.category)).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: first.headline })).toBeInTheDocument()
    const image = screen.getByRole('img')
    expect(image).toHaveAttribute('alt', first.headline)
    expect(image.getAttribute('src')).toContain(first.seed)
    expect(container.querySelector('section')).toHaveClass('lg:w-[44%]', 'lg:sticky')
  })

  it('switches slides via the indicator dots', async () => {
    const user = userEvent.setup()
    render(<HeroSlider />)

    const second = heroSlides[1]!
    expect(
      screen.queryByRole('heading', { level: 1, name: second.headline }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: slideLabel(2) }))
    expect(screen.getByRole('heading', { level: 1, name: second.headline })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: slideLabel(2) })).toHaveAttribute(
      'aria-current',
      'true',
    )
    expect(screen.getByRole('button', { name: slideLabel(1) })).toHaveAttribute(
      'aria-current',
      'false',
    )
    expect(screen.getByRole('img')).toHaveAttribute('alt', second.headline)
  })

  it('auto-advances to the next slide on the interval and wraps around', () => {
    vi.useFakeTimers()
    render(<HeroSlider />)

    const first = heroSlides[0]!
    const second = heroSlides[1]!

    act(() => {
      vi.advanceTimersByTime(heroIntervalMs)
    })
    expect(screen.getByRole('heading', { level: 1, name: second.headline })).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(heroIntervalMs)
    })
    expect(screen.getByRole('heading', { level: 1, name: first.headline })).toBeInTheDocument()
  })
})
