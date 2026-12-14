import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TrustForm from './TrustForm'

describe('TrustForm', () => {
  it('renders the email input with a label and the subscribe button', () => {
    render(<TrustForm />)

    expect(screen.getByLabelText('Email address')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Email address')).toHaveAttribute(
      'placeholder',
      'Your email address',
    )
    expect(screen.getByRole('button', { name: 'Subscribe Now' })).toHaveAttribute('type', 'submit')
  })

  it('clears the controlled input when the form is submitted', async () => {
    const user = userEvent.setup()
    render(<TrustForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'reader@example.com')
    expect(input).toHaveValue('reader@example.com')

    await user.click(screen.getByRole('button', { name: 'Subscribe Now' }))
    expect(input).toHaveValue('')
  })
})
