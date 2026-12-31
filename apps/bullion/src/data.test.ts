import { describe, expect, it } from 'vitest'
import {
  bannerHeading,
  bannerLinkLabel,
  bottomBarLinks,
  brandName,
  dropdownItems,
  dropdownLabel,
  emailLabel,
  emailPlaceholder,
  featuredArticles,
  footerBlurb,
  footerMostPopular,
  invalidEmailMessage,
  imgUrl,
  menuCloseLabel,
  menuOpenLabel,
  miningCards,
  miningNewsTitle,
  mostPopularTitle,
  navLinks,
  newsletterBlurb,
  newsletterTitle,
  popularPosts,
  popularPostsTitle,
  recentMiniPosts,
  recentNewsCard,
  recentNewsTitle,
  searchCloseLabel,
  searchOpenLabel,
  searchPlaceholder,
  socials,
  subscribeLabel,
  successMessage,
  tickerRows,
  topBarLinks,
  viewMoreLabel,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(brandName).toBe('Bullion')
    expect([...topBarLinks]).toEqual(['About', 'Advertise', 'Submit Press Release', 'Contact'])
    expect(searchOpenLabel).toBe('Open search')
    expect(searchCloseLabel).toBe('Close search')
    expect(searchPlaceholder).toBe('Search here')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(dropdownLabel).toBe('Guides & analytics')
    expect([...dropdownItems]).toEqual(['Page 1', 'Page 2'])
    expect([...navLinks]).toEqual(['News', 'Events', 'Explained', 'Contact'])
  })

  it('lists the five brand socials', () => {
    expect(socials.map((social) => social.label)).toEqual([
      'Facebook',
      'Twitter',
      'Google',
      'Instagram',
      'Bitcoin',
    ])
    expect(socials.map((social) => social.name)).toEqual([
      'facebook',
      'twitter',
      'google',
      'instagram',
      'bitcoin',
    ])
  })

  it('builds seeded picsum URLs', () => {
    expect(imgUrl('bullion-hero-1', 1200, 800)).toBe(
      'https://picsum.photos/seed/bullion-hero-1/1200/800',
    )
  })

  it('ships the six featured mosaic stories', () => {
    expect(featuredArticles).toHaveLength(6)
    expect(featuredArticles[0]!.headline).toBe(
      'Peter Thiels VC Found Invests Million into Bitcoin, Market Reacts',
    )
    expect(featuredArticles[0]!.author).toBe('Olivia Capzallo')
    expect(featuredArticles[0]!.views).toBe('30,190')
    expect(featuredArticles[0]!.comments).toBe('30')
    for (const article of featuredArticles) {
      expect(article.seed).toMatch(/^bullion-hero-\d$/)
      expect(article.date).toBe('Jan 25, 2018')
    }
  })

  it('ships the recent news card and four mini posts', () => {
    expect(recentNewsTitle).toBe('Recent News')
    expect(recentNewsCard.seed).toBe('bullion-recent-1')
    expect(recentNewsCard.blurb.length).toBeGreaterThan(0)
    expect(recentMiniPosts).toHaveLength(4)
    expect(recentMiniPosts.map((post) => post.seed)).toEqual([
      'bullion-mini-1',
      'bullion-mini-2',
      'bullion-mini-3',
      'bullion-mini-4',
    ])
  })

  it('ships five mining cards and the view-more label', () => {
    expect(miningNewsTitle).toBe('Crypto Mining News')
    expect(miningCards).toHaveLength(5)
    expect(viewMoreLabel).toBe('View more crypto mining events')
    for (const card of miningCards) {
      expect(card.seed).toMatch(/^bullion-mine-\d$/)
      expect(card.views).toMatch(/^[\d,]+$/)
    }
  })

  it('ships the ticker, popular posts and banner copy', () => {
    expect(tickerRows).toEqual([
      '1 BTC = $13,2323',
      '1 BCH = $13,2323',
      '1 ETH = $13,2323',
      '1 LTC = $13,2323',
      '1 DAS = $13,2323',
      '1 BCC = $13,2323',
    ])
    expect(popularPostsTitle).toBe('Popular Posts')
    expect(popularPosts).toHaveLength(4)
    expect(bannerHeading).toBe('Available for mobile & desktop')
    expect(bannerLinkLabel).toBe('Download for free')
  })

  it('ships the newsletter copy', () => {
    expect(newsletterTitle).toBe('Newsletter')
    expect(newsletterBlurb).toContain('Subscribe to our newsletter')
    expect(emailPlaceholder).toBe('Your email')
    expect(emailLabel).toBe('Email address')
    expect(subscribeLabel).toBe('Subscribe')
    expect(invalidEmailMessage).toBe('Please enter a valid email address.')
    expect(successMessage).toBe('Thanks for subscribing! Please check your inbox.')
  })

  it('ships the footer columns, socials and legal links', () => {
    expect(footerBlurb).toContain('peer-to-peer')
    expect(mostPopularTitle).toBe('Most Popular')
    expect(footerMostPopular).toHaveLength(4)
    expect(footerMostPopular.slice(0, 2).map((post) => post.author)).toEqual([
      'Danile Palmer',
      'Sarah Lindqvist',
    ])
    expect([...bottomBarLinks]).toEqual([
      'Terms & Conditions',
      'Privacy policy',
      'Jobs advertising',
      'Contact us',
    ])
  })
})
