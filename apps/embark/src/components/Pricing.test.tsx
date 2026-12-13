import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Pricing from './Pricing'

describe('Pricing island', () => {
  it('shows the heading, three plans, the Most Popular badge, and plan CTAs', () => {
    render(<Pricing />)

    expect(
      screen.getByRole('heading', { level: 2, name: /Simple, Transparent Pricing/ }),
    ).toBeInTheDocument()
    expect(screen.getByText('Digital Services')).toBeInTheDocument()
    expect(screen.getByText('Save 20%')).toBeInTheDocument()
    for (const plan of ['Starter', 'Pro', 'Enterprise']) {
      expect(screen.getByRole('heading', { level: 3, name: plan })).toBeInTheDocument()
    }
    expect(screen.getByText('Most Popular')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Get Started Free' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Start Free Trial' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Contact Sales' })).toBeInTheDocument()
    expect(screen.getByText('Save $72/year')).toBeInTheDocument()
    expect(screen.getByText('Save $240/year')).toBeInTheDocument()
  })

  it('marks Monthly pressed by default and switches prices when yearly billing is selected', async () => {
    const user = userEvent.setup()
    render(<Pricing />)

    expect(screen.getByRole('button', { name: 'Monthly' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('$29')).toBeInTheDocument()
    expect(screen.getByText('$99')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Yearly' }))
    expect(screen.getByRole('button', { name: 'Yearly' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('$23')).toBeInTheDocument()
    expect(screen.getByText('$79')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Monthly' }))
    expect(screen.getByText('$29')).toBeInTheDocument()
    expect(screen.getByText('$99')).toBeInTheDocument()
  })
})
