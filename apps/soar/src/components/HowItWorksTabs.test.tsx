import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HowItWorksTabs from './HowItWorksTabs'

describe('HowItWorksTabs', () => {
  it('renders the three hosting tabs and the first panel by default', () => {
    render(<HowItWorksTabs />)

    for (const label of ['Next gen VPS', 'Performance', 'Effectiveness']) {
      expect(screen.getByRole('tab', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('tab', { name: 'Next gen VPS' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('heading', { name: 'Next gen VPS hosting' })).toBeInTheDocument()
    expect(screen.getByRole('tabpanel')).toHaveAttribute('aria-labelledby', 'howitworks-tab-0')
  })

  it('switches the active tab and rewrites the panel copy', async () => {
    const user = userEvent.setup()
    render(<HowItWorksTabs />)

    await user.click(screen.getByRole('tab', { name: 'Performance' }))

    expect(screen.getByRole('tab', { name: 'Performance' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('tab', { name: 'Next gen VPS' })).toHaveAttribute(
      'aria-selected',
      'false',
    )
    expect(screen.getByRole('heading', { name: 'Performance VPS hosting' })).toBeInTheDocument()
    expect(screen.getByRole('tabpanel')).toHaveAttribute('aria-labelledby', 'howitworks-tab-1')
    expect(screen.queryByRole('heading', { name: 'Next gen VPS hosting' })).toBeNull()
    expect(screen.getByText(/A small river named Duden flows by their place/)).toBeInTheDocument()
  })
})
