import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VideoPlay from './VideoPlay'

describe('VideoPlay', () => {
  it('shows a play button with an accessible label and no description yet', () => {
    render(<VideoPlay />)

    expect(screen.getByRole('button', { name: /Play the video/ })).toBeInTheDocument()
    expect(
      screen.queryByText('Horse training fundamentals with our expert riders.'),
    ).not.toBeInTheDocument()
  })

  it('reveals the video description when the play button is pressed', async () => {
    const user = userEvent.setup()
    render(<VideoPlay />)

    await user.click(screen.getByRole('button', { name: /Play the video/ }))

    expect(
      screen.getByText('Horse training fundamentals with our expert riders.'),
    ).toBeInTheDocument()
    expect(window.location.href).not.toMatch(/horse/)
  })

  it('hides the description again when the play button is pressed twice', async () => {
    const user = userEvent.setup()
    render(<VideoPlay />)

    const play = screen.getByRole('button', { name: /Play the video/ })
    await user.click(play)
    await user.click(play)

    expect(
      screen.queryByText('Horse training fundamentals with our expert riders.'),
    ).not.toBeInTheDocument()
  })
})
