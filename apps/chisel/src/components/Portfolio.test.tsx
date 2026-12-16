import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Portfolio from './Portfolio'

describe('Portfolio', () => {
  it('renders the heading, a project slide, and slider controls', () => {
    render(<Portfolio />)
    expect(screen.getByRole('heading', { level: 2, name: /Portfolio/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: /Project Title/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /previous project/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /next project/i })).toBeInTheDocument()
  })

  it('shows a See Case Study button on the visible slide', () => {
    render(<Portfolio />)
    expect(screen.getAllByRole('link', { name: 'See Case Study' }).length).toBeGreaterThan(0)
  })

  it('advances to the next project with the next button and back with prev', async () => {
    const user = userEvent.setup()
    render(<Portfolio />)
    const first = screen.getByRole('heading', { level: 3, name: /Project Title/ }).textContent
    await user.click(screen.getByRole('button', { name: /next project/i }))
    const second = screen.getByRole('heading', { level: 3, name: /Project Title/ }).textContent
    expect(second).not.toBe(first)
    await user.click(screen.getByRole('button', { name: /previous project/i }))
    expect(screen.getByRole('heading', { level: 3, name: /Project Title/ }).textContent).toBe(first)
  })

  it('swaps the seeded photo with the active project', async () => {
    const user = userEvent.setup()
    render(<Portfolio />)
    const img = screen.getByRole('img', { name: /Project Title One/ })
    expect(img).toHaveAttribute('src', 'https://picsum.photos/seed/chisel-project-1/800/600')
    await user.click(screen.getByRole('button', { name: /next project/i }))
    expect(screen.getByRole('img', { name: /Project Title Two/ })).toHaveAttribute(
      'src',
      'https://picsum.photos/seed/chisel-project-2/800/600',
    )
  })

  it('wraps around from the last project to the first', async () => {
    const user = userEvent.setup()
    render(<Portfolio />)
    for (let i = 0; i < 4; i++) {
      await user.click(screen.getByRole('button', { name: /next project/i }))
    }
    expect(screen.getByRole('heading', { level: 3, name: 'Project Title One' })).toBeInTheDocument()
  })
})
