import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Newsletter from './Newsletter'
import { emailLabel, emailPlaceholder, subscribeLabel, thanksMessage } from '../data'

describe('Newsletter', () => {
  it('renders the labelled email input and the subscribe button', () => {
    render(<Newsletter />)

    const input = screen.getByLabelText(emailLabel)
    expect(input).toHaveAttribute('placeholder', emailPlaceholder)
    expect(input).toHaveAttribute('type', 'email')
    expect(screen.getByRole('button', { name: subscribeLabel })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('does not subscribe on an empty submit', () => {
    render(<Newsletter />)

    fireEvent.click(screen.getByRole('button', { name: subscribeLabel }))

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.getByLabelText(emailLabel)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: subscribeLabel })).toBeInTheDocument()
  })

  it('does not subscribe on a whitespace-only address', () => {
    render(<Newsletter />)

    fireEvent.change(screen.getByLabelText(emailLabel), { target: { value: '   ' } })
    fireEvent.click(screen.getByRole('button', { name: subscribeLabel }))

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.getByLabelText(emailLabel)).toBeInTheDocument()
  })

  it('replaces the form with the status message on a valid address', () => {
    render(<Newsletter />)

    fireEvent.change(screen.getByLabelText(emailLabel), {
      target: { value: 'guest@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: subscribeLabel }))

    expect(screen.getByRole('status')).toHaveTextContent(thanksMessage)
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
    expect(screen.queryByLabelText(emailLabel)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: subscribeLabel })).not.toBeInTheDocument()
  })
})
