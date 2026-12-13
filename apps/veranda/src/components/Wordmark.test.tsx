import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Wordmark from './Wordmark'

describe('Wordmark', () => {
  it('draws the three speech marks beside the dark wordmark', () => {
    const { container } = render(<Wordmark />)

    expect(screen.getByText('Veranda')).toHaveClass('text-gray-900')
    const svg = container.querySelector('svg')
    expect(svg).not.toBeNull()
    expect(svg).toHaveAttribute('viewBox', '0 0 44 32')
    expect(svg?.querySelector('path[fill="#4f46e5"]')).not.toBeNull()
    expect(svg?.querySelector('path[fill="#f43f5e"]')).not.toBeNull()
    expect(svg?.querySelector('path[fill="#a5b4fc"]')).not.toBeNull()
  })

  it('inverts the wordmark for the dark footer ground', () => {
    render(<Wordmark light />)
    expect(screen.getByText('Veranda')).toHaveClass('text-white')
  })

  it('appends a caller-supplied class', () => {
    const { container } = render(<Wordmark className="shrink-0" />)
    expect(container.firstChild).toHaveClass('shrink-0')
  })
})
