import { describe, expect, it } from 'vitest'
import {
  documentTitle,
  filterBarLabel,
  footerCopyright,
  gallerySectionLabel,
  galleryTiles,
  heroHeading,
  heroSectionLabel,
  navItems,
  navLabel,
  photoFilters,
  siteName,
  skipLabel,
  socialLinks,
  tileLinkLabel,
} from './data'

describe('data', () => {
  it('names the site and the document', () => {
    expect(siteName).toBe('Aperture')
    expect(documentTitle).toBe('Aperture — Photography Template')
    expect(skipLabel).toBe('Skip to content')
    expect(navLabel).toBe('Primary')
  })

  it('describes the five nav items with one dropdown', () => {
    expect(navItems).toHaveLength(5)
    expect(navItems.filter((item) => item.children)).toHaveLength(1)
    expect(navItems[0]).toMatchObject({ label: 'Home', href: '#home', active: true })
    expect(navItems[1]).toMatchObject({ label: 'Albums', href: '#gallery' })
    expect(navItems[2]!.children).toEqual(['Albums Details', 'Blog Details'])
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Albums',
      'About',
      'Blog',
      'Contact',
    ])
  })

  it('names the hero and gallery sections', () => {
    expect(heroSectionLabel).toBe('Welcome')
    expect(heroHeading).toBe(
      'Hello! Welcome to Aperture photo gallery With Creative & Unique Style',
    )
    expect(gallerySectionLabel).toBe('Photo gallery')
    expect(filterBarLabel).toBe('Filter photos by category')
  })

  it('offers the All filter plus five categories', () => {
    expect(photoFilters.map((filter) => filter.label)).toEqual([
      'All',
      'Photography',
      'Travel',
      'Nature',
      'Fashion',
      'Life Style',
    ])
    expect(photoFilters.map((filter) => filter.tag)).toEqual([
      'all',
      'photo',
      'travel',
      'natural',
      'fashion',
      'lifestyle',
    ])
  })

  it('ships twenty tiles across the five categories', () => {
    expect(galleryTiles).toHaveLength(20)
    const byTag = (tag: string) => galleryTiles.filter((tile) => tile.tag === tag).length
    expect(byTag('photo')).toBe(5)
    expect(byTag('travel')).toBe(3)
    expect(byTag('natural')).toBe(5)
    expect(byTag('fashion')).toBe(3)
    expect(byTag('lifestyle')).toBe(4)
    for (const tile of galleryTiles) {
      expect(tile.seed).toMatch(/^aperture-\d{1,2}$/)
      expect(tile.height).toBeGreaterThan(0)
      expect(tileLinkLabel(tile.title)).toBe(`View photo: ${tile.title}`)
    }
  })

  it('builds the footer copy and social links', () => {
    expect(footerCopyright).toBe('All rights reserved | Made with ♥ by Aperture')
    expect(socialLinks.map((link) => link.label)).toEqual(['Facebook', 'Twitter', 'Instagram'])
    for (const link of socialLinks) {
      expect(link.href).toBe('#')
    }
  })
})
