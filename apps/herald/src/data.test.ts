import { describe, expect, it } from 'vitest'
import {
  articlesByAuthorTitle,
  bannerCardTitle,
  breakingLabel,
  closeMenuLabel,
  dateLine,
  dropdownPages,
  featuredVideoTitle,
  followerRows,
  footerBottomLinks,
  footerBlurb,
  footerRecentPosts,
  footerVideoPosts,
  gridCategories,
  heroCards,
  imgUrl,
  locationLine,
  madeWithText,
  mostRead,
  mostReadTitle,
  navItems,
  newsletterBlurb,
  newsletterError,
  newsletterPlaceholder,
  newsletterSuccess,
  newsletterTitle,
  openMenuLabel,
  ourWorkLinks,
  politics,
  quickLinks,
  recentNews,
  recentNewsTitle,
  reporterRole,
  reviewCard,
  sideNews,
  siteName,
  sport,
  stayConnectTitle,
  subscribeLabel,
  timeLine,
  todayFeatured,
  todayFeaturedTitle,
  utilitySocials,
  videoPosts,
} from './data'

describe('data', () => {
  it('builds deterministic seeded placeholder URLs', () => {
    expect(imgUrl('herald-hero-1', 600, 300)).toBe(
      'https://picsum.photos/seed/herald-hero-1/600/300',
    )
    expect(imgUrl('herald-banner', 800, 200)).toBe(
      'https://picsum.photos/seed/herald-banner/800/200',
    )
  })

  it('ships the chrome strings, labels and the ten-entry nav', () => {
    expect(siteName).toBe('HERALD')
    expect(locationLine).toBe('Stockholm, Sweden 15 °C')
    expect(dateLine).toBe('Thursda, 24 May, 2018')
    expect(timeLine).toBe('09:00 AM')
    expect(openMenuLabel).toBe('Open menu')
    expect(closeMenuLabel).toBe('Close menu')
    expect(breakingLabel).toBe('BREAKING NEWS')
    expect(madeWithText).toBe('All rights reserved | This template is made with')
    expect(newsletterTitle).toBe('NEWSLETTER')
    expect(newsletterBlurb).toBe('The best selling Magic-Magazine')
    expect(newsletterPlaceholder).toBe('Yor Email')
    expect(newsletterError).toBe('Please enter a valid email address.')
    expect(newsletterSuccess).toBe('Thank you for subscribing!')
    expect(subscribeLabel).toBe('SUBSCRIBE NOW')
    expect(reporterRole).toBe('Reporter')
    expect(bannerCardTitle).toBe('REAL ESTATE')
    expect(utilitySocials).toEqual(['facebook', 'twitter', 'pinterest', 'google', 'rss'])
    expect(navItems).toEqual([
      'HOME',
      'BUSINESS',
      'SPORT',
      'POLITICS',
      'TRAVEL',
      'LIFESTYLE',
      'CULTURE',
      'TECH',
      'VIDEO',
      'FEATURES',
    ])
    expect(dropdownPages).toEqual(['PAGE 1', 'PAGE 2'])
  })

  it('keeps the section titles and list shapes of the reference', () => {
    expect(todayFeaturedTitle).toBe('TODAY FEATURED')
    expect(stayConnectTitle).toBe('STAY CONNECT')
    expect(recentNewsTitle).toBe('RECENT NEWS')
    expect(featuredVideoTitle).toBe('FEATURED VIDEO')
    expect(mostReadTitle).toBe('MOST READ')
    expect(articlesByAuthorTitle).toBe('ARTICLES BY AUTHOR')

    expect(heroCards).toHaveLength(4)
    expect(heroCards.filter((card) => card.tall)).toHaveLength(2)
    expect(sideNews).toHaveLength(6)
    expect(recentNews).toHaveLength(8)
    expect(videoPosts).toHaveLength(4)
    expect(mostRead).toHaveLength(6)
    expect(gridCategories.map((category) => category.title)).toEqual([
      'LIFESTYLE',
      'BUSINESS',
      'CULTURE',
      'TECH',
    ])
    for (const category of gridCategories) expect(category.paragraphs).toHaveLength(3)
    expect(politics.mini).toHaveLength(4)
    expect(sport.mini).toHaveLength(4)
    expect(footerVideoPosts).toHaveLength(2)
    expect(footerRecentPosts).toHaveLength(2)
  })

  it('keeps the follower rows in their brand colors', () => {
    expect(followerRows).toEqual([
      { label: 'facebook', count: '2135', brand: 'fb' },
      { label: 'twitter', count: '5176', brand: 'twtr' },
      { label: 'google', count: '2244', brand: 'gogl' },
      { label: 'rss', count: '2111', brand: 'rss' },
    ])
    expect(reviewCard.rating).toBe('Judge Overseeing: 9.2/10')
  })

  it('ships the footer link lists and blurb', () => {
    expect(quickLinks).toHaveLength(6)
    expect(ourWorkLinks).toHaveLength(6)
    expect(footerBottomLinks).toEqual([
      'Home',
      'Business',
      'Sport',
      'Politics',
      'Travel',
      'Lifestyle',
      'Culture',
      'Tech',
      'Video',
    ])
    expect(footerBlurb).toContain('daily newspaper')
    expect(todayFeatured.excerpt.length).toBeGreaterThan(50)
  })
})
