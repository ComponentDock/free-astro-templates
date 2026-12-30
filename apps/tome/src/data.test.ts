import { describe, expect, it } from 'vitest'
import {
  activePage,
  blogEntries,
  brandName,
  copyrightBrand,
  copyrightLine,
  copyrightPrefix,
  heroIntervalMs,
  heroSlides,
  imgUrl,
  menuCloseLabel,
  menuOpenLabel,
  navLinks,
  nextPageLabel,
  pageCount,
  pageLabel,
  prevPageLabel,
  slideLabel,
} from './data'

describe('data', () => {
  it('names the site, the menu labels and the nav links', () => {
    expect(brandName).toBe('Tome')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(navLinks).toEqual(['Home', 'Fashion', 'Model', 'Travel', 'About us', 'Contact'])
  })

  it('builds seeded placeholder image URLs', () => {
    expect(imgUrl('tome-hero-1', 900, 1200)).toBe('https://picsum.photos/seed/tome-hero-1/900/1200')
    expect(imgUrl('tome-b1', 600, 400)).toBe('https://picsum.photos/seed/tome-b1/600/400')
  })

  it('describes the two hero slides and the autoplay interval', () => {
    expect(heroSlides).toHaveLength(2)
    expect(heroSlides.map((slide) => slide.seed)).toEqual(['tome-hero-1', 'tome-hero-2'])
    expect(heroSlides.map((slide) => slide.category)).toEqual(['Fashion', 'Model'])
    expect(heroSlides[0]!.headline).toBe('Popular Lifestyle with Fashion & Modeling')
    expect(heroIntervalMs).toBe(5000)
    expect(slideLabel(1)).toBe('Go to slide 1')
    expect(slideLabel(2)).toBe('Go to slide 2')
  })

  it('ships eight blog entries with reference copy', () => {
    expect(blogEntries).toHaveLength(8)
    expect(blogEntries.map((entry) => entry.seed)).toEqual([
      'tome-b1',
      'tome-b2',
      'tome-b3',
      'tome-b4',
      'tome-b5',
      'tome-b6',
      'tome-b7',
      'tome-b8',
    ])
    expect(blogEntries[0]!.heading).toBe('The Art of Layering: A Spring Style Guide')
    expect(blogEntries[7]!.heading).toBe('Sustainable Fashion: A Practical Primer')
    expect(new Set(blogEntries.map((entry) => entry.author))).toEqual(new Set(['Admin']))
    expect(blogEntries[0]!.date).toBe('July 29, 2026')
    expect(blogEntries[7]!.date).toBe('June 10, 2026')
  })

  it('labels the pagination controls and the credit line', () => {
    expect(pageCount).toBe(5)
    expect(activePage).toBe(1)
    expect(prevPageLabel).toBe('Previous page')
    expect(nextPageLabel).toBe('Next page')
    expect(pageLabel(3)).toBe('Page 3')
    expect(copyrightPrefix).toBe('Copyright ©')
    expect(copyrightLine).toBe('All rights reserved | This template is made with')
    expect(copyrightBrand).toBe('Component Dock')
  })
})
