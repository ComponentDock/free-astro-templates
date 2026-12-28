import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HeroSlider from './HeroSlider'
import { heroSlides, heroTitle, nextSlideLabel, previousSlideLabel, readMoreLabel } from '../data'

/** The pagination chips carry `h-10 w-10`; the trailing total does not. */
function chip(label: string): HTMLElement {
  const match = screen.getAllByText(label).find((el) => el.classList.contains('h-10'))
  if (!match) throw new Error(`pagination chip ${label} not found`)
  return match
}

describe('HeroSlider', () => {
  it('renders slide 1 with the giant headline, CTA and 01/02 pagination', () => {
    render(<HeroSlider />)
    expect(screen.getByRole('heading', { name: heroTitle })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: new RegExp(readMoreLabel) })).toHaveAttribute(
      'href',
      '#latest-news',
    )
    const region = screen.getByRole('region', { name: 'Hero slides' })
    expect(region).toHaveAttribute('aria-roledescription', 'carousel')
    expect(chip('01')).toHaveClass('bg-magenta')
    expect(chip('02')).not.toHaveClass('bg-magenta')
    // the slide panel carries the active seed
    expect(document.querySelector('[data-slide="pixelpress-hero-1"]')).not.toBeNull()
  })

  it('advances forward and wraps around', async () => {
    const user = userEvent.setup()
    render(<HeroSlider />)

    await user.click(screen.getByRole('button', { name: nextSlideLabel }))
    expect(document.querySelector('[data-slide="pixelpress-hero-2"]')).not.toBeNull()
    expect(chip('02')).toHaveClass('bg-magenta')
    expect(chip('01')).not.toHaveClass('bg-magenta')

    await user.click(screen.getByRole('button', { name: nextSlideLabel }))
    expect(document.querySelector('[data-slide="pixelpress-hero-1"]')).not.toBeNull()
    expect(chip('01')).toHaveClass('bg-magenta')
  })

  it('wraps backwards from the first slide', async () => {
    const user = userEvent.setup()
    render(<HeroSlider />)

    await user.click(screen.getByRole('button', { name: previousSlideLabel }))
    expect(document.querySelector('[data-slide="pixelpress-hero-2"]')).not.toBeNull()

    await user.click(screen.getByRole('button', { name: previousSlideLabel }))
    expect(document.querySelector('[data-slide="pixelpress-hero-1"]')).not.toBeNull()
    expect(heroSlides).toHaveLength(2)
  })
})
