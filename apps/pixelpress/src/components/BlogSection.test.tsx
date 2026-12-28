import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogSection from './BlogSection'
import {
  blogCards,
  blogFilters,
  blogTitle,
  categoryLinks,
  trendingItems,
  trendingTitle,
} from '../data'

describe('BlogSection', () => {
  it('renders the Latest News heading and the four filters with the first active', () => {
    render(<BlogSection />)
    expect(screen.getByRole('heading', { name: blogTitle })).toBeInTheDocument()
    for (const filter of blogFilters) {
      expect(screen.getByRole('button', { name: filter })).toBeInTheDocument()
    }
    const racing = screen.getByRole('button', { name: 'Racing' })
    const strategy = screen.getByRole('button', { name: 'Strategy' })
    expect(racing).toHaveClass('after:bg-magenta')
    expect(strategy).not.toHaveClass('after:bg-magenta')
  })

  it('moves the active marker to the pressed filter', async () => {
    const user = userEvent.setup()
    render(<BlogSection />)

    await user.click(screen.getByRole('button', { name: 'Strategy' }))
    expect(screen.getByRole('button', { name: 'Strategy' })).toHaveClass('after:bg-magenta')
    expect(screen.getByRole('button', { name: 'Racing' })).not.toHaveClass('after:bg-magenta')

    await user.click(screen.getByRole('button', { name: 'Online' }))
    expect(screen.getByRole('button', { name: 'Online' })).toHaveClass('after:bg-magenta')
    expect(screen.getByRole('button', { name: 'Strategy' })).not.toHaveClass('after:bg-magenta')
  })

  it('renders the three lazy article cards', () => {
    render(<BlogSection />)
    const articles = screen.getAllByRole('article')
    expect(articles).toHaveLength(blogCards.length)
    for (const article of articles) {
      const img = article.querySelector('img')
      expect(img).toHaveAttribute('loading', 'lazy')
      expect(img?.getAttribute('alt')).toBe('The best online game is out now!')
    }
    expect(screen.getAllByText('Read More')).toHaveLength(blogCards.length)
  })

  it('renders the Trending widget with four items', () => {
    render(<BlogSection />)
    const trending = screen
      .getByRole('heading', { name: trendingTitle })
      .closest('.widget-item') as HTMLElement
    const items = within(trending).getAllByRole('listitem')
    expect(items).toHaveLength(trendingItems.length)
    expect(within(trending).getAllByRole('link', { name: 'Games' })).toHaveLength(
      trendingItems.length,
    )
  })

  it('renders the Categories widget with six links', () => {
    render(<BlogSection />)
    const categories = screen
      .getByRole('heading', { name: 'categories' })
      .closest('.widget-item') as HTMLElement
    const items = within(categories).getAllByRole('listitem')
    expect(items).toHaveLength(categoryLinks.length)
    for (const link of categoryLinks) {
      expect(within(categories).getByRole('link', { name: link })).toBeInTheDocument()
    }
  })
})
