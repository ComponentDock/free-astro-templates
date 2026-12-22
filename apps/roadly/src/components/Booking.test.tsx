import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Booking } from './Booking'

describe('Booking', () => {
  it('renders the heading, all five fields, and the search CTA', () => {
    render(<Booking />)
    expect(screen.getByRole('heading', { name: /Make your trip/i })).toBeInTheDocument()
    for (const label of [
      'Pick-up location',
      'Drop-off location',
      'Pick-up date',
      'Drop-off date',
      'Pick-up time',
    ]) {
      expect(screen.getByLabelText(label)).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: /Search Vehicle/i })).toBeInTheDocument()
    expect(screen.getByLabelText('Pick-up location')).toHaveAttribute(
      'placeholder',
      'City, Airport, Station, etc',
    )
    expect(screen.getByLabelText('Pick-up date')).toHaveAttribute('type', 'date')
    expect(screen.getByLabelText('Pick-up time')).toHaveAttribute('type', 'time')
  })

  it('submits the booking form without navigating', async () => {
    const user = userEvent.setup()
    render(<Booking />)
    await user.type(screen.getByLabelText('Pick-up location'), 'Manila')
    await user.click(screen.getByRole('button', { name: /Search Vehicle/i }))
    expect(screen.getByLabelText('Pick-up location')).toHaveValue('Manila')
  })
})
