import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SubscribeForm from './SubscribeForm'

describe('SubscribeForm', () => {
  it('renders the labelled email field and subscribe button', () => {
    render(<SubscribeForm />)
    expect(screen.getByRole('textbox', { name: /Email address/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Subscribe/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Your email address')).toBeInTheDocument()
  })

  it('submits without navigating and clears the input', async () => {
    const user = userEvent.setup()
    render(<SubscribeForm />)
    const input = screen.getByRole('textbox', { name: /Email address/i })
    await user.type(input, 'ada@example.com')
    expect(input).toHaveValue('ada@example.com')
    await user.click(screen.getByRole('button', { name: /Subscribe/i }))
    expect(input).toHaveValue('')
  })
})
