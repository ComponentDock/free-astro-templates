import { describe, expect, it } from 'vitest'
import {
  adAlt,
  adLabel,
  aboutBio,
  aboutName,
  aboutRole,
  aboutWidgetLabel,
  bannerAutoplayMs,
  bannerLabel,
  bannerSlides,
  continueReadingLabel,
  copyright,
  emailPlaceholder,
  footerCredit,
  gridLabel,
  gridPosts,
  instagramTileLabel,
  instagramTitle,
  menuCloseLabel,
  menuTriggerLabel,
  navItems,
  nextSlideLabel,
  newsletterTagline,
  newsletterTitle,
  overlayCloseLabel,
  postMetaLabel,
  prevSlideLabel,
  readMoreLabel,
  recentPosts,
  recentPostsTitle,
  sidebarInstaCount,
  siteName,
  skipLabel,
  slideIndicatorLabel,
  slideMenuId,
  slideMenuLabel,
  socialLabel,
  socialNames,
  stripCount,
  stripLabel,
  stripTileLabel,
  subscribeError,
  subscribeLabel,
  subscribeSuccess,
  tagline,
  topAnchor,
} from './data'

describe('data', () => {
  it('exposes the site identity and skip link', () => {
    expect(siteName).toBe('Sojourn')
    expect(skipLabel).toBe('Skip to main content')
    expect(topAnchor).toBe('#top')
  })

  it('defines five nav items, all resolving to #top, Home active', () => {
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Features',
      'Categories',
      'About',
      'Contact',
    ])
    for (const item of navItems) {
      expect(item.href).toBe('#top')
    }
    expect(navItems[0]?.active).toBe(true)
    expect(navItems.filter((item) => item.active)).toHaveLength(1)
  })

  it('carries the header labels', () => {
    expect(tagline).toBe('Travel & Lifestyle Blog')
    expect(menuTriggerLabel).toBe('Open navigation menu')
    expect(menuCloseLabel).toBe('Close navigation menu')
    expect(overlayCloseLabel).toBe('Close navigation overlay')
    expect(slideMenuLabel).toBe('Slide-in navigation')
    expect(slideMenuId).toBe('sojourn-slide-menu')
  })

  it('defines the two banner slides with the 5000 ms autoplay', () => {
    expect(bannerSlides).toHaveLength(2)
    expect(bannerSlides.map((slide) => slide.title)).toEqual(['Natural summer', 'Cruise to Alaska'])
    expect(bannerSlides.map((slide) => slide.category)).toEqual(['Lifestyle', 'Travel'])
    expect(bannerSlides.map((slide) => slide.seed)).toEqual([
      'sojourn-banner-1',
      'sojourn-banner-2',
    ])
    expect(bannerLabel).toBe('Featured slides')
    expect(bannerAutoplayMs).toBe(5000)
    expect(prevSlideLabel).toBe('Previous slide')
    expect(nextSlideLabel).toBe('Next slide')
    expect(readMoreLabel).toBe('Read More')
    expect(slideIndicatorLabel(0)).toBe('Go to slide 1')
    expect(slideIndicatorLabel(1)).toBe('Go to slide 2')
  })

  it('defines eight grid posts with the first and sixth full-width', () => {
    expect(gridPosts).toHaveLength(8)
    expect(gridPosts.map((post) => post.title)).toEqual([
      'Cruise to Alaska',
      'Russian River',
      'Workout for the Road',
      "California 'Tunnel Tree'",
      'Hawaiian Prints',
      'What to Explore in Key West',
      'ROAD TRIP TRAVEL GEAR',
      'Cruising into Spring',
    ])
    expect(gridPosts.filter((post) => post.fullWidth)).toHaveLength(2)
    expect(gridPosts[0]?.fullWidth).toBe(true)
    expect(gridPosts[5]?.fullWidth).toBe(true)
    expect(new Set(gridPosts.map((post) => post.seed)).size).toBe(8)
    expect(gridLabel).toBe('Blog posts')
    expect(continueReadingLabel).toBe('Read more')
    expect(postMetaLabel).toBe('Post meta')
  })

  it('defines the About widget copy', () => {
    expect(aboutWidgetLabel).toBe('About the author')
    expect(aboutName).toBe('Emily Hart')
    expect(aboutRole).toBe('Travel writer & photographer')
    expect(aboutBio).toContain('slow travel')
  })

  it('defines the newsletter copy and validation messages', () => {
    expect(newsletterTitle).toBe('Newsletter')
    expect(newsletterTagline).toContain('once a month')
    expect(emailPlaceholder).toBe('Email Address')
    expect(subscribeLabel).toBe('Subscribe')
    expect(subscribeSuccess).toBe('Thanks for subscribing!')
    expect(subscribeError).toBe('Please enter a valid email address.')
  })

  it('defines six sidebar Instagram tiles and four recent posts', () => {
    expect(instagramTitle).toBe('Instagram')
    expect(sidebarInstaCount).toBe(6)
    expect(instagramTileLabel(0)).toBe('Instagram feed image 1')
    expect(recentPostsTitle).toBe('Recent Posts')
    expect(recentPosts).toHaveLength(4)
    expect(recentPosts.map((post) => post.seed)).toEqual([
      'sojourn-recent-1',
      'sojourn-recent-2',
      'sojourn-recent-3',
      'sojourn-recent-4',
    ])
    expect(adLabel).toBe('Advertisement')
    expect(adAlt).toBe('Advertisement placeholder')
  })

  it('defines the six-tile Instagram strip', () => {
    expect(stripLabel).toBe('Instagram strip')
    expect(stripCount).toBe(6)
    expect(stripTileLabel(0)).toBe('Instagram strip image 1')
    expect(stripTileLabel(5)).toBe('Instagram strip image 6')
  })

  it('defines the footer socials, credit and the dynamic copyright year', () => {
    expect(socialNames).toEqual(['Instagram', 'Facebook', 'Twitter', 'Pinterest'])
    expect(socialLabel('Facebook')).toBe('Visit Facebook profile')
    expect(footerCredit).toBe('Component Dock')
    expect(copyright).toBe(`© ${new Date().getFullYear()} Sojourn. All rights reserved.`)
  })
})
