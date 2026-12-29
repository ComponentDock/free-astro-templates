import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import HeroSlider from './HeroSlider'
import { heroLabel, heroSlides, nextSlideLabel, previousSlideLabel } from '../data'

describe('HeroSlider', () => {
  it('renders the first slide active with chip, title and byline', () => {
    const { container } = render(<HeroSlider />)

    expect(screen.getByRole('region', { name: heroLabel })).toBeInTheDocument()
    const first = heroSlides[0]!
    expect(screen.getByText(first.title)).toBeInTheDocument()
    expect(screen.getByText(first.chipLabel)).toBeInTheDocument()
    expect(screen.getByText(new RegExp(first.author.replace('By ', '')))).toBeInTheDocument()
    expect(screen.getByRole('button', { name: previousSlideLabel })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: nextSlideLabel })).toBeInTheDocument()

    const slides = container.querySelectorAll('section > div')
    expect(slides).toHaveLength(heroSlides.length)
    expect(slides[0]!.className).toContain('block')
    expect(slides[1]!.className).toContain('hidden')
  })

  it('cycles forward with wrap-around via the circular controls', () => {
    const { container } = render(<HeroSlider />)
    const slides = container.querySelectorAll('section > div')

    fireEvent.click(screen.getByRole('button', { name: nextSlideLabel }))
    expect(slides[0]!.className).toContain('hidden')
    expect(slides[1]!.className).toContain('block')

    fireEvent.click(screen.getByRole('button', { name: nextSlideLabel }))
    expect(slides[0]!.className).toContain('block')
    expect(slides[1]!.className).toContain('hidden')
  })

  it('cycles backward with wrap-around', () => {
    const { container } = render(<HeroSlider />)
    const slides = container.querySelectorAll('section > div')

    fireEvent.click(screen.getByRole('button', { name: previousSlideLabel }))
    expect(slides[0]!.className).toContain('hidden')
    expect(slides[1]!.className).toContain('block')
  })

  it('renders one photo per slide with the dark overlay', () => {
    const { container } = render(<HeroSlider />)
    const images = container.querySelectorAll('img')
    // two slides, each with a photo and an author avatar
    expect(images).toHaveLength(heroSlides.length * 2)
    heroSlides.forEach((slide, i) => {
      expect(images[i * 2]!.getAttribute('src')).toContain(`seed/${slide.seed}/`)
      expect(images[i * 2 + 1]!.getAttribute('src')).toContain(`seed/${slide.seed}-avatar/`)
    })
    expect(container.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThan(0)
  })
})
