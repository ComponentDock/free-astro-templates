import { describe, expect, it } from 'vitest'
import {
  aboutHeading,
  aboutText,
  brandName,
  brandPaths,
  categoryColumns,
  chipColors,
  componentDockName,
  componentDockUrl,
  connectHeading,
  featuredEntries,
  footerCopyright,
  footerCredit,
  footerCreditUrl,
  heroLabel,
  heroSlides,
  imgUrl,
  inspirationLinks,
  menuCloseLabel,
  menuToggleLabel,
  mobileMenuLabel,
  mobileNavLabel,
  navLinks,
  navTargets,
  nextSlideLabel,
  popularFeatured,
  popularHeading,
  popularRows,
  previousSlideLabel,
  primaryNavLabel,
  quickMenuHeading,
  quickMenuLeft,
  quickMenuRight,
  retroCards,
  retroLabel,
  socialLabels,
  socialLinks,
  subscribeConfirmation,
  subscribeHeading,
  subscribeLabel,
  subscribePlaceholder,
  subscribeText,
  viewAllLabel,
} from './data'

describe('data', () => {
  it('ships the brand, nav links and chrome labels', () => {
    expect(brandName).toBe('Trailhead')
    expect(primaryNavLabel).toBe('Primary')
    expect(mobileMenuLabel).toBe('Mobile menu')
    expect(mobileNavLabel).toBe('Mobile')
    expect(menuToggleLabel).toBe('Toggle menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(heroLabel).toBe('Featured stories')
    expect(retroLabel).toBe('Photo highlights')
    expect(viewAllLabel).toBe('View All')
    expect(popularHeading).toBe('Popular Posts')
    expect(navLinks).toEqual(['Homepage', 'Lifestyle', 'Inspiration', 'Technology', 'Latest'])
    expect(inspirationLinks).toEqual(['Architect', 'Minimal', 'Interior', 'Furniture'])
    expect(navTargets).toEqual({
      Homepage: '#home',
      Lifestyle: '#popular',
      Inspiration: '#highlights',
      Technology: '#featured',
      Latest: '#categories',
    })
    expect(socialLinks).toEqual(['facebook', 'twitter', 'instagram', 'rss', 'envelope'])
    expect(Object.keys(brandPaths)).toEqual([...socialLinks])
    for (const name of socialLinks) {
      expect(brandPaths[name].startsWith('M')).toBe(true)
    }
    expect(socialLabels).toEqual({
      facebook: 'Facebook',
      twitter: 'Twitter',
      instagram: 'Instagram',
      rss: 'RSS',
      envelope: 'Email',
    })
  })

  it('ships slide labels and builds seeded picsum urls', () => {
    expect(previousSlideLabel).toBe('Previous slide')
    expect(nextSlideLabel).toBe('Next slide')
    expect(imgUrl('trailhead-hero-1', 1600, 800)).toBe(
      'https://picsum.photos/seed/trailhead-hero-1/1600/800',
    )
  })

  it('maps every category to its chip colour', () => {
    expect(chipColors).toEqual({
      nature: 'bg-nature',
      travel: 'bg-travel',
      lifestyle: 'bg-lifestyle',
      sports: 'bg-sports',
    })
  })

  it('ships two hero slides with chip, title, byline and date', () => {
    expect(heroSlides).toHaveLength(2)
    for (const slide of heroSlides) {
      expect(slide.title.length).toBeGreaterThan(0)
      expect(slide.chipLabel.length).toBeGreaterThan(0)
      expect(slide.author.startsWith('By ')).toBe(true)
      expect(slide.date.length).toBeGreaterThan(0)
      expect(slide.seed.startsWith('trailhead-hero-')).toBe(true)
    }
    expect(new Set(heroSlides.map((slide) => slide.seed)).size).toBe(2)
  })

  it('ships three featured entries with distinct seeds', () => {
    expect(featuredEntries).toHaveLength(3)
    expect(new Set(featuredEntries.map((entry) => entry.seed)).size).toBe(3)
    expect(featuredEntries.map((entry) => entry.chipLabel)).toEqual([
      'Travel',
      'Lifestyle',
      'Nature',
    ])
  })

  it('ships four retro cards with exactly one tall card', () => {
    expect(retroCards).toHaveLength(4)
    expect(retroCards.filter((card) => card.tall)).toHaveLength(1)
    expect(retroCards[0]!.tall).toBe(true)
    expect(retroCards.filter((card) => !card.tall)).toHaveLength(3)
  })

  it('ships popular posts: one featured entry and three rows', () => {
    expect(popularFeatured.seed).toBe('trailhead-popular-1')
    expect(popularFeatured.excerpt.length).toBeGreaterThan(0)
    expect(popularRows).toHaveLength(3)
    expect(popularRows.map((post) => post.seed)).toEqual([
      'trailhead-popular-2',
      'trailhead-popular-3',
      'trailhead-popular-4',
    ])
  })

  it('ships four category columns with one featured and three small posts each', () => {
    expect(categoryColumns.map((column) => column.heading)).toEqual([
      'Sports',
      'Travel',
      'Lifestyle',
      'Nature',
    ])
    for (const column of categoryColumns) {
      expect(column.small).toHaveLength(3)
      expect(column.featured.excerpt.length).toBeGreaterThan(0)
      expect(column.featured.author.startsWith('By ')).toBe(true)
    }
  })

  it('ships the footer copy and the Component Dock credit', () => {
    expect(aboutHeading).toBe('About Us')
    expect(aboutText).toContain('Trailhead')
    expect(quickMenuHeading).toBe('Quick Menu')
    expect(quickMenuLeft).toEqual(['About Us', 'Advertise', 'Careers', 'Subscribes'])
    expect(quickMenuRight).toEqual(['Travel', 'Lifestyle', 'Sports', 'Nature'])
    expect(subscribeHeading).toBe('Subscribe')
    expect(subscribeText.length).toBeGreaterThan(0)
    expect(subscribePlaceholder).toBe('Email address')
    expect(subscribeLabel).toBe('Subscribe')
    expect(subscribeConfirmation).toBe('Thanks for subscribing!')
    expect(connectHeading).toBe('Connect With Us')
    expect(footerCopyright(2026)).toBe('Copyright © 2026 All rights reserved')
    expect(footerCredit).toBe('This template is made with ♥ by Component Dock')
    expect(footerCreditUrl).toBe('https://www.componentdock.com/')
    expect(componentDockName).toBe('Component Dock')
    expect(componentDockUrl).toBe('https://www.componentdock.com/')
  })
})
