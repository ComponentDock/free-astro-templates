import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PricingPlans from './PricingPlans'

describe('PricingPlans island', () => {
  it('shows the three plans with monthly prices and feature lists', () => {
    render(<PricingPlans />)

    for (const name of ['Starter', 'Professional', 'Premium']) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
    }
    expect(screen.getByText('$29')).toBeInTheDocument()
    expect(screen.getByText('$59')).toBeInTheDocument()
    expect(screen.getByText('$99')).toBeInTheDocument()
    expect(screen.getByText(/3 Dog Walks per week/)).toBeInTheDocument()
    expect(screen.getByText('Save 20%')).toBeInTheDocument()
  })

  it('starts on monthly billing with the Monthly button pressed', () => {
    render(<PricingPlans />)

    expect(screen.getByRole('button', { name: 'Monthly' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Yearly' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('switches to yearly billing, updates all prices, and switches back', async () => {
    const user = userEvent.setup()
    render(<PricingPlans />)

    expect(screen.queryByText('$23')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Yearly' }))
    expect(screen.getByRole('button', { name: 'Yearly' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('$23')).toBeInTheDocument()
    expect(screen.getByText('$47')).toBeInTheDocument()
    expect(screen.getByText('$79')).toBeInTheDocument()
    expect(screen.queryByText('$29')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Monthly' }))
    expect(screen.getByText('$29')).toBeInTheDocument()
    expect(screen.queryByText('$23')).not.toBeInTheDocument()
  })
})
