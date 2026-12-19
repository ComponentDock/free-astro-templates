import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NewsletterForm } from './NewsletterForm'

describe('NewsletterForm', () => {
  it('subscribes with an email and replaces the form', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()

    await user.type(screen.getByLabelText('Email address'), 'sarah@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))

    expect(
      screen.getByText('Thanks for subscribing — wedding inspiration is on its way!'),
    ).toBeInTheDocument()
    expect(screen.queryByLabelText('Email address')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Subscribe' })).not.toBeInTheDocument()
  })

  it('ships the required email input and rose pill submit button', () => {
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAttribute('required')
    expect(input).toHaveClass('rounded-full')

    const button = screen.getByRole('button', { name: 'Subscribe' })
    expect(button).toHaveClass('rounded-full')
    expect(button).toHaveClass('bg-primary-600')
  })
})
