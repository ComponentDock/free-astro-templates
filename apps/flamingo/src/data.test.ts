import { describe, expect, it } from 'vitest'
import {
  adAlt,
  adImage,
  aboutText,
  author,
  authorSocials,
  blogPosts,
  brandName,
  categories,
  copyrightText,
  creditText,
  emailPlaceholder,
  featuredPosts,
  followHeading,
  footerSocials,
  imgUrl,
  instagramSeeds,
  menuToggleLabel,
  navLinks,
  nextLabel,
  newsletterHeading,
  pagesDropdown,
  paginationPages,
  popularPosts,
  previousLabel,
  searchLabel,
  searchPlaceholder,
  socialLabels,
  subscribeLabel,
  tags,
} from './data'

describe('data', () => {
  it('ships the brand and five nav links, each anchored to a real section', () => {
    expect(brandName).toBe('Flamingo')
    expect(navLinks.map((link) => link.label)).toEqual([
      'Home',
      'Category',
      'Archive',
      'Pages',
      'Contact',
    ])
    expect(navLinks.map((link) => link.href)).toEqual([
      '#home',
      '#categories',
      '#posts',
      '#pages',
      '#footer',
    ])
    expect(pagesDropdown.map((item) => item.label)).toEqual(['Blog Details', 'Elements'])
    for (const item of pagesDropdown) expect(item.href).toBe('#posts')
    expect(searchLabel).toBe('Search')
    expect(menuToggleLabel).toBe('Toggle menu')
  })

  it('builds seeded picsum URLs', () => {
    expect(imgUrl('flamingo-hero-1', 600, 750)).toBe(
      'https://picsum.photos/seed/flamingo-hero-1/600/750',
    )
  })

  it('ships four featured cards with category, headline, excerpt and meta', () => {
    expect(featuredPosts).toHaveLength(4)
    for (const post of featuredPosts) {
      expect(post.seed.startsWith('flamingo-hero-')).toBe(true)
      expect(post.category).toBeTruthy()
      expect(post.headline).toBeTruthy()
      expect(post.excerpt.length).toBeGreaterThan(20)
      expect(post.date).toMatch(/^[A-Z][a-z]+ \d{1,2}, \d{4}$/)
      expect(post.comments).toMatch(/^\d{2}$/)
    }
    expect(featuredPosts[0]!.headline).toBe('Nest Protect: 2nd Gen Smoke + CO Alarm')
  })

  it('ships six blog posts, four full-width and two small', () => {
    expect(blogPosts).toHaveLength(6)
    const full = blogPosts.filter((post) => !post.small)
    const small = blogPosts.filter((post) => post.small)
    expect(full).toHaveLength(4)
    expect(small).toHaveLength(2)
    expect(small.map((post) => post.headline)).toEqual([
      'Mornings Belong to the Window Seat',
      'The Lost Art of the Handwritten List',
    ])
    for (const post of blogPosts) expect(post.seed.startsWith('flamingo-post-')).toBe(true)
  })

  it('ships the pagination and its labels', () => {
    expect(paginationPages).toEqual(['01', '02', '03', '04', '09'])
    expect(previousLabel).toBe('Previous')
    expect(nextLabel).toBe('Next')
  })

  it('ships the author widget copy', () => {
    expect(searchPlaceholder).toBe('Search Posts')
    expect(author.name).toBe('Charlie Barber')
    expect(author.role).toBe('Senior blog writer')
    expect(author.avatar).toContain('seed/flamingo-author')
    expect(author.bio).toContain('gadgets, travel')
    expect([...authorSocials]).toEqual(['facebook', 'twitter', 'github', 'behance'])
  })

  it('ships four popular posts with relative times', () => {
    expect(popularPosts).toHaveLength(4)
    expect(popularPosts[0]!.title).toBe('Space The Final Frontier')
    for (const post of popularPosts) expect(post.time).toMatch(/^\d{2} Hours ago$/)
  })

  it('ships the ad banner', () => {
    expect(adImage).toContain('seed/flamingo-ad/300/250')
    expect(adAlt).toBe('Advertisement banner')
  })

  it('ships seven counted categories', () => {
    expect(categories.map(({ label, count }) => `${label} ${count}`)).toEqual([
      'Technology 37',
      'Lifestyle 24',
      'Fashion 59',
      'Art 29',
      'Food 15',
      'Architecture 9',
      'Adventure 44',
    ])
  })

  it('ships twelve tags', () => {
    expect(tags).toHaveLength(12)
    expect(tags.filter((tag) => tag === 'Fashion')).toHaveLength(2)
  })

  it('ships the footer copy, eight Instagram thumbs and the socials', () => {
    expect(aboutText).toContain('gadgets, travel, food')
    expect(newsletterHeading).toBe('Stay updated with our latest trends')
    expect(emailPlaceholder).toBe('Email Address')
    expect(subscribeLabel).toBe('Subscribe')
    expect(instagramSeeds).toHaveLength(8)
    expect(instagramSeeds[0]).toBe('flamingo-instagram-1')
    expect(instagramSeeds[7]).toBe('flamingo-instagram-8')
    expect(followHeading).toBe('Let us be social')
    expect([...footerSocials]).toEqual(['facebook', 'twitter', 'dribbble', 'behance'])
    expect(socialLabels).toEqual({
      facebook: 'Facebook',
      twitter: 'Twitter',
      github: 'GitHub',
      dribbble: 'Dribbble',
      behance: 'Behance',
    })
    expect(copyrightText).toBe('© 2026 Flamingo. All rights reserved.')
    expect(creditText).toBe('Crafted with warmth and a little noise.')
  })
})
