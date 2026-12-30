import { describe, expect, it } from 'vitest'
import {
  brandName,
  categoryLinks,
  footerWidgetColumns,
  imgUrl,
  menuCloseLabel,
  menuOpenLabel,
  navLinks,
  searchLabel,
  siteSearchPlaceholder,
  socials,
  categoryBlocks,
  trendingPosts,
  featuredPosts,
  popularPosts,
} from './data'

describe('data', () => {
  it('names the site and the header labels', () => {
    expect(brandName).toBe('Newsprint')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(searchLabel).toBe('Search')
    expect(siteSearchPlaceholder).toBe('Search...')
  })

  it('lists the nav links and the category dropdown links', () => {
    expect([...navLinks]).toEqual(['Home', 'Categories', 'About', 'Contact'])
    expect([...categoryLinks]).toEqual(['Travel', 'Food', 'Technology', 'Business'])
  })

  it('lists the four social networks', () => {
    expect(socials.map((social) => social.label)).toEqual([
      'Facebook',
      'Twitter',
      'LinkedIn',
      'YouTube',
    ])
    for (const social of socials) {
      expect(['facebook', 'twitter', 'linkedin', 'youtube']).toContain(social.name)
    }
  })

  it('builds seeded picsum urls', () => {
    expect(imgUrl('newsprint-trend-1', 900, 600)).toBe(
      'https://picsum.photos/seed/newsprint-trend-1/900/600',
    )
  })

  it('ships three trending posts with authors and avatars', () => {
    expect(trendingPosts).toHaveLength(3)
    for (const post of trendingPosts) {
      expect(post.seed.startsWith('newsprint-trend-')).toBe(true)
      expect(post.categories.length).toBeGreaterThan(0)
      expect(post.date).toMatch(/2026$/)
      expect(post.title.length).toBeGreaterThan(0)
      expect(post.excerpt.length).toBeGreaterThan(0)
      expect(post.author.length).toBeGreaterThan(0)
      expect(post.avatar.startsWith('newsprint-avatar-')).toBe(true)
    }
  })

  it('ships three featured posts', () => {
    expect(featuredPosts).toHaveLength(3)
    expect(featuredPosts.map((post) => post.seed)).toEqual([
      'newsprint-feat-1',
      'newsprint-feat-2',
      'newsprint-feat-3',
    ])
  })

  it('ships four popular posts', () => {
    expect(popularPosts).toHaveLength(4)
    expect(popularPosts.map((post) => post.seed)).toEqual([
      'newsprint-pop-1',
      'newsprint-pop-2',
      'newsprint-pop-3',
      'newsprint-pop-4',
    ])
  })

  it('ships the Sports and Business category blocks with three posts each', () => {
    expect(categoryBlocks.map((block) => block.heading)).toEqual(['Sports', 'Business'])
    for (const block of categoryBlocks) {
      expect(block.posts).toHaveLength(3)
      for (const post of block.posts) {
        expect(post.excerpt).toBe('')
      }
    }
  })

  it('ships the three footer widget columns', () => {
    expect(footerWidgetColumns.map((column) => column.heading)).toEqual([
      'Categories',
      'Company',
      'Legal',
    ])
    expect(footerWidgetColumns[0]!.links).toEqual(['Business', 'Travel', 'Food', 'Technology'])
    expect(footerWidgetColumns[2]!.links).toEqual([
      'Terms & Conditions',
      'Privacy Policy',
      'Cookies',
    ])
  })
})
