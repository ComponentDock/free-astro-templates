import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import GalleryCarousel from './GalleryCarousel'

describe('GalleryCarousel', () => {
  it('ships the first gallery image with prev/next controls', () => {
    render(<GalleryCarousel />)
    const image = document.querySelector('img') as HTMLImageElement
    expect(image.getAttribute('src')).toContain('feature-blog-1a')
    expect(screen.getByRole('button', { name: 'Previous image' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next image' })).toBeInTheDocument()
  })

  it('wraps around in both directions', () => {
    render(<GalleryCarousel />)
    const image = document.querySelector('img') as HTMLImageElement

    fireEvent.click(screen.getByRole('button', { name: 'Next image' }))
    expect(image.getAttribute('src')).toContain('feature-blog-1b')

    // Forward again wraps back to the first image.
    fireEvent.click(screen.getByRole('button', { name: 'Next image' }))
    expect(image.getAttribute('src')).toContain('feature-blog-1a')

    // Backward from the first wraps to the last.
    fireEvent.click(screen.getByRole('button', { name: 'Previous image' }))
    expect(image.getAttribute('src')).toContain('feature-blog-1b')
  })
})
