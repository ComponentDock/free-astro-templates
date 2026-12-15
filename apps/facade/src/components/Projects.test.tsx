import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Projects from './Projects'

describe('Projects', () => {
  it('shows the section heading, filter bar and all four cards', () => {
    render(<Projects />)

    expect(screen.getByText('Recent Work')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'View Our Project' })).toBeInTheDocument()
    for (const filter of ['All', 'Popular', 'Latest', 'Following', 'Upcoming']) {
      expect(screen.getByRole('button', { name: filter })).toBeInTheDocument()
    }
    expect(screen.getAllByRole('heading', { name: 'Dell Villa, New York' })).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'Eedn Park, Singapore' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Sky Build, Paris' })).toBeInTheDocument()
    expect(screen.getAllByText('Architecture, Modern Design')).toHaveLength(4)
  })

  it('filters the cards to the selected tag', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    await user.click(screen.getByRole('button', { name: 'Popular' }))
    expect(screen.getByRole('heading', { name: 'Sky Build, Paris' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Eedn Park, Singapore' })).not.toBeInTheDocument()
    expect(screen.queryAllByRole('heading', { name: 'Dell Villa, New York' })).toHaveLength(0)
    // The active filter carries the brand fill.
    expect(screen.getByRole('button', { name: 'Popular' }).className).toContain('bg-brand')

    await user.click(screen.getByRole('button', { name: 'Following' }))
    expect(screen.getAllByRole('heading', { name: 'Dell Villa, New York' })).toHaveLength(2)
    expect(screen.queryByRole('heading', { name: 'Sky Build, Paris' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Latest' }))
    expect(screen.getByRole('heading', { name: 'Eedn Park, Singapore' })).toBeInTheDocument()
    expect(screen.queryAllByRole('listitem')).toHaveLength(1)
  })

  it('shows an empty grid for a tag no project carries', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    await user.click(screen.getByRole('button', { name: 'Upcoming' }))
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
    expect(screen.queryByRole('heading', { name: 'Sky Build, Paris' })).not.toBeInTheDocument()
  })

  it('restores every card when All is selected again', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    await user.click(screen.getByRole('button', { name: 'Popular' }))
    await user.click(screen.getByRole('button', { name: 'All' }))
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
    expect(screen.getByRole('button', { name: 'All' }).className).toContain('bg-brand')
  })
})
