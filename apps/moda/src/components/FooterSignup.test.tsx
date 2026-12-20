import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FooterSignup } from './FooterSignup'

describe('FooterSignup', () => {
  it('renders the mini newsletter block with 15% off copy and a Subscribe control', () => {
    render(<FooterSignup />)
    expect(screen.getByText('Join Our Newsletter')).toBeInTheDocument()
    expect(screen.getByText(/Get 15% off your first order/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
  })

  it('validates the mini newsletter email and shows a success state', async () => {
    const user = userEvent.setup()
    render(<FooterSignup />)
    const input = screen.getByRole('textbox', { name: 'Footer email address' })
    await user.type(input, 'nope')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument()
    await user.clear(input)
    await user.type(input, 'fan@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText(/Thanks for subscribing/i)).toBeInTheDocument()
    expect(screen.queryByRole('textbox', { name: 'Footer email address' })).not.toBeInTheDocument()
  })
})
