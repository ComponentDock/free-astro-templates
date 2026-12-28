import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PostList } from './PostList'
import { listPosts, loadingMoreLabel, moreListPosts } from '../data'

describe('PostList', () => {
  it('renders five boxed post rows with pills, titles and bylines', () => {
    render(<PostList />)
    expect(screen.getAllByRole('article')).toHaveLength(5)
    for (const post of listPosts) {
      expect(screen.getByText(post.pill)).toBeInTheDocument()
      expect(screen.getAllByRole('heading', { name: post.title }).length).toBeGreaterThan(0)
    }
    expect(screen.getAllByText('By Michal / March 30, 2019')).toHaveLength(5)
  })

  it('renders the LOADING MORE control with an arrow', () => {
    render(<PostList />)
    expect(screen.getByRole('button', { name: loadingMoreLabel })).toBeInTheDocument()
  })

  it('appends a second batch of five rows and removes the control', async () => {
    const user = userEvent.setup()
    render(<PostList />)
    await user.click(screen.getByRole('button', { name: loadingMoreLabel }))
    expect(screen.getAllByRole('article')).toHaveLength(10)
    expect(screen.queryByRole('button', { name: loadingMoreLabel })).not.toBeInTheDocument()
    for (const post of moreListPosts) {
      expect(screen.getByText(post.pill)).toBeInTheDocument()
    }
    expect(screen.getAllByText('By Michal / March 30, 2019')).toHaveLength(10)
    expect(screen.getAllByRole('heading', { name: moreListPosts[4]!.title })).toHaveLength(1)
  })
})
