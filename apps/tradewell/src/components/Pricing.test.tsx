import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Pricing } from './Pricing'

describe('Pricing', () => {
  it('renders the three tiers with the monthly prices by default', () => {
    render(<Pricing />)

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Simple, Transparent Pricing',
    )
    expect(screen.getByRole('heading', { level: 3, name: 'Basic' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Pro' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Premium' })).toBeInTheDocument()

    // Monthly state ships first (the reference's useState(false) default).
    expect(screen.getAllByText('$0')).toHaveLength(1)
    expect(screen.getByText('$9.99')).toBeInTheDocument()
    expect(screen.getByText('$29.99')).toBeInTheDocument()
    expect(screen.queryByText('$7.99')).not.toBeInTheDocument()
    expect(screen.queryByText('$23.99')).not.toBeInTheDocument()

    expect(screen.getByText('Most Popular')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Start for Free' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Start Pro Trial' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Go Premium' })).toBeInTheDocument()
    // Every tier lists its features with a check glyph each.
    expect(screen.getAllByText('Commission-free stocks & ETFs')).toHaveLength(1)
    expect(screen.getByText('Options & futures trading')).toBeInTheDocument()
  })

  it('flips every price to the yearly values when the switch is pressed', async () => {
    const user = userEvent.setup()
    render(<Pricing />)

    const toggle = screen.getByRole('switch', { name: 'Toggle billing period' })
    expect(toggle).toHaveAttribute('aria-checked', 'false')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    expect(screen.getAllByText('$0')).toHaveLength(1)
    expect(screen.getByText('$7.99')).toBeInTheDocument()
    expect(screen.getByText('$23.99')).toBeInTheDocument()
    expect(screen.queryByText('$9.99')).not.toBeInTheDocument()
    expect(screen.queryByText('$29.99')).not.toBeInTheDocument()

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByText('$9.99')).toBeInTheDocument()
    expect(screen.getByText('$29.99')).toBeInTheDocument()
    expect(screen.queryByText('$7.99')).not.toBeInTheDocument()
  })

  it('marks the active billing label', async () => {
    const user = userEvent.setup()
    render(<Pricing />)

    const monthly = screen.getByText('Monthly')
    const yearly = screen.getByText('Yearly')
    expect(monthly).toHaveClass('text-gray-900')
    expect(yearly).toHaveClass('text-gray-500')

    await user.click(screen.getByRole('switch', { name: 'Toggle billing period' }))
    expect(monthly).toHaveClass('text-gray-500')
    expect(yearly).toHaveClass('text-gray-900')
  })

  it('links every tier CTA to the dead reference anchor', () => {
    render(<Pricing />)

    for (const name of ['Start for Free', 'Start Pro Trial', 'Go Premium']) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', '#')
    }
  })
})
