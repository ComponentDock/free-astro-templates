import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CommentForm from './CommentForm'

describe('CommentForm', () => {
  it('renders the four labelled fields and the submit button', () => {
    render(<CommentForm />)

    for (const label of ['Name', 'E-mail', 'Subject', 'Message']) {
      expect(screen.getByLabelText(label)).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: 'send message' })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows a confirmation after the comment form is submitted', async () => {
    const user = userEvent.setup()
    render(<CommentForm />)

    await user.type(screen.getByLabelText('Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('E-mail'), 'jane@example.com')
    await user.type(screen.getByLabelText('Subject'), 'Hello')
    await user.type(screen.getByLabelText('Message'), 'Thanks for everything!')
    await user.click(screen.getByRole('button', { name: 'send message' }))

    expect(screen.getByRole('status')).toHaveTextContent('Thank you! Your message has been sent.')
    expect(screen.queryByLabelText('Name')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'send message' })).not.toBeInTheDocument()
  })
})
