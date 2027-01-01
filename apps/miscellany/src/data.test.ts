import { describe, expect, it } from 'vitest'
import {
  blogCards,
  cardExcerpt,
  darkToggleLabel,
  documentTitle,
  footerArchive,
  footerCopyright,
  footerNavigational,
  footerRecentPosts,
  footerTags,
  heroDotLabel,
  heroSlides,
  instagramTileLabel,
  instagramTiles,
  navItems,
  paginationPages,
  siteName,
  skipLabel,
  videoPlayLabel,
} from './data'

describe('data', () => {
  it('names the site and the document', () => {
    expect(siteName).toBe('Miscellany')
    expect(documentTitle).toBe('Miscellany — Blog Template')
    expect(skipLabel).toBe('Skip to content')
  })

  it('describes the six nav items with one dropdown', () => {
    expect(navItems).toHaveLength(6)
    expect(navItems.filter((item) => item.children)).toHaveLength(1)
    expect(navItems[0]).toMatchObject({ label: 'Home', href: '#home', active: true })
    expect(navItems[1]!.children).toEqual(['Blog Single', 'Video', 'Read', 'Lifestyle'])
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Blog',
      'Event',
      'Travel',
      'About Me',
      'Contact',
    ])
  })

  it('builds the toggle and dot labels', () => {
    expect(darkToggleLabel(false)).toBe('Switch to dark mode')
    expect(darkToggleLabel(true)).toBe('Switch to light mode')
    expect(heroDotLabel(0)).toBe('Go to slide 1')
    expect(heroDotLabel(3)).toBe('Go to slide 4')
  })

  it('ships four hero slides with the shared meta line', () => {
    expect(heroSlides).toHaveLength(4)
    for (const slide of heroSlides) {
      expect(slide.category).toBe('Events')
      expect(slide.date).toBe('20 March 2018')
      expect(slide.author).toBe('Rich')
      expect(slide.seed).toMatch(/^miscellany-hero-\d$/)
    }
    expect(heroSlides[0]!.title).toBe('How a website designer began customizing and designing')
  })

  it('lays out thirteen blog cards with one slider, one video, two wide', () => {
    expect(blogCards).toHaveLength(13)
    expect(blogCards.filter((card) => card.slider)).toHaveLength(1)
    expect(blogCards.filter((card) => card.video)).toHaveLength(1)
    expect(blogCards.filter((card) => card.wide)).toHaveLength(2)
    expect(blogCards[6]).toMatchObject({ video: true, wide: true, category: 'Watch' })
    expect(new Set(blogCards.map((card) => card.seed)).size).toBe(13)
    expect(cardExcerpt).toContain('Duden')
    expect(videoPlayLabel).toBe('Play video')
  })

  it('paginates over four pages', () => {
    expect(paginationPages).toEqual([1, 2, 3, 4])
  })

  it('ships eight Instagram tiles with numbered labels', () => {
    expect(instagramTiles).toHaveLength(8)
    expect(instagramTiles[0]).toBe('miscellany-instagram-1')
    expect(instagramTiles[7]).toBe('miscellany-instagram-8')
    expect(instagramTileLabel(0)).toBe('Instagram photo 1')
    expect(instagramTileLabel(7)).toBe('Instagram photo 8')
  })

  it('describes the footer columns', () => {
    expect(footerNavigational).toEqual([
      'Home',
      'About Me',
      'Blog',
      'Travel',
      'Lifestyle',
      'Fashion',
      'Health',
    ])
    expect(footerRecentPosts).toHaveLength(3)
    expect(footerRecentPosts[0]).toMatchObject({ title: 'Be a designer', date: '25 March 2018' })
    expect(footerArchive).toEqual([
      'February 2018',
      'January 2018',
      'December 2017',
      'November 2017',
      'October 2017',
      'September 2017',
    ])
    expect(footerTags).toHaveLength(19)
    expect(footerTags[0]).toBe('Modeling')
    expect(footerCopyright).toBe('All rights reserved | Made with ♥ by Miscellany')
  })
})
