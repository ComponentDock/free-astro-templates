import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PostCarousel } from './PostCarousel'
import { futureEvents, newestVideos, topStories } from '../data'

const stories = topStories

function renderStoryCarousel() {
  return render(
    <PostCarousel
      kind="story"
      title="Top Stories"
      items={stories}
      prevLabel="Previous stories"
      nextLabel="Next stories"
    />,
  )
}

describe('PostCarousel', () => {
  it('renders the title and the first two story rows', () => {
    renderStoryCarousel()
    expect(screen.getByRole('heading', { name: 'Top Stories' })).toBeInTheDocument()
    expect(screen.getAllByRole('link')).toHaveLength(2)
    expect(screen.getByText('Katy Liu · Sep 29')).toBeInTheDocument()
    expect(screen.getByText('Katy Liu · Sep 28')).toBeInTheDocument()
    expect(screen.queryByText('James Cole · Sep 27')).not.toBeInTheDocument()
  })

  it('cycles forward with the next button', async () => {
    const user = userEvent.setup()
    renderStoryCarousel()
    const next = screen.getByRole('button', { name: 'Next stories' })
    await user.click(next)
    expect(screen.getByText('Katy Liu · Sep 28')).toBeInTheDocument()
    expect(screen.getByText('James Cole · Sep 27')).toBeInTheDocument()
    await user.click(next)
    expect(screen.getByText('James Cole · Sep 27')).toBeInTheDocument()
    expect(screen.getByText('Mia Ross · Sep 26')).toBeInTheDocument()
  })

  it('cycles backward and wraps around from the start', async () => {
    const user = userEvent.setup()
    renderStoryCarousel()
    const next = screen.getByRole('button', { name: 'Next stories' })
    const prev = screen.getByRole('button', { name: 'Previous stories' })
    await user.click(next)
    await user.click(next)
    await user.click(prev)
    expect(screen.getByText('Katy Liu · Sep 28')).toBeInTheDocument()
    expect(screen.getByText('James Cole · Sep 27')).toBeInTheDocument()
    await user.click(prev)
    await user.click(prev)
    expect(screen.getByText('Mia Ross · Sep 26')).toBeInTheDocument()
    expect(screen.getByText('Katy Liu · Sep 29')).toBeInTheDocument()
  })

  it('renders video rows with views and date meta', () => {
    render(
      <PostCarousel
        kind="video"
        title="Newest Videos"
        items={newestVideos}
        prevLabel="Previous videos"
        nextLabel="Next videos"
      />,
    )
    expect(screen.getByRole('heading', { name: 'Newest Videos' })).toBeInTheDocument()
    expect(screen.getByText('864K views · Sep 27')).toBeInTheDocument()
    expect(screen.getByText('532K views · Sep 24')).toBeInTheDocument()
    expect(screen.queryByText('2.1M views · Sep 20')).not.toBeInTheDocument()
  })

  it('renders event rows with the 70px date box', () => {
    render(
      <PostCarousel
        kind="event"
        title="Future Events"
        items={futureEvents}
        prevLabel="Previous events"
        nextLabel="Next events"
      />,
    )
    expect(screen.getByRole('heading', { name: 'Future Events' })).toBeInTheDocument()
    expect(screen.getByText('13')).toBeInTheDocument()
    expect(screen.getByText('apr')).toBeInTheDocument()
    expect(screen.getByText('27')).toBeInTheDocument()
    expect(screen.queryByText('02')).not.toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Design & Architecture Masterclass in the Old Town' }),
    ).toBeInTheDocument()
  })
})
