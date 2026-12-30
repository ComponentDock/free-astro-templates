import { describe, expect, it } from 'vitest'
import {
  aboutHeading,
  aboutText,
  bannerPosts,
  brandName,
  brandPaths,
  categories,
  categoriesHeading,
  contactAddress,
  contactEmail,
  contactHeading,
  contactPhone,
  creditBrand,
  creditPrefix,
  emailLabel,
  feedsHeading,
  imgUrl,
  importantLinks,
  linksHeading,
  menuCloseLabel,
  menuOpenLabel,
  navLinks,
  newsletterHeading,
  newsletterLabel,
  newsletterText,
  posts,
  popularFeeds,
  searchLabel,
  sidebarSearchLabel,
  socialLinks,
  socialTileLabel,
  socialTiles,
  subscribeLabel,
  toggleDarkLabel,
} from './data'

describe('data', () => {
  it('names the site, the menu labels and the nav links', () => {
    expect(brandName).toBe('Ochre')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(toggleDarkLabel).toBe('Toggle dark mode')
    expect(searchLabel).toBe('Search')
    expect(navLinks).toEqual(['Home', 'Archive', 'Category', 'Contact'])
  })

  it('builds seeded placeholder image URLs', () => {
    expect(imgUrl('ochre-banner-1', 700, 520)).toBe(
      'https://picsum.photos/seed/ochre-banner-1/700/520',
    )
    expect(imgUrl('ochre-p1', 640, 420)).toBe('https://picsum.photos/seed/ochre-p1/640/420')
  })

  it('exposes the four brand marks and the shared social list', () => {
    expect(Object.keys(brandPaths)).toEqual(['facebook', 'x', 'instagram', 'pinterest'])
    for (const path of Object.values(brandPaths)) {
      expect(path.startsWith('M')).toBe(true)
      expect(path.length).toBeGreaterThan(100)
    }
    expect(socialLinks.map((social) => social.label)).toEqual([
      'Facebook',
      'X',
      'Instagram',
      'Pinterest',
    ])
    expect(socialLinks.map((social) => social.name)).toEqual([
      'facebook',
      'x',
      'instagram',
      'pinterest',
    ])
  })

  it('describes the three banner posts', () => {
    expect(bannerPosts).toHaveLength(3)
    expect(bannerPosts.map((post) => post.seed)).toEqual([
      'ochre-banner-1',
      'ochre-banner-2',
      'ochre-banner-3',
    ])
    expect(bannerPosts.every((post) => post.category === 'Fashion / Life style')).toBe(true)
    expect(bannerPosts[0]!.title).toBe('All said replenish years void kind say void')
    expect(bannerPosts[0]!.date).toBe('Posted on April 15, 2026')
    expect(bannerPosts[2]!.title).toBe('Winged lesser beasts and fruitful days ahead')
    expect(bannerPosts[2]!.date).toBe('Posted on April 13, 2026')
  })

  it('describes the eight blog posts in order', () => {
    expect(posts).toHaveLength(8)
    expect(posts.map((post) => post.seed)).toEqual([
      'ochre-p1',
      'ochre-p2',
      'ochre-p3',
      'ochre-p4',
      'ochre-p5',
      'ochre-p6',
      'ochre-p7',
      'ochre-p8',
    ])
    expect(posts.map((post) => post.category)).toEqual([
      'Culture',
      'Creative Design',
      'Illustration',
      'Production',
      'Management',
      'Branding',
      'Lifestyle',
      'Culture',
    ])
    expect(posts[7]!.title).toBe('Notes from a studio by the river')
    expect(posts[7]!.date).toBe('Posted on April 5, 2026')
  })

  it('describes the sidebar widgets', () => {
    expect(sidebarSearchLabel).toBe('Search posts')
    expect(emailLabel).toBe('Email address')
    expect(subscribeLabel).toBe('Subscribe')
    expect(categoriesHeading).toBe('Categories')
    expect(feedsHeading).toBe('Popular Feeds')
    expect(categories).toEqual([
      'Culture',
      'Creative Design',
      'Illustration',
      'Production',
      'Management',
      'Branding',
    ])
    expect(popularFeeds).toHaveLength(3)
    expect(popularFeeds.map((feed) => feed.seed)).toEqual([
      'ochre-feed-1',
      'ochre-feed-2',
      'ochre-feed-3',
    ])
    expect(popularFeeds[0]!.title).toBe('Subdue lesser beast winged fruitful')
    expect(popularFeeds[0]!.date).toBe('April 3, 2026')
    expect(popularFeeds[1]!.date).toBe('March 28, 2026')
    expect(popularFeeds[2]!.date).toBe('March 19, 2026')
  })

  it('describes the social strip tiles', () => {
    expect(socialTileLabel(1)).toBe('Instagram tile 1')
    expect(socialTileLabel(6)).toBe('Instagram tile 6')
    expect(socialTiles).toHaveLength(6)
    expect(socialTiles.map((tile) => tile.seed)).toEqual([
      'ochre-social-1',
      'ochre-social-2',
      'ochre-social-3',
      'ochre-social-4',
      'ochre-social-5',
      'ochre-social-6',
    ])
  })

  it('describes the footer copy', () => {
    expect(aboutHeading).toBe('About Us')
    expect(aboutText).toContain('one small post at a time.')
    expect(contactHeading).toBe('Contact Info')
    expect(contactAddress).toBe('Address : Your address goes here')
    expect(contactPhone).toBe('Phone : +8880 44338899')
    expect(contactEmail).toBe('Email : hello@componentdock.com')
    expect(linksHeading).toBe('Important Link')
    expect(importantLinks).toEqual([
      'WHMCS-bridge',
      'Search Domain',
      'My Account',
      'Shopping Cart',
      'Our Main Shop',
    ])
    expect(newsletterHeading).toBe('Newsletter')
    expect(newsletterText).toContain('Appear creeping seasons under one light.')
    expect(newsletterLabel).toBe('Newsletter email')
    expect(creditPrefix).toBe('All rights reserved | This template is made with')
    expect(creditBrand).toBe('Component Dock')
  })
})
