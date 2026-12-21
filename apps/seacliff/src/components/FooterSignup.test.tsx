import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FooterSignup } from './FooterSignup'

describe('FooterSignup', () => {
  it('renders the labelled email input and the Subscribe button', () => {
    render(<FooterSignup />)

    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
  })

  it('subscribes and swaps the form for a status confirmation', async () => {
    const user = userEvent.setup()
    render(<FooterSignup />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'guest@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))

    expect(screen.getByText(/Thanks for subscribing/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Subscribe' })).not.toBeInTheDocument()
  })
})
