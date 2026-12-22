import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the first slide with its headline and both CTAs', () => {
    const { container } = render(<Hero />)
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Looking for the Right Vehicle Repair Service\?/,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Welcome to Fixly Auto Repair Shop')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Make An Appointment/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /See Services/i })).toHaveAttribute('href', '#services')
    expect(container.querySelector('section')!.getAttribute('style')).toContain(
      'fixly-hero-1/1920/1080',
    )
  })

  it('advances to the second slide on next', async () => {
    const user = userEvent.setup()
    const { container } = render(<Hero />)
    await user.click(screen.getByRole('button', { name: /Next slide/i }))
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Best Auto Repair Shop and Maintenance Services/,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Fixly Auto Repair Shop')).toBeInTheDocument()
    expect(container.querySelector('section')!.getAttribute('style')).toContain(
      'fixly-hero-2/1920/1080',
    )
  })

  it('wraps from the first slide backwards to the last slide', async () => {
    const user = userEvent.setup()
    const { container } = render(<Hero />)
    await user.click(screen.getByRole('button', { name: /Previous slide/i }))
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Best Auto Repair Shop and Maintenance Services/,
      }),
    ).toBeInTheDocument()
    expect(container.querySelector('section')!.getAttribute('style')).toContain(
      'fixly-hero-2/1920/1080',
    )
  })

  it('wraps from the last slide forwards to the first slide', async () => {
    const user = userEvent.setup()
    const { container } = render(<Hero />)
    await user.click(screen.getByRole('button', { name: /Next slide/i }))
    await user.click(screen.getByRole('button', { name: /Next slide/i }))
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Looking for the Right Vehicle Repair Service\?/,
      }),
    ).toBeInTheDocument()
    expect(container.querySelector('section')!.getAttribute('style')).toContain(
      'fixly-hero-1/1920/1080',
    )
  })

  it('steps back to the first slide from the second slide', async () => {
    const user = userEvent.setup()
    const { container } = render(<Hero />)
    await user.click(screen.getByRole('button', { name: /Next slide/i }))
    await user.click(screen.getByRole('button', { name: /Previous slide/i }))
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Looking for the Right Vehicle Repair Service\?/,
      }),
    ).toBeInTheDocument()
    expect(container.querySelector('section')!.getAttribute('style')).toContain(
      'fixly-hero-1/1920/1080',
    )
  })
})
