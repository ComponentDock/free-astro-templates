import { describe, expect, it } from 'vitest'
import {
  blogFilters,
  blogTitle,
  categoryLinks,
  closeMenuLabel,
  closeVideoLabel,
  copyrightSuffix,
  emailLabel,
  footerMenu,
  gameSingleLabel,
  heroSlides,
  heroTitle,
  imgUrl,
  loginLabel,
  navItems,
  newsletterError,
  newsletterPlaceholder,
  newsletterSuccess,
  newsletterTitle,
  nextSlideLabel,
  openMenuLabel,
  playVideoLabel,
  previousSlideLabel,
  readMoreLabel,
  siteName,
  socialLabels,
  socials,
  subscribeLabel,
  trendingTitle,
  videoTitle,
} from './data'

describe('data', () => {
  it('builds seeded picsum urls', () => {
    expect(imgUrl('pixelpress-hero-1', 1920, 921)).toBe(
      'https://picsum.photos/seed/pixelpress-hero-1/1920/921',
    )
  })

  it('names the site and its nav', () => {
    expect(siteName).toBe('Pixelpress')
    expect(navItems).toEqual(['Home', 'Games', 'Reviews', 'News', 'Contact'])
    expect(gameSingleLabel).toBe('Game Single')
    expect(loginLabel).toBe('Login / Register')
    expect(footerMenu).toEqual(['Home', 'Games', 'Reviews', 'News', 'Contact'])
  })

  it('labels every social chip', () => {
    expect(socials).toHaveLength(5)
    for (const name of socials) {
      expect(socialLabels[name]).toBeTruthy()
    }
  })

  it('carries the menu toggle labels', () => {
    expect(openMenuLabel).toBe('Open menu')
    expect(closeMenuLabel).toBe('Close menu')
  })

  it('carries the hero copy and both slides', () => {
    expect(heroTitle).toBe('Game on!')
    expect(readMoreLabel).toBe('Read More')
    expect(previousSlideLabel).toBe('Previous slide')
    expect(nextSlideLabel).toBe('Next slide')
    expect(heroSlides.map((slide) => slide.seed)).toEqual([
      'pixelpress-hero-1',
      'pixelpress-hero-2',
    ])
  })

  it('carries the blog filter row', () => {
    expect(blogTitle).toBe('Latest News')
    expect(blogFilters).toEqual(['Racing', 'Shooters', 'Strategy', 'Online'])
    expect(categoryLinks).toHaveLength(6)
    expect(trendingTitle).toBe('Trending')
  })

  it('carries the video and newsletter copy', () => {
    expect(videoTitle).toBe('Promo video of the game')
    expect(playVideoLabel).toBe('Play promo video')
    expect(closeVideoLabel).toBe('Close video')
    expect(newsletterTitle).toBe('Subscribe to our newsletter')
    expect(newsletterPlaceholder).toBe('ENTER YOUR E-MAIL')
    expect(newsletterError).toBe('Please enter a valid email address.')
    expect(newsletterSuccess).toBe('Thanks for subscribing!')
    expect(subscribeLabel).toBe('subscribe')
    expect(emailLabel).toBe('Email address')
  })

  it('carries the copyright line', () => {
    expect(copyrightSuffix).toBe('Pixelpress — Game news template')
  })
})
