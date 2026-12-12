import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SubscribeForm from './SubscribeForm'

describe('SubscribeForm island', () => {
  it('renders the email input and the submit button', () => {
    render(<SubscribeForm />)
    expect(screen.getByLabelText('Subscribe email')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email address')).toBeInTheDocument()
  })

  it('clears the input on submit without navigating away', async () => {
    const user = userEvent.setup()
    render(<SubscribeForm />)
    const input = screen.getByLabelText('Subscribe email')

    await user.type(input, 'hello@tandem.com')
    expect(input).toHaveValue('hello@tandem.com')

    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(input).toHaveValue('')
  })
})
