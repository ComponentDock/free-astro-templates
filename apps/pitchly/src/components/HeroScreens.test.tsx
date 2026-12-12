import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HeroScreens from './HeroScreens'

describe('HeroScreens island', () => {
  it('renders the first screen preview with the controls', () => {
    render(<HeroScreens />)

    expect(screen.getByRole('img', { name: 'Pitchly app screen 1' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to screen 1' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Previous screen' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next screen' })).toBeInTheDocument()
  })

  it('navigates between the screen previews with the arrows and dots', async () => {
    const user = userEvent.setup()
    render(<HeroScreens />)

    await user.click(screen.getByRole('button', { name: 'Next screen' }))
    expect(screen.getByRole('img', { name: 'Pitchly app screen 2' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Previous screen' }))
    expect(screen.getByRole('img', { name: 'Pitchly app screen 1' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Go to screen 5' }))
    expect(screen.getByRole('img', { name: 'Pitchly app screen 5' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to screen 5' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('wraps from the last screen back to the first and vice versa', async () => {
    const user = userEvent.setup()
    render(<HeroScreens />)

    await user.click(screen.getByRole('button', { name: 'Previous screen' }))
    expect(screen.getByRole('img', { name: 'Pitchly app screen 5' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Next screen' }))
    expect(screen.getByRole('img', { name: 'Pitchly app screen 1' })).toBeInTheDocument()
  })
})
