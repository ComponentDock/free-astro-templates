import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { Groups } from './Groups'

const cardNames = ['The Forge', 'Bloom', 'Foundation', 'Band of Brothers']

const visibleCards = () => cardNames.filter((name) => screen.queryByRole('heading', { name }))

describe('Groups', () => {
  afterEach(cleanup)

  it('renders the heading, blurb, filter chips, group cards and CTA', () => {
    render(<Groups />)

    expect(screen.getByRole('heading', { level: 2, name: 'Small Groups' })).toBeInTheDocument()
    expect(screen.getByText(/life change happens in circles/i)).toBeInTheDocument()

    for (const chip of ['Guys Groups', 'Girls Groups', 'Co-ed Groups']) {
      const button = screen.getByRole('button', { name: chip })
      expect(button).toHaveAttribute('aria-pressed', 'false')
    }
    expect(screen.getByRole('group', { name: 'Filter groups' })).toBeInTheDocument()

    for (const name of cardNames) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'Find Your Group' })).toHaveAttribute('href', '#events')
  })

  it('filters the group cards when a chip is selected and restores them on re-press', async () => {
    const user = userEvent.setup()
    render(<Groups />)

    const girls = screen.getByRole('button', { name: 'Girls Groups' })
    await user.click(girls)

    expect(girls).toHaveAttribute('aria-pressed', 'true')
    expect(visibleCards()).toEqual(['Bloom'])
    expect(screen.getByRole('heading', { name: 'Bloom' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'The Forge' })).not.toBeInTheDocument()

    // Toggling the chip off restores every group.
    await user.click(girls)
    expect(girls).toHaveAttribute('aria-pressed', 'false')
    expect(visibleCards()).toEqual(cardNames)
  })

  it('filters the guys groups', async () => {
    const user = userEvent.setup()
    render(<Groups />)

    await user.click(screen.getByRole('button', { name: 'Guys Groups' }))

    expect(visibleCards()).toEqual(['The Forge', 'Band of Brothers'])
    expect(screen.queryByRole('heading', { name: 'Bloom' })).not.toBeInTheDocument()
  })

  it('filters the co-ed groups', async () => {
    const user = userEvent.setup()
    render(<Groups />)

    await user.click(screen.getByRole('button', { name: 'Co-ed Groups' }))

    expect(visibleCards()).toEqual(['Foundation'])
    expect(screen.queryByRole('heading', { name: 'The Forge' })).not.toBeInTheDocument()
  })

  it('switches directly from one category to another', async () => {
    const user = userEvent.setup()
    render(<Groups />)

    await user.click(screen.getByRole('button', { name: 'Guys Groups' }))
    await user.click(screen.getByRole('button', { name: 'Co-ed Groups' }))

    expect(screen.getByRole('button', { name: 'Guys Groups' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
    expect(screen.getByRole('button', { name: 'Co-ed Groups' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(visibleCards()).toEqual(['Foundation'])
  })
})
