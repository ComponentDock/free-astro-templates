import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Subscribe from './Subscribe'

describe('Subscribe', () => {
  it('renders the newsletter heading, email input and pill button', () => {
    render(<Subscribe />)
    expect(screen.getByRole('heading', { name: 'Subscribe to our newsletter' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
  })

  it('blocks invalid emails and confirms a valid subscription', async () => {
    const user = userEvent.setup()
    render(<Subscribe />)

    const input = screen.getByPlaceholderText('Enter your email')
    const subscribe = screen.getByRole('button', { name: 'Subscribe' })

    await user.click(subscribe)
    expect(screen.getByRole('alert')).toHaveTextContent('valid email')

    await user.type(input, 'not-an-email')
    await user.click(subscribe)
    expect(screen.getByRole('alert')).toHaveTextContent('valid email')
    expect(input).toHaveAttribute('aria-invalid', 'true')

    await user.clear(input)
    await user.type(input, 'steph@example.com')
    await user.click(subscribe)
    expect(screen.getByRole('status')).toHaveTextContent('Thanks for subscribing!')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
