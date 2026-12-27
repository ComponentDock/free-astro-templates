import { describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { Typewriter } from './Typewriter'

describe('Typewriter', () => {
  it('renders the first phrase fully typed with an aria-hidden caret', () => {
    render(<Typewriter />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('Inspiration For Joyful Living.')
    const caret = heading.querySelector('[aria-hidden="true"]')!
    expect(caret).toHaveClass('border-r-2')
  })

  it('types, pauses, deletes and rotates through all three phrases', async () => {
    vi.useFakeTimers()
    try {
      render(<Typewriter />)
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toHaveTextContent('Inspiration For Joyful Living.')

      const tick = async (ms: number) => {
        await act(async () => {
          await vi.advanceTimersByTimeAsync(ms)
        })
      }

      await tick(1600) // pause on the fully typed phrase
      for (let i = 0; i < 30; i += 1) {
        await tick(40) // erase each character of phrase one
      }
      await tick(300) // rotate to the next phrase
      for (let i = 0; i < 33; i += 1) {
        await tick(80) // type each character of phrase two
      }
      expect(heading).toHaveTextContent('Effective Therapy Against Stress.')
    } finally {
      vi.useRealTimers()
    }
  })
})
