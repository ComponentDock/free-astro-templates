import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ConsultationForm } from './ConsultationForm'

describe('ConsultationForm', () => {
  it('renders the heading, the labeled fields and the submit button', () => {
    render(<ConsultationForm />)

    const form = screen.getByRole('form', { name: /appointment form/i })
    expect(form).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /book an appointment/i })).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Phone')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Service')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /book appointment/i })).toBeInTheDocument()
  })

  it('lists the four services in the select', () => {
    render(<ConsultationForm />)

    const options = screen.getByLabelText('Service').querySelectorAll('option')
    expect([...options].map((option) => option.textContent)).toEqual([
      'Select a service',
      'Body procedures',
      'Facial Procedures',
      'Breast procedures',
      'Skin care & Beauty',
    ])
  })

  it('swaps the form for a success message on submit', async () => {
    const user = userEvent.setup()
    render(<ConsultationForm />)

    await user.type(screen.getByLabelText('Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Phone'), '555-0100')
    await user.type(screen.getByLabelText('Email'), 'jane@example.com')
    await user.selectOptions(screen.getByLabelText('Service'), 'Facial Procedures')
    await user.click(screen.getByRole('button', { name: /book appointment/i }))

    expect(screen.getByRole('status')).toHaveTextContent(/thank you/i)
    expect(screen.queryByLabelText('Name')).not.toBeInTheDocument()
    expect(screen.queryByRole('form', { name: /appointment form/i })).not.toBeInTheDocument()
  })
})
