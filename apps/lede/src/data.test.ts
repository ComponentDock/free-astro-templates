import { describe, expect, it } from 'vitest'
import {
  adLabel,
  brandName,
  breakingNewsHeadline,
  breakingNewsLabel,
  emailAddress,
  editorsPickMini,
  editorsPickTitle,
  featurePost,
  footerWidgets,
  imgUrl,
  instagramFeedTitle,
  instagramTiles,
  latestNewsRows,
  latestNewsTitle,
  menuCloseLabel,
  menuOpenLabel,
  mostPopularRows,
  mostPopularTitle,
  navLinks,
  newsletterIntro,
  newsletterNote,
  newsletterPlaceholder,
  newsletterSubmitLabel,
  newsletterSuccess,
  newsletterTitle,
  phoneNumber,
  popularFeature,
  popularGrid,
  popularPostsTitle,
  postTypeLinks,
  relevantStoriesRows,
  relevantStoriesTitle,
  searchLabel,
  searchPlaceholder,
  socialLinks,
  socialNetworksTitle,
  socialRows,
  stackedPosts,
} from './data'

describe('data', () => {
  it('names the site, the contact lines and the menu labels', () => {
    expect(brandName).toBe('Lede')
    expect(phoneNumber).toBe('+440 012 3654 896')
    expect(emailAddress).toBe('support@lede.example')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(searchLabel).toBe('Search')
    expect(searchPlaceholder).toBe('Search Keyword')
    expect(adLabel).toBe('Advertisement')
  })

  it('lists the nav links and the post type links', () => {
    expect([...navLinks]).toEqual(['Home', 'Archive', 'Category', 'Post Types', 'About', 'Contact'])
    expect([...postTypeLinks]).toEqual([
      'Standard Post',
      'Image Post',
      'Gallery Post',
      'Video Post',
      'Audio Post',
    ])
  })

  it('builds seeded placeholder image URLs', () => {
    expect(imgUrl('lede-hero-1', 900, 600)).toBe('https://picsum.photos/seed/lede-hero-1/900/600')
  })

  it('describes the top bar social links', () => {
    expect(socialLinks.map((social) => social.label)).toEqual([
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
    ])
    // the port normalizes the four top-bar/footer glyphs to the sidebar's
    // Social Networks section (the reference ships dead `#dribbble` /
    // `#behance` anchors — see the spec's anchor table)
    for (const social of socialLinks) {
      expect(social.href).toBe('#social')
    }
  })

  it('shapes the hero posts', () => {
    expect(featurePost).toEqual({
      seed: 'lede-hero-1',
      tag: 'Food Habit',
      title: 'A Discount Toner Cartridge Is Better Than Ever.',
      meta: { author: 'Mark wiens', date: '03 April, 2018', comments: 6 },
    })
    expect(stackedPosts.map((post) => post.seed)).toEqual(['lede-hero-2', 'lede-hero-3'])
  })

  it('ships the breaking news ticker copy', () => {
    expect(breakingNewsLabel).toBe('Breaking News:')
    expect(breakingNewsHeadline).toBe('Astronomy Binoculars A Great Alternative')
  })

  it('shapes the story lists and their titles', () => {
    expect(latestNewsTitle).toBe('Latest News')
    expect(latestNewsRows.map((row) => row.seed)).toEqual([
      'lede-news-1',
      'lede-news-2',
      'lede-news-3',
      'lede-news-4',
    ])
    expect(popularPostsTitle).toBe('Popular Posts')
    expect(popularFeature.seed).toBe('lede-pop-1')
    expect(popularGrid.map((post) => post.seed)).toEqual(['lede-pop-2', 'lede-pop-3'])
    expect(relevantStoriesTitle).toBe('Relavent Stories')
    expect(relevantStoriesRows.map((row) => row.seed)).toEqual([
      'lede-rel-1',
      'lede-rel-2',
      'lede-rel-3',
    ])
    for (const row of [...latestNewsRows, ...popularGrid, ...relevantStoriesRows]) {
      expect(row.excerpt.length).toBeGreaterThan(0)
    }
  })

  it('shapes the sidebar widgets', () => {
    expect(editorsPickTitle).toBe("Editor's Pick")
    expect(editorsPickMini.map((post) => post.seed)).toEqual([
      'lede-side-2',
      'lede-side-3',
      'lede-side-4',
    ])
    expect(mostPopularTitle).toBe('Most Popular')
    expect(mostPopularRows).toHaveLength(4)
    expect(socialNetworksTitle).toBe('Social Networks')
    expect(socialRows.map((row) => row.tone)).toEqual(['fb', 'tw', 'yt', 'rss'])
    expect(socialRows[0]).toEqual({
      label: 'Facebook',
      count: '983 Likes',
      cta: 'Like our page',
      tone: 'fb',
    })
  })

  it('ships the newsletter copy', () => {
    expect(newsletterTitle).toBe('Newsletter')
    expect(newsletterIntro.length).toBeGreaterThan(0)
    expect(newsletterPlaceholder).toBe('Email Address')
    expect(newsletterSubmitLabel).toBe('Subcribe')
    expect(newsletterNote).toBe('You can unsubscribe us at any time')
    expect(newsletterSuccess).toBe('Thanks! You are now subscribed.')
  })

  it('shapes the footer widgets, instagram tiles and copyright parts', () => {
    expect(footerWidgets.map((widget) => widget.title)).toEqual([
      'Top Products',
      'Quick Links',
      'Features',
      'Resources',
    ])
    for (const widget of footerWidgets) {
      expect(widget.links).toHaveLength(4)
    }
    expect(instagramFeedTitle).toBe('Instragram Feed')
    expect(instagramTiles).toHaveLength(8)
    expect(instagramTiles[0]).toEqual({ seed: 'lede-ig-1' })
    expect(instagramTiles[7]).toEqual({ seed: 'lede-ig-8' })
  })
})
