import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PostMeta } from './PostMeta'
import type { VideoMeta } from '../data'

const meta: VideoMeta = { comments: '12', views: '3.4k', likes: '1.2k' }

describe('PostMeta', () => {
  it('renders the comments, views and likes counts with icons', () => {
    render(<PostMeta meta={meta} />)
    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.getByText('3.4k')).toBeInTheDocument()
    expect(screen.getByText('1.2k')).toBeInTheDocument()
    expect(screen.getByRole('list')).toBeInTheDocument()
  })

  it('uses the muted color on dark surfaces by default', () => {
    const { container } = render(<PostMeta meta={meta} />)
    expect(container.querySelector('li')!.className).toContain('text-mute')
  })

  it('switches to the over-image color when onImage is set', () => {
    const { container } = render(<PostMeta meta={meta} onImage />)
    expect(container.querySelector('li')!.className).toContain('text-white/80')
  })

  it('appends a custom class when given one', () => {
    const { container } = render(<PostMeta meta={meta} className="mt-4" />)
    expect(container.querySelector('ul')!.className).toContain('mt-4')
  })
})
