import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import FeaturedSlider from './FeaturedSlider'
import { featuredSlides, nextSlideLabel, prevSlideLabel, sliderAutoplayMs } from '../data'

function activeSlideTitle(container: HTMLElement): string | null {
  return container.querySelector('[data-active="true"]')?.textContent ?? null
}

describe('FeaturedSlider', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders all five slides with titles and meta, the first one active', () => {
    const { container } = render(<FeaturedSlider />)
    for (const slide of featuredSlides) {
      expect(screen.getByText(slide.title)).toBeInTheDocument()
    }
    // All slides share the same meta line.
    expect(screen.getAllByText(featuredSlides[0]!.meta)).toHaveLength(featuredSlides.length)
    expect(activeSlideTitle(container)).toContain(featuredSlides[0]!.title)
    expect(container.querySelectorAll('[data-active="false"]')).toHaveLength(
      featuredSlides.length - 1,
    )
  })

  it('advances with the next button and wraps around with prev', async () => {
    const user = userEvent.setup()
    const { container } = render(<FeaturedSlider />)

    await user.click(screen.getByRole('button', { name: nextSlideLabel }))
    expect(activeSlideTitle(container)).toContain(featuredSlides[1]!.title)

    await user.click(screen.getByRole('button', { name: prevSlideLabel }))
    expect(activeSlideTitle(container)).toContain(featuredSlides[0]!.title)

    // Prev on the first slide wraps to the last one.
    await user.click(screen.getByRole('button', { name: prevSlideLabel }))
    expect(activeSlideTitle(container)).toContain(featuredSlides[featuredSlides.length - 1]!.title)
  })

  it('auto-advances to the next slide after the autoplay interval', () => {
    vi.useFakeTimers()
    const { container } = render(<FeaturedSlider />)

    act(() => {
      vi.advanceTimersByTime(sliderAutoplayMs)
    })

    expect(activeSlideTitle(container)).toContain(featuredSlides[1]!.title)
  })
})
