import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Subscribe from './Subscribe'

describe('Subscribe', () => {
  it('renders the email field and the Send button', () => {
    render(<Subscribe />)

    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email')).toHaveAttribute('type', 'email')
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('replaces the form with a confirmation after submit', async () => {
    const user = userEvent.setup()
    render(<Subscribe />)

    await user.type(screen.getByLabelText('Email'), 'shopper@example.com')
    await user.click(screen.getByRole('button', { name: 'Send' }))

    expect(screen.queryByLabelText('Email')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(
      'Thanks for subscribing — new arrivals are on their way.',
    )
  })
})
