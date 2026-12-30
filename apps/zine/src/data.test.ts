import { describe, expect, it } from 'vitest'
import {
  brandName,
  brandPaths,
  creditBrand,
  creditLabel,
  creditPrefix,
  footerSocials,
  heroCategory,
  heroSlides,
  heroTitle,
  imgUrl,
  loadMoreLabel,
  menuCloseLabel,
  menuOpenLabel,
  navLinks,
  posts,
  toggleDarkLabel,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(brandName).toBe('Zine')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(toggleDarkLabel).toBe('Toggle dark mode')
    expect(navLinks).toEqual(['Home', 'About', 'Contact'])
  })

  it('builds seeded placeholder image URLs', () => {
    expect(imgUrl('zine-hero-1', 1600, 900)).toBe('https://picsum.photos/seed/zine-hero-1/1600/900')
    expect(imgUrl('zine-p3', 770, 500)).toBe('https://picsum.photos/seed/zine-p3/770/500')
  })

  it('describes the hero slider post', () => {
    expect(heroSlides).toHaveLength(3)
    expect(heroSlides.map((slide) => slide.seed)).toEqual([
      'zine-hero-1',
      'zine-hero-2',
      'zine-hero-3',
    ])
    expect(heroCategory).toBe('Design')
    expect(heroTitle).toContain('design & digital studio')
  })

  it('ships six editorial posts in three layout variants', () => {
    expect(posts).toHaveLength(6)
    expect(posts.filter((post) => post.variant === 'text')).toHaveLength(2)
    expect(posts.filter((post) => post.variant === 'image-left')).toHaveLength(2)
    expect(posts.filter((post) => post.variant === 'image-right')).toHaveLength(2)
    // Image rows carry a seed; text rows do not.
    for (const post of posts) {
      if (post.variant === 'text') expect(post.seed).toBeUndefined()
      else expect(post.seed).toMatch(/^zine-p\d+$/)
    }
    const categories = new Set(posts.map((post) => post.category))
    expect([...categories].sort()).toEqual(['Handmade', 'Interior', 'Lifestyle', 'Packaging'])
  })

  it('labels the load-more button and the footer credit', () => {
    expect(loadMoreLabel).toBe('Load more articles')
    expect(footerSocials).toEqual(['Twitter', 'Linkedin', 'Dribbble', 'Instagram'])
    for (const name of footerSocials) expect(brandPaths[name]).toHaveLength(1)
    expect(creditLabel).toBe('Component Dock')
    expect(creditPrefix).toBe('All rights reserved | This template is made with')
    expect(creditBrand).toBe('Component Dock')
  })
})
