import { describe, expect, it } from 'vitest'
import {
  authorAvatar,
  categoriesLinks,
  documentTitle,
  entries,
  featuredSlides,
  footerAboutParagraphs,
  goToSlideLabel,
  imgUrl,
  lastPage,
  menuCloseLabel,
  menuOpenLabel,
  navSections,
  paginationPages,
  popularPosts,
  siteLinks,
  siteName,
  skipLabel,
  socialIcons,
  socialLabels,
  type SocialName,
} from './data'

describe('data', () => {
  it('builds seeded picsum URLs', () => {
    expect(imgUrl('parchment-1', 1600, 900)).toBe('https://picsum.photos/seed/parchment-1/1600/900')
  })

  it('shares one author avatar seed everywhere', () => {
    expect(authorAvatar).toBe('https://picsum.photos/seed/parchment-22/84/84')
  })

  it('carries the page identity', () => {
    expect(siteName).toBe('parchment.')
    expect(documentTitle).toBe('Parchment — Minimal Blog Template')
    expect(skipLabel).toBe('Skip to content')
  })

  it('describes the nav with two dropdown sections', () => {
    expect(navSections.map((item) => item.label)).toEqual([
      'Home',
      'Categories',
      'Blog',
      'Styles',
      'About',
      'Contact',
    ])
    expect(navSections[0]!.current).toBe(true)
    expect(navSections[1]!.children!.map((child) => child.label)).toEqual([
      'Lifestyle',
      'Health',
      'Family',
      'Management',
      'Travel',
      'Work',
    ])
    expect(navSections[2]!.children!.map((child) => child.label)).toEqual([
      'Video Post',
      'Audio Post',
      'Standard Post',
    ])
    expect(navSections[3]!.children).toBeUndefined()
  })

  it('ships the mobile menu labels', () => {
    expect(menuOpenLabel).toBe('Open navigation menu')
    expect(menuCloseLabel).toBe('Close navigation menu')
  })

  it('ships three featured slides with unique seeds', () => {
    expect(featuredSlides).toHaveLength(3)
    expect(new Set(featuredSlides.map((slide) => slide.seed)).size).toBe(3)
    expect(featuredSlides[0]!.category).toBe('Music')
    expect(featuredSlides[1]!.category).toBe('Management')
    expect(featuredSlides[2]!.category).toBe('LifeStyle')
    expect(goToSlideLabel(3)).toBe('Go to slide 3')
  })

  it('ships twelve entries with unique seeds', () => {
    expect(entries).toHaveLength(12)
    expect(new Set(entries.map((entry) => entry.seed)).size).toBe(12)
    for (const entry of entries) {
      expect(entry.seed).toMatch(/^parchment-\d+$/)
      expect(entry.title).not.toBe('')
      expect(entry.date).not.toBe('')
    }
  })

  it('ships the pagination window', () => {
    expect(paginationPages).toEqual([1, 2, 3, 4, 5, '…', 8])
    expect(lastPage).toBe(8)
  })

  it('ships six popular posts', () => {
    expect(popularPosts).toHaveLength(6)
    for (const post of popularPosts) {
      expect(post.meta.startsWith('By John Doe on ')).toBe(true)
    }
  })

  it('ships the categories and site links lists', () => {
    expect(categoriesLinks).toEqual([
      'Lifestyle',
      'Travel',
      'Recipes',
      'Management',
      'Health',
      'Creativity',
    ])
    expect(siteLinks).toEqual(['Home', 'Blog', 'Styles', 'About', 'Contact', 'Privacy Policy'])
  })

  it('ships three about paragraphs', () => {
    expect(footerAboutParagraphs).toHaveLength(3)
    for (const paragraph of footerAboutParagraphs) {
      expect(paragraph.length).toBeGreaterThan(50)
    }
  })

  it('ships five social brand icons with labels and path data', () => {
    const names: SocialName[] = ['facebook', 'twitter', 'instagram', 'pinterest', 'google']
    expect(Object.keys(socialIcons).sort()).toEqual([...names].sort())
    for (const name of names) {
      expect(socialLabels[name]).not.toBe('')
      expect(socialIcons[name]!.path.length).toBeGreaterThan(100)
      expect(socialIcons[name]!.viewBox).toMatch(/^0 0 \d+ \d+$/)
    }
  })
})
