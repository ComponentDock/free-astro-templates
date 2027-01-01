import { describe, expect, it } from 'vitest'
import {
  aboutLinkLabel,
  aboutText,
  aboutTitle,
  categories,
  categoryTitle,
  copyright,
  documentTitle,
  emailPlaceholder,
  featuredPosts,
  footerCredit,
  footerEmailPlaceholder,
  footerNewsletterTagline,
  footerNewsletterTitle,
  footerSubscribeLabel,
  followTagline,
  followTitle,
  heroAlt,
  heroCategory,
  heroDate,
  heroHeadline,
  heroImageSeed,
  heroSectionLabel,
  instagramTileLabel,
  instagramTitle,
  menuCloseLabel,
  menuTriggerLabel,
  mobileNavLabel,
  navItems,
  navLabel,
  nextPageLabel,
  newsletterTagline,
  newsletterTitle,
  pageLabel,
  paginationLabel,
  popularPostTitle,
  popularPosts,
  prevSlideLabel,
  nextSlideLabel,
  previousPageLabel,
  postImageAlt,
  postsLabel,
  readMoreLabel,
  recentPosts,
  searchLabel,
  siteName,
  skipLabel,
  sliderAutoplayMs,
  sliderLabel,
  socialLabel,
  socialNames,
  stickyThreshold,
  subscribeLabel,
  subscribeSuccess,
  submenuLabel,
  tags,
  tagsTitle,
  topAnchor,
} from './data'

describe('data', () => {
  it('exposes the site identity, skip link and document title', () => {
    expect(siteName).toBe('Serif')
    expect(skipLabel).toBe('Skip to main content')
    expect(documentTitle).toBe('Serif — Blog')
    expect(topAnchor).toBe('#top')
  })

  it('defines five nav items all resolving to the top anchor, Home active', () => {
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Archive',
      'Category',
      'Pages',
      'Contact',
    ])
    for (const item of navItems) {
      expect(item.href).toBe(topAnchor)
    }
    expect(navItems[0]?.active).toBe(true)
    expect(navItems.filter((item) => item.active)).toHaveLength(1)
    const pages = navItems.find((item) => item.children)
    expect(pages?.children).toEqual(['Blog Details', 'Single Post', 'Elements'])
  })

  it('carries the header labels', () => {
    expect(navLabel).toBe('Main navigation')
    expect(mobileNavLabel).toBe('Mobile navigation')
    expect(menuTriggerLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(searchLabel).toBe('Search')
    expect(submenuLabel).toBe('Pages submenu')
    expect(stickyThreshold).toBe(100)
    expect(socialNames).toEqual(['Facebook', 'Twitter', 'Instagram', 'Pinterest'])
    expect(socialLabel('Facebook')).toBe('Visit Facebook profile')
  })

  it('defines the hero banner copy', () => {
    expect(heroSectionLabel).toBe('Hero banner')
    expect(heroCategory).toBe('Tours & Travels')
    expect(heroHeadline).toBe('Amazing Places on earth')
    expect(heroDate).toBe('December 12, 2018')
    expect(heroImageSeed).toBe('serif-hero')
    expect(heroAlt).toBe('Mountain landscape at dusk')
  })

  it('defines six featured cards with the 5000 ms autoplay', () => {
    expect(featuredPosts).toHaveLength(6)
    expect(featuredPosts.map((post) => post.seed)).toEqual([
      'serif-slide-1',
      'serif-slide-2',
      'serif-slide-3',
      'serif-slide-4',
      'serif-slide-5',
      'serif-slide-6',
    ])
    expect(new Set(featuredPosts.map((post) => post.seed)).size).toBe(6)
    expect(featuredPosts.map((post) => post.label)).toEqual([
      'FASHION',
      'TRAVEL',
      'LIFESTYLE',
      'FASHION',
      'TRAVEL',
      'LIFESTYLE',
    ])
    expect(sliderLabel).toBe('Featured posts')
    expect(sliderAutoplayMs).toBe(5000)
    expect(prevSlideLabel).toBe('Previous slides')
    expect(nextSlideLabel).toBe('Next slides')
  })

  it('defines four recent posts with shared meta, tags and excerpt', () => {
    expect(recentPosts).toHaveLength(4)
    expect(recentPosts.map((post) => post.seed)).toEqual([
      'serif-post-1',
      'serif-post-2',
      'serif-post-3',
      'serif-post-4',
    ])
    expect(postsLabel).toBe('Recent blog posts')
    expect(readMoreLabel).toBe('READ MORE')
    expect(postImageAlt(0)).toBe('Featured image for post 1')
    for (const post of recentPosts) {
      expect(post.meta).toBe('Admin / January 12,2019 / 2 Comments')
      expect(post.tags).toBe('travel, life style, technology, fashion')
      expect(post.excerpt).toContain('Over yielding')
    }
  })

  it('defines the pagination labels', () => {
    expect(paginationLabel).toBe('Blog pagination')
    expect(previousPageLabel).toBe('Previous')
    expect(nextPageLabel).toBe('Next')
    expect(pageLabel(1)).toBe('Page 1')
  })

  it('defines the newsletter copy and subscribe messages', () => {
    expect(newsletterTitle).toBe('Newsletter')
    expect(newsletterTagline).toBe('Stay update with our latest')
    expect(emailPlaceholder).toBe('Enter email')
    expect(subscribeLabel).toBe('SUBSCRIBE')
    expect(subscribeSuccess).toBe('Thanks for subscribing!')
  })

  it('defines five categories with counts', () => {
    expect(categoryTitle).toBe('Category')
    expect(categories).toEqual([
      { name: 'Technology', count: '03' },
      { name: 'Software', count: '09' },
      { name: 'Lifestyle', count: '12' },
      { name: 'Shopping', count: '02' },
      { name: 'Food', count: '10' },
    ])
  })

  it('defines three popular posts and eight tags', () => {
    expect(popularPostTitle).toBe('Popular Post')
    expect(popularPosts).toHaveLength(3)
    expect(popularPosts.map((post) => post.seed)).toEqual([
      'serif-popular-1',
      'serif-popular-2',
      'serif-popular-3',
    ])
    expect(tagsTitle).toBe('Tags')
    expect(tags).toEqual([
      'project',
      'love',
      'technology',
      'travel',
      'software',
      'life style',
      'design',
      'illustration',
    ])
  })

  it('defines the footer copy, credit and the dynamic copyright year', () => {
    expect(aboutTitle).toBe('About Us')
    expect(aboutText).toContain('editorial blog')
    expect(aboutLinkLabel).toBe('Learn more')
    expect(footerNewsletterTitle).toBe('Newsletter')
    expect(footerNewsletterTagline).toBe('Stay update with our latest')
    expect(footerEmailPlaceholder).toBe('Enter your email')
    expect(footerSubscribeLabel).toBe('Subscribe to newsletter')
    expect(instagramTitle).toBe('Instagram Feed')
    expect(instagramTileLabel(0)).toBe('Instagram feed image 1')
    expect(instagramTileLabel(5)).toBe('Instagram feed image 6')
    expect(followTitle).toBe('Follow Us')
    expect(followTagline).toBe('Let us be social')
    expect(footerCredit).toBe('Component Dock')
    expect(copyright).toBe(`© ${new Date().getFullYear()} Serif. All rights reserved.`)
  })
})
