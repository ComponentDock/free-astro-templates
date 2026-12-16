import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AboutGallery from './AboutGallery'

describe('AboutGallery', () => {
  it('shows the first about photo and carousel controls', () => {
    render(<AboutGallery />)
    expect(
      screen.getByRole('img', { name: /Architectural interior view one/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Previous about photo/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Next about photo/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to about photo 1' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to about photo 3' })).toBeInTheDocument()
  })

  it('advances and wraps the photo carousel', async () => {
    const user = userEvent.setup()
    render(<AboutGallery />)
    await user.click(screen.getByRole('button', { name: /Next about photo/i }))
    expect(screen.getByRole('img', { name: /interior view two/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Previous about photo/i }))
    await user.click(screen.getByRole('button', { name: /Previous about photo/i }))
    expect(screen.getByRole('img', { name: /interior view three/i })).toBeInTheDocument()
  })

  it('jumps to a photo via its dot', async () => {
    const user = userEvent.setup()
    render(<AboutGallery />)
    await user.click(screen.getByRole('button', { name: 'Go to about photo 3' }))
    expect(screen.getByRole('img', { name: /interior view three/i })).toBeInTheDocument()
  })

  it('marks only the active photo as visible', () => {
    const { container } = render(<AboutGallery />)
    // Inactive photos are aria-hidden, so they leave the a11y tree —
    // query the DOM directly for the full stack.
    const images = container.querySelectorAll('img')
    expect(images).toHaveLength(3)
    expect(images[0]!.getAttribute('aria-hidden')).toBe('false')
    expect(images[1]!.getAttribute('aria-hidden')).toBe('true')
    expect(images[2]!.getAttribute('aria-hidden')).toBe('true')
  })
})
