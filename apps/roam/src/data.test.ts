import { describe, expect, it } from 'vitest'
import {
  backToTopLabel,
  brandName,
  brandTagline,
  categoryCards,
  copyrightText,
  creditText,
  heroSlides,
  imgUrl,
  latestPosts,
  loadMoreLabel,
  navLinks,
  newsletterHeading,
  placeCards,
  popularPosts,
  readMoreLabel,
  searchLabel,
  socialLabels,
  socialLinks,
  subscribeLabel,
  subscribePlaceholder,
} from './data'

describe('data', () => {
  it('ships the brand and seven nav links, each anchored to a section', () => {
    expect(brandName).toBe('Roam')
    expect(brandTagline).toBe('TRAVEL BLOG')
    expect(navLinks.map((link) => link.label)).toEqual([
      'Home',
      'Category',
      'Archive',
      'Pages',
      'Elements',
      'Post Details',
      'Contact',
    ])
    expect(navLinks.map((link) => link.href)).toEqual([
      '#home',
      '#categories',
      '#latest',
      '#places',
      '#popular',
      '#latest',
      '#footer',
    ])
    expect(searchLabel).toBe('Search')
  })

  it('builds seeded picsum urls', () => {
    expect(imgUrl('roam-hero-1', 1600, 900)).toBe('https://picsum.photos/seed/roam-hero-1/1600/900')
    expect(imgUrl('roam-popular-7', 160, 160)).toBe(
      'https://picsum.photos/seed/roam-popular-7/160/160',
    )
  })

  it('has three hero slides with dates, comments and headlines', () => {
    expect(heroSlides).toHaveLength(3)
    expect(heroSlides.map((slide) => slide.headline)).toEqual([
      'Night Stand Out',
      'Wander Beyond the Map',
      'Where the Road Ends',
    ])
    expect(heroSlides.map((slide) => slide.date)).toEqual([
      'March 14, 2018',
      'March 12, 2018',
      'March 10, 2018',
    ])
    expect(heroSlides.map((slide) => slide.comments)).toEqual(['05', '04', '07'])
    expect(heroSlides[0]!.seed).toBe('roam-hero-1')
  })

  it('lists six category cards', () => {
    expect(categoryCards.map((card) => card.title)).toEqual([
      'Waterfall Travel',
      'Mountain Escape',
      'Coastal Getaway',
      'Desert Journey',
      'Forest Trails',
      'Island Hopping',
    ])
    expect(categoryCards[0]!.seed).toBe('roam-cat-1')
    expect(categoryCards[5]!.seed).toBe('roam-cat-6')
  })

  it('lists four latest posts', () => {
    expect(latestPosts).toHaveLength(4)
    expect(latestPosts[0]!.title).toBe('A Sunrise Over the Old Vineyards')
    expect(latestPosts[3]).toEqual({
      seed: 'roam-latest-4',
      title: 'Camping Under a Sea of Stars',
      date: 'March 8, 2018',
      comments: '03',
    })
    expect(loadMoreLabel).toBe('Load More Posts')
  })

  it('defines six place cards with the reference offsets', () => {
    expect(placeCards.map((place) => place.offset)).toEqual([
      'md:mt-[480px]',
      'md:mt-[240px]',
      'md:mt-0',
      'md:mt-0',
      'md:mt-0',
      'md:mt-[240px]',
    ])
    expect(placeCards[0]!.title).toBe('Waterfall Mountain Visit')
    expect(placeCards[5]!.title).toBe('Island Lighthouses')
    for (const place of placeCards) {
      expect(place.excerpt.length).toBeGreaterThan(40)
    }
  })

  it('lists seven popular posts with unique titles', () => {
    expect(popularPosts).toHaveLength(7)
    expect(new Set(popularPosts.map((post) => post.title)).size).toBe(7)
    expect(popularPosts[0]!.title).toBe('The Lost Railways of the Highlands')
    expect(popularPosts[6]).toEqual({
      seed: 'roam-popular-7',
      title: 'Hiking Trails Above the Clouds',
      date: 'March 2, 2018',
      comments: '07',
    })
  })

  it('defines the newsletter, socials and footer copy', () => {
    expect(newsletterHeading).toBe('Stay updated with our latest trends')
    expect(subscribePlaceholder).toBe('Enter Email')
    expect(subscribeLabel).toBe('Subscribe')
    expect(readMoreLabel).toBe('Read More')
    expect(socialLinks).toEqual(['facebook', 'twitter', 'dribbble', 'behance'])
    expect(socialLabels.facebook).toBe('Facebook')
    expect(socialLabels.behance).toBe('Behance')
    expect(copyrightText).toBe('© 2026 Roam. All rights reserved.')
    expect(creditText).toBe('Crafted for wanderers, near and far.')
    expect(backToTopLabel).toBe('Back to top')
  })
})
