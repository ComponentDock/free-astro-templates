import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import SubscribeForm from './SubscribeForm'

describe('SubscribeForm', () => {
  it('shows an error for an invalid email and a success message for a valid one', async () => {
    const user = userEvent.setup()
    render(<SubscribeForm />)

    const input = screen.getByRole('textbox', { name: 'Email address' })
    await user.type(input, 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument()
    expect(screen.queryByText(/Thanks for subscribing/i)).not.toBeInTheDocument()

    await user.clear(input)
    await user.type(input, 'hello@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText(/Thanks for subscribing/i)).toBeInTheDocument()
    expect(screen.queryByText(/Please enter a valid email address/i)).not.toBeInTheDocument()
    expect(input).toHaveValue('')
  })
})
