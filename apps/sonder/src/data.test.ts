import { describe, expect, it } from 'vitest'
import {
  archives,
  blogPosts,
  imgUrl,
  copyright,
  credit,
  currentPage,
  dropdowns,
  featuredPosts,
  navLinks,
  newsletterBlurb,
  newsletterError,
  newsletterLabel,
  newsletterPlaceholder,
  newsletterSubmitLabel,
  newsletterSuccess,
  newsletterTitle,
  paginationPages,
  popularPosts,
  quickLinks,
  searchPlaceholder,
  siteName,
  skipLabel,
  socialLabels,
  socialLinks,
  tagCloud,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(siteName).toBe('Sonder')
    expect(searchPlaceholder).toBe('Search...')
    expect(skipLabel).toBe('Skip to main content')
    expect(imgUrl('sonder-featured-1', 800, 1000)).toBe(
      'https://picsum.photos/seed/sonder-featured-1/800/1000',
    )
    expect(copyright).toBe('© Copyright Sonder 2038')
    expect(credit).toContain('Component Dock')
  })

  it('lists the plain nav links and both dropdowns', () => {
    expect(navLinks).toEqual(['Home', 'Styles', 'About', 'Contact'])
    expect(dropdowns.map((dropdown) => dropdown.label)).toEqual(['Categories', 'Blog'])
    expect(dropdowns[0]!.items).toEqual([
      'Lifestyle',
      'Health',
      'Family',
      'Management',
      'Travel',
      'Work',
    ])
    expect(dropdowns[1]!.items).toEqual([
      'Video Post',
      'Audio Post',
      'Gallery Post',
      'Standard Post',
    ])
  })

  it('defines three featured posts with unique seeds', () => {
    expect(featuredPosts).toHaveLength(3)
    expect(new Set(featuredPosts.map((post) => post.seed)).size).toBe(3)
    expect(featuredPosts[0]!.big).toBe(true)
    expect(featuredPosts[1]!.big).toBeUndefined()
    expect(featuredPosts.map((post) => post.category)).toEqual(['Music', 'Management', 'LifeStyle'])
    expect(featuredPosts[0]!.title).toContain('Music Preference')
  })

  it('defines six standard posts and exactly one quote card', () => {
    expect(blogPosts).toHaveLength(7)
    const standards = blogPosts.filter((post) => post.kind === 'standard')
    const quotes = blogPosts.filter((post) => post.kind === 'quote')
    expect(standards).toHaveLength(6)
    expect(quotes).toHaveLength(1)
    for (const post of standards) {
      expect(post.seed!.startsWith('sonder-post-')).toBe(true)
      expect(post.excerpt).toBeTruthy()
      expect(post.tags!.length).toBeGreaterThan(0)
      expect(post.author).toBe('John Doe')
    }
    expect(quotes[0]!.attribution).toBe('Esther Banks')
    expect(quotes[0]!.quote).toContain('memorable and meaningful')
  })

  it('defines pagination with page 2 current', () => {
    expect(paginationPages).toEqual(['1', '2', '3', '4', '5'])
    expect(currentPage).toBe('2')
    expect(paginationPages).toContain(currentPage)
  })

  it('defines four popular posts and an eleven-chip tag cloud', () => {
    expect(popularPosts).toHaveLength(4)
    for (const post of popularPosts) {
      expect(post.seed.startsWith('sonder-popular-')).toBe(true)
      expect(post.author).toBe('John Doe')
    }
    expect(tagCloud).toHaveLength(11)
    expect(tagCloud).toContain('Self-Help')
    expect(tagCloud).toContain('Vacation')
  })

  it('defines the footer columns and socials', () => {
    expect(quickLinks).toEqual(['Home', 'Blog', 'Styles', 'About', 'Contact', 'Privacy Policy'])
    expect(archives).toEqual(['January', 'December', 'November', 'October', 'September', 'August'])
    expect(socialLinks).toEqual(['facebook', 'twitter', 'instagram', 'pinterest', 'linkedin'])
    expect(socialLabels.facebook).toBe('Facebook')
    expect(socialLabels.pinterest).toBe('Pinterest')
    expect(socialLabels.linkedin).toBe('LinkedIn')
  })

  it('defines the newsletter copy and messages', () => {
    expect(newsletterTitle).toBe('Our Newsletter')
    expect(newsletterBlurb).toContain('Sit debitis')
    expect(newsletterLabel).toBe('Email address')
    expect(newsletterPlaceholder).toBe('Your Email Address')
    expect(newsletterSubmitLabel).toBe('Send')
    expect(newsletterError).toBe('Please enter a valid email address.')
    expect(newsletterSuccess).toBe('Thank you for subscribing!')
  })
})
