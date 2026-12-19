import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Calculator } from './Calculator'

describe('Calculator', () => {
  it('offers the eight reference destinations and the four speed options', () => {
    render(<Calculator />)

    const select = screen.getByLabelText('Destination')
    const options = Array.from(select.querySelectorAll('option')).map(
      (option) => option.textContent,
    )
    expect(options).toEqual([
      'Select destination',
      'New York, USA',
      'Los Angeles, USA',
      'London, UK',
      'Frankfurt, Germany',
      'Shanghai, China',
      'Singapore',
      'Sydney, Australia',
      'Dubai, UAE',
    ])

    expect(screen.getByLabelText(/Economy/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Standard/)).toBeChecked()
    expect(screen.getByLabelText(/Express/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Same Day/)).toBeInTheDocument()
    expect(screen.getByText('Most Popular')).toBeInTheDocument()
    expect(screen.getByText('7–10 days')).toBeInTheDocument()
    expect(screen.getByText('3–5 days')).toBeInTheDocument()
    expect(screen.getByText('1–2 days')).toBeInTheDocument()
    expect(screen.getByText('Today')).toBeInTheDocument()
  })

  it('shows no estimate when submitting without a destination', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.click(screen.getByRole('button', { name: /Calculate Shipping Cost/ }))

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.queryByText('Estimated Total')).not.toBeInTheDocument()
  })

  it('estimates the selected speed once a destination is chosen', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.selectOptions(screen.getByLabelText('Destination'), 'London, UK')
    await user.click(screen.getByRole('button', { name: /Calculate Shipping Cost/ }))

    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('Estimated Total')
    // baseRate 120 × Standard 1.6
    expect(status).toHaveTextContent('$192.00')
    expect(status).toHaveTextContent('No hidden fees')
  })

  it('re-estimates when the speed changes', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.selectOptions(screen.getByLabelText('Destination'), 'Sydney, Australia')

    await user.click(screen.getByLabelText(/Economy/))
    await user.click(screen.getByRole('button', { name: /Calculate Shipping Cost/ }))
    expect(screen.getByRole('status')).toHaveTextContent('$120.00')

    await user.click(screen.getByLabelText(/Express/))
    await user.click(screen.getByRole('button', { name: /Calculate Shipping Cost/ }))
    expect(screen.getByRole('status')).toHaveTextContent('$288.00')

    await user.click(screen.getByLabelText(/Same Day/))
    await user.click(screen.getByRole('button', { name: /Calculate Shipping Cost/ }))
    expect(screen.getByRole('status')).toHaveTextContent('$384.00')
  })
})
