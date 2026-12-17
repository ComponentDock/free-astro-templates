import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import userEvent from '@testing-library/user-event'
import Pricing from './Pricing'

describe('Pricing island', () => {
  it('renders the heading and three plans', () => {
    render(<Pricing />)
    expect(
      screen.getByRole('heading', { level: 2, name: /Choose Your Learning Path/ }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Explorer' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Professional' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Enterprise' })).toBeInTheDocument()
  })

  it('shows monthly prices by default', () => {
    render(<Pricing />)
    expect(screen.getByText('$39')).toBeInTheDocument()
    expect(screen.getByText('$79')).toBeInTheDocument()
    expect(screen.queryByText('Billed annually')).not.toBeInTheDocument()
  })

  it('switches to yearly prices when the billing toggle is used', async () => {
    const user = userEvent.setup()
    render(<Pricing />)
    await user.click(screen.getByRole('switch', { name: /switch to yearly billing/i }))
    expect(screen.getByText('$348')).toBeInTheDocument()
    expect(screen.getByText('$708')).toBeInTheDocument()
    expect(screen.getAllByText('Billed annually')).toHaveLength(2)
    await user.click(screen.getByRole('switch', { name: /switch to monthly billing/i }))
    expect(screen.getByText('$39')).toBeInTheDocument()
    expect(screen.queryByText('Billed annually')).not.toBeInTheDocument()
  })
})
