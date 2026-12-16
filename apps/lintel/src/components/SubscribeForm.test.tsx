import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SubscribeForm from './SubscribeForm'

describe('SubscribeForm', () => {
  it('renders the labelled email input and the Subscribe button', () => {
    render(<SubscribeForm />)
    const input = screen.getByLabelText(/Email address/i)
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAttribute('required')
    expect(input).toHaveAttribute('placeholder', 'Enter Email')
    expect(screen.getByRole('button', { name: /Subscribe/i })).toBeInTheDocument()
  })

  it('submits without a page reload and clears the input', async () => {
    const user = userEvent.setup()
    render(<SubscribeForm />)
    const input = screen.getByLabelText(/Email address/i)
    await user.type(input, 'hello@example.com')
    expect(input).toHaveValue('hello@example.com')
    await user.click(screen.getByRole('button', { name: /Subscribe/i }))
    expect(input).toHaveValue('')
  })
})
