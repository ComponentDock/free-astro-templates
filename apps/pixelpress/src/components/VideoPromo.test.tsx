import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VideoPromo from './VideoPromo'
import { closeVideoLabel, playVideoLabel, videoTitle, videoUrl } from '../data'

describe('VideoPromo', () => {
  it('renders the band with the play button and no dialog', () => {
    render(<VideoPromo />)
    expect(screen.getByRole('heading', { name: videoTitle })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: playVideoLabel })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens the modal iframe on play and closes it on the close button', async () => {
    const user = userEvent.setup()
    render(<VideoPromo />)

    await user.click(screen.getByRole('button', { name: playVideoLabel }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAttribute('aria-label', videoTitle)
    expect(dialog.querySelector('iframe')).toHaveAttribute('src', videoUrl)

    await user.click(screen.getByRole('button', { name: closeVideoLabel }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes on Escape', async () => {
    const user = userEvent.setup()
    render(<VideoPromo />)
    await user.click(screen.getByRole('button', { name: playVideoLabel }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('ignores non-Escape keys while open', async () => {
    const user = userEvent.setup()
    render(<VideoPromo />)
    await user.click(screen.getByRole('button', { name: playVideoLabel }))

    await user.keyboard('a')
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('closes when the backdrop is pressed but stays open inside the video frame', async () => {
    const user = userEvent.setup()
    render(<VideoPromo />)
    await user.click(screen.getByRole('button', { name: playVideoLabel }))
    const dialog = screen.getByRole('dialog')

    // press the video frame itself (stopPropagation) — stays open
    await user.click(dialog.querySelector('.aspect-video')!)
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    // press the backdrop — closes
    fireEvent.click(dialog)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
