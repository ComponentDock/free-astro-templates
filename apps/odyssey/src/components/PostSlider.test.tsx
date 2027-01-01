import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import PostSlider from './PostSlider'
import {
  authorName,
  postCategory,
  postComments,
  postDate,
  postSliderLabel,
  postType,
  readMoreLabel,
  sliderPosts,
} from '../data'

const getTrack = () => {
  const track = screen.getByRole('region', { name: postSliderLabel }).querySelector('.flex')
  expect(track).not.toBeNull()
  return track as HTMLElement
}

describe('PostSlider', () => {
  it('renders the featured post slides with meta, title, excerpt, and Read More', () => {
    render(<PostSlider />)
    expect(screen.getByRole('region', { name: postSliderLabel })).toBeInTheDocument()
    expect(screen.getAllByText(authorName)).toHaveLength(sliderPosts.length)
    expect(screen.getAllByText(postDate)).toHaveLength(sliderPosts.length)
    expect(screen.getAllByText(postType)).toHaveLength(sliderPosts.length)
    expect(screen.getAllByText(postCategory)).toHaveLength(sliderPosts.length)
    expect(screen.getAllByText(postComments)).toHaveLength(sliderPosts.length)
    expect(screen.getByRole('heading', { name: sliderPosts[0]!.title })).toBeInTheDocument()
    // aria-hidden slides drop out of the accessibility tree, so the count
    // comes from the text query (reference behavior) — the active slide's
    // pill is the one exposed as a link.
    expect(screen.getAllByText(readMoreLabel)).toHaveLength(sliderPosts.length)
    const activeReadMore = screen.getByRole('link', { name: readMoreLabel })
    expect(activeReadMore).toHaveAttribute('href', '#blog')
  })

  it('advances to the following slide when the next control is activated', async () => {
    const user = userEvent.setup()
    render(<PostSlider />)
    expect(getTrack().style.transform).toBe('translateX(-0%)')
    await user.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(getTrack().style.transform).toBe('translateX(-100%)')
  })

  it('wraps around from the last slide back to the first', async () => {
    const user = userEvent.setup()
    render(<PostSlider />)
    for (let i = 0; i < sliderPosts.length; i += 1) {
      await user.click(screen.getByRole('button', { name: 'Next slide' }))
    }
    expect(getTrack().style.transform).toBe('translateX(-0%)')
  })

  it('moves to the previous slide when the previous control is activated', async () => {
    const user = userEvent.setup()
    render(<PostSlider />)
    await user.click(screen.getByRole('button', { name: 'Next slide' }))
    await user.click(screen.getByRole('button', { name: 'Previous slide' }))
    expect(getTrack().style.transform).toBe('translateX(-0%)')
  })
})
