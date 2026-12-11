import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HeroSlider from './HeroSlider'

describe('HeroSlider island', () => {
  it('renders the first slide with its headline and CTAs', () => {
    render(<HeroSlider />)
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent('We Love Pets')
    expect(screen.getByRole('link', { name: 'Get Started' })).toHaveAttribute('href', '#about')
    expect(screen.getByRole('link', { name: 'Download' })).toHaveAttribute('href', '#breeds')
    expect(screen.getByLabelText('Go to slide 1')).toHaveAttribute('aria-current', 'true')
  })

  it('moves to the second slide with the next control and back with the previous', async () => {
    const user = userEvent.setup()
    render(<HeroSlider />)

    await user.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(screen.getAllByRole('heading', { level: 1 })[0]).toHaveTextContent('Care for dogs')
    expect(screen.getByLabelText('Go to slide 2')).toHaveAttribute('aria-current', 'true')

    await user.click(screen.getByRole('button', { name: 'Previous slide' }))
    expect(screen.getAllByRole('heading', { level: 1 })[0]).toHaveTextContent('We Love Pets')
    expect(screen.getByLabelText('Go to slide 1')).toHaveAttribute('aria-current', 'true')
  })

  it('clamps navigation at both ends of the slider', async () => {
    const user = userEvent.setup()
    render(<HeroSlider />)

    // Prev on the first slide stays on the first slide.
    await user.click(screen.getByRole('button', { name: 'Previous slide' }))
    expect(screen.getAllByRole('heading', { level: 1 })[0]).toHaveTextContent('We Love Pets')

    // Next on the last slide stays on the last slide.
    await user.click(screen.getByRole('button', { name: 'Next slide' }))
    await user.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(screen.getAllByRole('heading', { level: 1 })[0]).toHaveTextContent('Care for dogs')
  })

  it('jumps to a slide directly with its dot indicator', async () => {
    const user = userEvent.setup()
    render(<HeroSlider />)

    await user.click(screen.getByLabelText('Go to slide 2'))
    expect(screen.getAllByRole('heading', { level: 1 })[0]).toHaveTextContent('Care for dogs')

    await user.click(screen.getByLabelText('Go to slide 1'))
    expect(screen.getAllByRole('heading', { level: 1 })[0]).toHaveTextContent('We Love Pets')
  })
})
