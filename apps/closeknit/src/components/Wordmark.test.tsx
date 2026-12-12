import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Wordmark from './Wordmark'

describe('Wordmark', () => {
  it('draws three overlapping circles beside the dark wordmark', () => {
    const { container } = render(<Wordmark />)

    expect(screen.getByText('Closeknit')).toHaveClass('text-gray-900')
    const circles = container.querySelectorAll('circle')
    expect(circles).toHaveLength(3)
    expect(circles[0]).toHaveAttribute('fill', '#0284c7')
    expect(circles[1]).toHaveAttribute('fill', '#38bdf8')
    expect(circles[2]).toHaveAttribute('fill', '#c026d3')
  })

  it('inverts for the dark footer and accepts an extra class', () => {
    render(<Wordmark tone="light" className="shrink" />)

    expect(screen.getByText('Closeknit')).toHaveClass('text-white')
    expect(screen.getByText('Closeknit').parentElement).toHaveClass('shrink')
  })
})
