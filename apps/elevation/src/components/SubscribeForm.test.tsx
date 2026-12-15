import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import SubscribeForm from './SubscribeForm'

describe('SubscribeForm', () => {
  it('renders the labelled email input and the submit button', () => {
    render(<SubscribeForm />)

    const input = screen.getByLabelText('Email address')
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAttribute('required')
    expect(input).toHaveAttribute('placeholder', 'Email Address')
    expect(screen.getByRole('button', { name: 'Subscribe' })).toHaveAttribute('type', 'submit')
  })

  it('keeps the typed address in the controlled input', async () => {
    const user = userEvent.setup()
    render(<SubscribeForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'architect@example.com')
    expect(input).toHaveValue('architect@example.com')
  })

  it('clears the input on submit without navigating', async () => {
    const user = userEvent.setup()
    render(<SubscribeForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'architect@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))

    expect(input).toHaveValue('')
  })
})
