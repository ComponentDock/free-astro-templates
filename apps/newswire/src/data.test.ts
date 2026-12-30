import { describe, expect, it } from 'vitest'
import {
  brandName,
  categoryColumns,
  editorsPickMain,
  editorsPickRows,
  emailPlaceholder,
  featuredPost,
  heroSlides,
  imgUrl,
  menuCloseLabel,
  menuOpenLabel,
  navLinks,
  recentNews,
  searchLabel,
  siteSearchPlaceholder,
  socials,
  trendingPosts,
  popularPosts,
} from './data'

describe('data', () => {
  it('names the site and the header labels', () => {
    expect(brandName).toBe('Newswire')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(searchLabel).toBe('Search')
    expect(siteSearchPlaceholder).toBe('Search...')
    expect(emailPlaceholder).toBe('Enter your email')
  })

  it('lists the eight nav links and the three social networks', () => {
    expect([...navLinks]).toEqual([
      'Home',
      'Categories',
      'Politics',
      'Business',
      'Health',
      'Design',
      'Sport',
      'Contact',
    ])
    expect(socials.map((social) => social.label)).toEqual(['Facebook', 'Twitter', 'Instagram'])
    for (const social of socials) {
      expect(['facebook', 'twitter', 'instagram']).toContain(social.name)
    }
  })

  it('builds seeded picsum URLs', () => {
    expect(imgUrl('newswire-hero-1', 900, 600)).toBe(
      'https://picsum.photos/seed/newswire-hero-1/900/600',
    )
  })

  it('ships three hero slides with full post bodies', () => {
    expect(heroSlides).toHaveLength(3)
    for (const slide of heroSlides) {
      expect(slide.seed).toMatch(/^newswire-hero-\d$/)
      expect(slide.title.length).toBeGreaterThan(0)
      expect(slide.excerpt.length).toBeGreaterThan(0)
      expect(slide.author.length).toBeGreaterThan(0)
      expect(slide.readTime).toMatch(/min read$/)
    }
  })

  it('ships the Editor’s Pick main post and three rows', () => {
    expect(editorsPickMain.seed).toBe('newswire-edit-main')
    expect(editorsPickMain.excerpt.length).toBeGreaterThan(0)
    expect(editorsPickRows.map((post) => post.seed)).toEqual([
      'newswire-edit-row-1',
      'newswire-edit-row-2',
      'newswire-edit-row-3',
    ])
    for (const row of editorsPickRows) expect(row.excerpt).toBe('')
  })

  it('ships four trending and four popular posts', () => {
    expect(trendingPosts.map((post) => post.seed)).toEqual([
      'newswire-trend-1',
      'newswire-trend-2',
      'newswire-trend-3',
      'newswire-trend-4',
    ])
    expect(popularPosts.map((post) => post.seed)).toEqual([
      'newswire-popular-1',
      'newswire-popular-2',
      'newswire-popular-3',
      'newswire-popular-4',
    ])
  })

  it('ships the featured panel post and the Politics/Business columns', () => {
    expect(featuredPost.seed).toBe('newswire-featured')
    expect(categoryColumns.map((column) => column.heading)).toEqual(['Politics', 'Business'])
    for (const column of categoryColumns) {
      expect(column.posts).toHaveLength(3)
      for (const post of column.posts) expect(post.category).toBe(column.heading)
    }
  })

  it('ships four recent news rows', () => {
    expect(recentNews.map((post) => post.seed)).toEqual([
      'newswire-recent-1',
      'newswire-recent-2',
      'newswire-recent-3',
      'newswire-recent-4',
    ])
  })
})
