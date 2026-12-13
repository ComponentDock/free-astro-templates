import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm', () => {
  it('ships a required email field and the Subscribe control', () => {
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAttribute('required')
    expect(input).toHaveAttribute('placeholder', 'you@example.com')
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
    expect(screen.queryByRole('status')).toBeNull()
  })

  it('confirms inline without navigating', () => {
    render(<NewsletterForm />)

    const form = document.querySelector('form') as HTMLFormElement
    fireEvent.submit(form)

    expect(screen.getByRole('status')).toHaveTextContent('Thanks — check your inbox to confirm.')
    expect(screen.queryByRole('alert')).toBeNull()
  })
})
