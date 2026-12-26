import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import StarRow from './StarRow'

describe('StarRow', () => {
  it('fills the stars up to the rating and dims the rest', () => {
    const { container } = render(<StarRow value={3} />)

    expect(screen.getByRole('img', { name: 'Rated 3 out of 5' })).toBeInTheDocument()
    expect(container.querySelectorAll('svg')).toHaveLength(5)
    expect(container.querySelectorAll('.fill-current')).toHaveLength(3)
    expect(container.querySelectorAll('.opacity-30')).toHaveLength(2)
  })

  it('fills all five stars for a full rating', () => {
    const { container } = render(<StarRow value={5} />)

    expect(screen.getByRole('img', { name: 'Rated 5 out of 5' })).toBeInTheDocument()
    expect(container.querySelectorAll('.fill-current')).toHaveLength(5)
    expect(container.querySelectorAll('.opacity-30')).toHaveLength(0)
  })
})
