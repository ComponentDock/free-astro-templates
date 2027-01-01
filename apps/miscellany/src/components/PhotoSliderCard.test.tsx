import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import PhotoSliderCard from './PhotoSliderCard'
import { sliderCardLabel, sliderNextLabel, sliderPrevLabel } from '../data'

describe('PhotoSliderCard', () => {
  it('renders the carousel region with its first photo', () => {
    const { container } = render(<PhotoSliderCard />)
    expect(container.querySelector(`[aria-label="${sliderCardLabel}"]`)).not.toBeNull()
    expect(container.querySelector('img')!.getAttribute('alt')).toBe('Slide photo 1')
  })

  it('cycles photos with prev/next controls', async () => {
    const user = userEvent.setup()
    const { container } = render(<PhotoSliderCard />)
    const alt = () => container.querySelector('img')!.getAttribute('alt')

    await user.click(screen.getByRole('button', { name: sliderNextLabel }))
    expect(alt()).toBe('Slide photo 2')

    await user.click(screen.getByRole('button', { name: sliderPrevLabel }))
    expect(alt()).toBe('Slide photo 1')
  })

  it('wraps around from the last photo back to the first', async () => {
    const user = userEvent.setup()
    const { container } = render(<PhotoSliderCard />)
    const alt = () => container.querySelector('img')!.getAttribute('alt')

    // six photos: next five times reaches the last one
    const next = screen.getByRole('button', { name: sliderNextLabel })
    for (let i = 0; i < 5; i += 1) await user.click(next)
    expect(alt()).toBe('Slide photo 6')

    await user.click(next)
    expect(alt()).toBe('Slide photo 1')
  })

  it('wraps backwards from the first photo to the last', async () => {
    const user = userEvent.setup()
    const { container } = render(<PhotoSliderCard />)
    await user.click(screen.getByRole('button', { name: sliderPrevLabel }))
    expect(container.querySelector('img')!.getAttribute('alt')).toBe('Slide photo 6')
  })
})
