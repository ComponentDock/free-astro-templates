import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm', () => {
  it('blocks an empty or malformed address and names the problem', () => {
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    fireEvent.submit(input.closest('form') as HTMLFormElement)

    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address.')
    expect(input).toHaveAttribute('aria-invalid', 'true')

    fireEvent.change(input, { target: { value: 'not-an-email' } })
    fireEvent.submit(input.closest('form') as HTMLFormElement)
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.queryByRole('status')).toBeNull()
  })

  it('confirms a valid address inline without a request', () => {
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    fireEvent.change(input, { target: { value: 'lea@closeknit.app' } })
    fireEvent.submit(input.closest('form') as HTMLFormElement)

    expect(screen.getByRole('status')).toHaveTextContent(
      'Thanks — check your inbox for the first note.',
    )
    expect(screen.queryByRole('alert')).toBeNull()
    expect(input).toHaveValue('')
    expect(input).toHaveAttribute('aria-invalid', 'false')
  })
})
