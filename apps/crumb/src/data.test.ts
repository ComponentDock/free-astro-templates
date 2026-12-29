import { describe, expect, it } from 'vitest'
import {
  aboutBio,
  aboutHeading,
  aboutPhotoAlt,
  aboutSignature,
  blogLabel,
  blogPosts,
  brandName,
  brandPaths,
  bylinePrefix,
  commentsSuffix,
  componentDockName,
  componentDockUrl,
  continueReadingLabel,
  featuredIndicatorLabel,
  featuredLabel,
  featuredPosts,
  footerCopyright,
  footerCredit,
  heroSlides,
  instagramHandle,
  instagramHeading,
  instagramLabel,
  instagramTiles,
  imgUrl,
  latestPosts,
  latestPostsHeading,
  menuToggleLabel,
  mobileMenuLabel,
  navLinks,
  newerLabel,
  nextSlideLabel,
  newsletterHeading,
  newsletterPlaceholder,
  newsletterSubmitLabel,
  newsletterSuccess,
  newsletterText,
  olderLabel,
  paginationLabel,
  popularTags,
  previousSlideLabel,
  primaryNavLabel,
  searchLabel,
  searchPlaceholder,
  socialLabels,
  socialLinks,
  subscribeHeading,
  tagsHeading,
  viewsSuffix,
} from './data'

describe('data', () => {
  it('ships the brand, nav links and chrome labels', () => {
    expect(brandName).toBe('Crumb')
    expect(primaryNavLabel).toBe('Primary')
    expect(mobileMenuLabel).toBe('Mobile')
    expect(menuToggleLabel).toBe('Toggle menu')
    expect(searchLabel).toBe('Search')
    expect(searchPlaceholder).toBe('Search and hit enter...')
    expect(navLinks.map((link) => `${link.label} ${link.href}`)).toEqual([
      'Home #home',
      'Pages #featured',
      'Categories #blog',
      'Travel #instagram',
      'About #about',
      'Contact #footer',
    ])
  })

  it('builds seeded picsum URLs', () => {
    expect(imgUrl('crumb-hero-1', 1600, 480)).toBe(
      'https://picsum.photos/seed/crumb-hero-1/1600/480',
    )
  })

  it('ships seven social labels with inline brand glyph paths', () => {
    expect(socialLinks).toEqual([
      'facebook',
      'twitter',
      'google-plus',
      'linkedin',
      'instagram',
      'vimeo',
      'youtube',
    ])
    socialLinks.forEach((name) => {
      expect(socialLabels[name]).toBeTruthy()
      expect(brandPaths[name].startsWith('M')).toBe(true)
    })
  })

  it('ships four hero slides with the shared post defaults', () => {
    expect(heroSlides).toHaveLength(4)
    expect(heroSlides[0]).toMatchObject({
      date: 'May 8, 2018',
      category: 'Foody',
      author: 'Sarah Jenks',
      views: 192,
      comments: 35,
      seed: 'crumb-hero-1',
    })
    expect(heroSlides[1]!.comments).toBe(24)
    expect(heroSlides[2]!.comments).toBe(19)
    expect(heroSlides[3]!.comments).toBe(12)
  })

  it('ships five featured posts and five blog posts', () => {
    expect(featuredPosts).toHaveLength(5)
    expect(featuredPosts[0]).toMatchObject({
      comments: 8,
      seed: 'crumb-featured-1',
    })
    expect(featuredPosts[4]!.seed).toBe('crumb-featured-5')
    expect(blogPosts).toHaveLength(5)
    expect(blogPosts.map((post) => post.seed)).toEqual([
      'crumb-post-1',
      'crumb-post-2',
      'crumb-post-3',
      'crumb-post-4',
      'crumb-post-5',
    ])
  })

  it('ships the slider, feed and pagination labels', () => {
    expect(previousSlideLabel).toBe('Previous slide')
    expect(nextSlideLabel).toBe('Next slide')
    expect(featuredLabel).toBe('Featured posts')
    expect(featuredIndicatorLabel(3)).toBe('Show featured post 3')
    expect(continueReadingLabel).toBe('Continue Reading')
    expect(bylinePrefix).toBe('by')
    expect(viewsSuffix).toBe('Views')
    expect(commentsSuffix).toBe('Comments')
    expect(newerLabel).toBe('Newer')
    expect(olderLabel).toBe('Older')
    expect(blogLabel).toBe('Blog posts')
    expect(paginationLabel).toBe('Pagination')
  })

  it('ships the sidebar widget copy', () => {
    expect(aboutHeading).toBe('About Me')
    expect(aboutSignature).toBe('Sarah')
    expect(aboutBio).toContain('recipe developer')
    expect(aboutPhotoAlt).toBe('Portrait of Sarah, the Crumb author')
    expect(subscribeHeading).toBe('Subscribe & Follow')
    expect(latestPostsHeading).toBe('Latest Posts')
    expect(latestPosts).toHaveLength(5)
    expect(latestPosts[0]).toEqual({
      title: 'Vegetarian Spring Pho with Sweet Potato Noodles and Heirloom Beans',
      date: 'May 8, 2018',
      seed: 'crumb-latest-1',
    })
    expect(latestPosts[4]!.seed).toBe('crumb-latest-5')
    expect(newsletterHeading).toBe('Newsletter')
    expect(newsletterText).toContain('Subscribe our newsletter')
    expect(newsletterPlaceholder).toBe('Your email')
    expect(newsletterSubmitLabel).toBe('Subscribe to the newsletter')
    expect(newsletterSuccess).toBe('Thanks for subscribing!')
    expect(tagsHeading).toBe('Popular Tags')
    expect(popularTags).toEqual([
      'Creative',
      'Unique',
      'Template',
      'Photography',
      'Travel',
      'Lifestyle',
      'Food',
      'Idea',
    ])
  })

  it('ships the Instagram strip and footer copy', () => {
    expect(instagramLabel).toBe('Instagram')
    expect(instagramHeading).toBe('Follow Us On Instagram')
    expect(instagramHandle).toBe('@crumbblog')
    expect(instagramTiles).toEqual([
      'crumb-ig-1',
      'crumb-ig-2',
      'crumb-ig-3',
      'crumb-ig-4',
      'crumb-ig-5',
      'crumb-ig-6',
    ])
    expect(footerCopyright).toBe('All rights reserved')
    expect(footerCredit).toBe('Made with ♥ by Crumb')
    expect(componentDockName).toBe('Component Dock')
    expect(componentDockUrl).toBe('https://www.componentdock.com/')
  })
})
