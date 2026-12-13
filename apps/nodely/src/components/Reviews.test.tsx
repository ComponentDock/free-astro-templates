import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Reviews from './Reviews'

describe('Reviews island', () => {
  it('renders the first quote with its attribution', () => {
    render(<Reviews />)

    expect(screen.queryByText(/Nodely paid for itself in the first month/)).not.toBeInTheDocument()
    const figure = screen.getByRole('figure', { name: 'Mitchel Jeferson' })
    expect(figure.textContent).toMatch(/CEO of softking/)
    expect(figure.textContent).toMatch(/With efficiency to unlock more opportunities/)
  })

  it('navigates between reviews with the arrows and dots', async () => {
    const user = userEvent.setup()
    render(<Reviews />)

    expect(screen.getAllByRole('figure')).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Go to review 1' })).toHaveAttribute(
      'aria-current',
      'true',
    )

    await user.click(screen.getByRole('button', { name: 'Next review' }))
    expect(screen.getByRole('figure', { name: 'Olivia Bennett' }).textContent).toMatch(
      /Nodely paid for itself in the first month/,
    )
    expect(screen.getByRole('button', { name: 'Go to review 2' })).toHaveAttribute(
      'aria-current',
      'true',
    )

    await user.click(screen.getByRole('button', { name: 'Previous review' }))
    expect(screen.getByRole('figure', { name: 'Mitchel Jeferson' }).textContent).toMatch(
      /With efficiency to unlock more opportunities/,
    )

    await user.click(screen.getByRole('button', { name: 'Go to review 3' }))
    expect(screen.getByRole('figure', { name: 'Daniel Reyes' }).textContent).toMatch(
      /The cleanest onboarding we have ever shipped/,
    )

    // Wrap-around: from review 3, "previous" moves back to review 2.
    await user.click(screen.getByRole('button', { name: 'Previous review' }))
    expect(screen.getByRole('figure', { name: 'Olivia Bennett' })).toBeInTheDocument()
    expect(screen.getAllByRole('figure')).toHaveLength(1)
  })
})
