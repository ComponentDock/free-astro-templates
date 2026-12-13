import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PricingPlans from './PricingPlans'

describe('PricingPlans', () => {
  it('ships the monthly defaults with the reference grounds and CTAs', () => {
    render(<PricingPlans />)

    const switchControl = screen.getByRole('switch', { name: 'Toggle annual billing' })
    expect(switchControl).toHaveAttribute('aria-checked', 'false')

    expect(screen.getAllByText('Billed monthly')).toHaveLength(3)
    expect(screen.getByText('$0')).toBeInTheDocument()
    expect(screen.getByText('$9')).toBeInTheDocument()
    expect(screen.getByText('$29')).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: 'Reader' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Member' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Patron' })).toBeInTheDocument()
    expect(screen.getByText('Most Popular')).toBeInTheDocument()
    expect(screen.getByText('Save 20%')).toBeInTheDocument()

    expect(screen.getByRole('link', { name: 'Start reading' })).toHaveClass('bg-gray-200')
    expect(screen.getByRole('link', { name: 'Join the Community' })).toHaveClass('bg-primary-600')
    expect(screen.getByRole('link', { name: 'Become a patron' })).toHaveClass('bg-primary-100')

    // the two struck-through Reader features carry the cross icon treatment
    expect(screen.getAllByText('Post and reply in channels')[0]).toHaveClass('line-through')
    expect(screen.getAllByText('Member directory')[0]).toHaveClass('line-through')
    expect(screen.getByText('Read every channel and thread')).not.toHaveClass('line-through')
  })

  it('rewrites every price and note when the switch flips to yearly', () => {
    render(<PricingPlans />)

    const switchControl = screen.getByRole('switch', { name: 'Toggle annual billing' })
    fireEvent.click(switchControl)

    expect(switchControl).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByText('$0')).toBeInTheDocument()
    expect(screen.getByText('$90')).toBeInTheDocument()
    expect(screen.getByText('$290')).toBeInTheDocument()
    expect(screen.queryAllByText('Billed monthly')).toHaveLength(0)
    expect(screen.getByText('Billed annually ($0/year)')).toBeInTheDocument()
    expect(screen.getByText('Billed annually ($90/year)')).toBeInTheDocument()
    expect(screen.getByText('Billed annually ($290/year)')).toBeInTheDocument()

    // the knob travels 28 px and the track recolours
    expect(switchControl).toHaveClass('bg-primary-600')
    expect(switchControl.querySelector('span')).toHaveClass('translate-x-7')

    fireEvent.click(switchControl)
    expect(switchControl).toHaveAttribute('aria-checked', 'false')
    expect(screen.getAllByText('Billed monthly')).toHaveLength(3)
    expect(switchControl.querySelector('span')).toHaveClass('translate-x-0')
  })
})
