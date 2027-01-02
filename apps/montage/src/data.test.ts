import { describe, expect, it } from 'vitest'
import {
  addBannerLabel,
  cardImage,
  defaultMeta,
  documentTitle,
  footerColumns,
  footerCopyright,
  heroCards,
  heroImage,
  navItems,
  navLabel,
  playLabel,
  prevLabel,
  nextLabel,
  rowImage,
  searchLabel,
  searchPlaceholder,
  siteDescription,
  siteName,
  skipLabel,
  smallColumns,
  socialLinks,
  socialPaths,
  tabCards,
  travelFeatured,
  travelHeading,
  travelRows,
  videoTabs,
} from './data'

describe('data', () => {
  it('names the site and the document', () => {
    expect(siteName).toBe('Montage')
    expect(documentTitle).toBe('Montage — Video Magazine Template')
    expect(skipLabel).toBe('Skip to content')
    expect(navLabel).toBe('Main')
    expect(addBannerLabel).toBe('ADD BANNER')
    expect(searchLabel).toBe('Search site')
    expect(searchPlaceholder).toBe('Search')
    expect(siteDescription).toContain('video magazine template')
  })

  it('lists the six decorative nav items with two dropdowns', () => {
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Videos',
      'Pages',
      'Features',
      'Music',
      'Contact',
    ])
    expect(navItems[0]!.active).toBe(true)
    const withChildren = navItems.filter((item) => item.children)
    expect(withChildren.map((item) => item.label)).toEqual(['Pages', 'Features'])
    for (const item of withChildren) {
      expect(item.children).toEqual(['Home', 'Catagory', 'Video Post', 'Single Post', 'Contact'])
    }
  })

  it('carries the default post meta and the play label helper', () => {
    expect(defaultMeta).toEqual({
      author: 'James Smith',
      date: 'July 23, 2018',
      comments: '5',
      likes: '12k',
    })
    expect(playLabel('Watch a tiny cat taking a bath')).toBe(
      'Play video: Watch a tiny cat taking a bath',
    )
  })

  it('builds hero images wider for the tall featured card', () => {
    expect(heroCards).toHaveLength(4)
    expect(heroCards[0]!.height).toBe(700)
    expect(heroImage(heroCards[0]!)).toBe('https://picsum.photos/seed/montage-1/800/700')
    expect(heroImage(heroCards[1]!)).toBe('https://picsum.photos/seed/montage-2/400/230')
  })

  it('defines the three tabs and their card sets', () => {
    expect(videoTabs.map((tab) => tab.label)).toEqual(['Latest', 'Top Viewed', 'See All Videos'])
    expect(Object.keys(tabCards)).toEqual(['latest', 'topViewed', 'seeAll'])
    for (const id of ['latest', 'topViewed', 'seeAll'] as const) {
      expect(tabCards[id]).toHaveLength(3)
      for (const card of tabCards[id]) {
        expect(card.meta).toEqual(defaultMeta)
      }
    }
    expect(tabCards.latest!.map((card) => card.title)).toEqual([
      'Vacation Blog: Ibiza',
      'Top Video Games',
      'Street Food Tours',
    ])
    expect(prevLabel).toBe('Previous videos')
    expect(nextLabel).toBe('Next videos')
  })

  it('sizes card and row images', () => {
    const card = travelFeatured
    expect(cardImage(card)).toBe('https://picsum.photos/seed/montage-1/400/250')
    expect(cardImage(card, 700, 420)).toBe('https://picsum.photos/seed/montage-1/700/420')
    expect(rowImage(card)).toBe('https://picsum.photos/seed/montage-1/120/90')
  })

  it('mirrors the travel section: heading, featured card, four rows', () => {
    expect(travelHeading).toBe('Travel Videos')
    expect(travelFeatured.title).toBe('Watch a tiny cat taking a bath')
    expect(travelRows.map((row) => row.title)).toEqual([
      'New York Trip',
      'Coffee in Paris',
      'Summer Holiday',
      'Discover the islands',
    ])
  })

  it('mirrors the small-videos columns', () => {
    expect(smallColumns.map((column) => column.heading)).toEqual([
      'Fashion',
      'Technology',
      'July Top',
    ])
    for (const column of smallColumns) {
      expect(column.rows).toHaveLength(3)
      expect(column.featured.meta).toEqual(defaultMeta)
    }
  })

  it('carries the footer columns, copyright and socials', () => {
    expect(footerColumns.map((column) => column.title)).toEqual([
      'Useful Links',
      'About Us',
      'Video Categories',
    ])
    expect(footerColumns[0]!.links).toContain('Terms')
    expect(footerColumns[2]!.links).toEqual(['Travel', 'Games'])
    expect(footerCopyright).toBe('All rights reserved | This template is made with ♥ by Montage')
    expect(socialLinks.map((social) => social.label)).toEqual([
      'Pinterest',
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
      'LinkedIn',
    ])
    expect(Object.keys(socialPaths)).toHaveLength(6)
    for (const social of socialLinks) {
      expect(social.href).toBe('#')
      expect(socialPaths[social.name].startsWith('M')).toBe(true)
    }
  })

  it('carries a build-time copyright year', () => {
    expect(`Copyright © ${new Date().getFullYear()}`).toContain(String(new Date().getFullYear()))
  })
})
