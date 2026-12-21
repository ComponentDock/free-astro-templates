import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Pricing } from './Pricing'

describe('Pricing', () => {
  it('renders the section heading and three plans', () => {
    render(<Pricing />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Flexible Plans for Every Team' }),
    ).toBeInTheDocument()

    for (const plan of ['Hot Desk', 'Dedicated Desk', 'Private Office']) {
      expect(screen.getByRole('heading', { level: 3, name: plan })).toBeInTheDocument()
    }
    expect(screen.getByText('Most Popular')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Get Started' })).toHaveLength(3)
    for (const link of screen.getAllByRole('link', { name: 'Get Started' })) {
      expect(link).toHaveAttribute('href', '#contact')
    }
  })

  it('lists 4 / 5 / 5 Check-marked features across the three plans', () => {
    render(<Pricing />)

    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(3)
    const featureCounts = cards.map((card) => within(card).getAllByRole('listitem').length)
    expect(featureCounts).toEqual([4, 5, 5])
  })

  it('shows monthly prices with Monthly pressed by default', () => {
    render(<Pricing />)

    expect(screen.getByText('$199')).toBeInTheDocument()
    expect(screen.getByText('$349')).toBeInTheDocument()
    expect(screen.getByText('$799')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Monthly' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Annual' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getAllByText('/month')).toHaveLength(3)
    expect(screen.queryByText(/billed annually/)).not.toBeInTheDocument()
  })

  it('switches to annual prices when the Annual toggle is pressed', async () => {
    const user = userEvent.setup()
    render(<Pricing />)

    const annualButton = screen.getByRole('button', { name: 'Annual' })
    await user.click(annualButton)

    expect(annualButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Monthly' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('$159')).toBeInTheDocument()
    expect(screen.getByText('$279')).toBeInTheDocument()
    expect(screen.getByText('$639')).toBeInTheDocument()
    expect(screen.getAllByText(/billed annually/)).toHaveLength(3)

    await user.click(screen.getByRole('button', { name: 'Monthly' }))
    expect(screen.getByText('$199')).toBeInTheDocument()
    expect(screen.queryByText(/billed annually/)).not.toBeInTheDocument()
  })
})
