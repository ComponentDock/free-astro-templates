import { describe, expect, it } from 'vitest'
import {
  aboutBlurb,
  aboutTitle,
  authorName,
  authorPortraitAlt,
  blogExcerpt,
  blogHeading,
  blogLabel,
  blogPosts,
  closeLabel,
  copyright,
  documentTitle,
  emailError,
  emailPlaceholder,
  featuredSlides,
  footerCredit,
  introHeadline,
  introSubline,
  latestPosts,
  latestTitle,
  menuInstagramLabel,
  menuInstagramSeeds,
  menuLinks,
  navLabel,
  nextSlideLabel,
  newsletterBlurb,
  newsletterTitle,
  postsLabel,
  prevSlideLabel,
  quoteAuthor,
  readMoreLabel,
  searchButtonLabel,
  searchLabel,
  searchPlaceholder,
  skipLabel,
  sliderAutoplayMs,
  sliderLabel,
  socialLabel,
  socialNames,
  subscribeLabel,
  subscribeSuccess,
  videoLabel,
  audioLabel,
  instagramSectionLabel,
  instagramSeeds,
  instagramTileLabel,
  instagramTitle,
  logoText,
  menuCloseLabel,
  menuTriggerLabel,
} from './data'

describe('data', () => {
  it('exposes the site identity, skip link and document title', () => {
    expect(skipLabel).toBe('Skip to main content')
    expect(documentTitle).toBe('Clamor — Blog Template')
    expect(footerCredit).toBe('Component Dock')
  })

  it('defines the header labels and logo wordmark', () => {
    expect(logoText).toBe('Clamor.')
    expect(menuTriggerLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(navLabel).toBe('Off-canvas menu')
    expect(closeLabel).toBe('Close off-canvas menu')
  })

  it('defines the featured intro copy and slider controls', () => {
    expect(introHeadline).toBe('We Are Functional & Creative Agency')
    expect(introSubline).toBe('html5 blog template')
    expect(sliderLabel).toBe('Featured posts')
    expect(sliderAutoplayMs).toBe(5000)
    expect(prevSlideLabel).toBe('Previous slide')
    expect(nextSlideLabel).toBe('Next slide')
  })

  it('defines five featured slides sharing one meta line', () => {
    expect(featuredSlides).toHaveLength(5)
    expect(featuredSlides.map((slide) => slide.title)).toEqual([
      'Make website from scratch',
      '20 Modern Inspirational UI Examples',
      'Support for Legacy Browsers',
      "An Unobtrusive 'Dashboard' Link",
      'Fixing Jagged Google Fonts in Chrome',
    ])
    expect(featuredSlides[0]!.meta).toBe('Feb 08, 2018 | Web Design | 4')
    for (const [index, slide] of featuredSlides.entries()) {
      expect(slide.seed).toBe(`clamor-slide-${index + 1}`)
    }
  })

  it('defines the blog section heading, labels and shared excerpt', () => {
    expect(blogLabel).toBe('Most popular post')
    expect(blogHeading).toBe("What's hot")
    expect(postsLabel).toBe('Blog posts')
    expect(readMoreLabel).toBe('Read More')
    expect(blogExcerpt).toBe(
      'Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.',
    )
    expect(videoLabel).toBe('Play video')
    expect(audioLabel).toBe('Audio post player')
    expect(quoteAuthor).toBe('— John Doe')
  })

  it('defines nine blog posts across the five variants', () => {
    expect(blogPosts).toHaveLength(9)
    expect(blogPosts.map((post) => post.type)).toEqual([
      'image',
      'image',
      'image',
      'video',
      'quote',
      'image',
      'audio',
      'image',
      'gallery',
    ])
    expect(blogPosts[0]!.meta).toBe('Feb 07, 2018 | Web Design | 4')
    expect(blogPosts[4]!.title).toContain('Quote area')
    expect(blogPosts[6]!.title).toBe('Audio Post - Sample')
    for (const [index, post] of blogPosts.entries()) {
      expect(post.seed).toBe(`clamor-post-${index + 1}`)
    }
  })

  it('defines the Instagram strip labels and eight seeds', () => {
    expect(instagramTitle).toBe('Instagram')
    expect(instagramSectionLabel).toBe('Instagram feed')
    expect(instagramTileLabel(0)).toBe('Instagram image 1')
    expect(instagramSeeds).toHaveLength(8)
    expect(instagramSeeds[0]).toBe('clamor-insta-1')
    expect(instagramSeeds[7]).toBe('clamor-insta-8')
  })

  it('defines the footer About Me, Latest Blog and Newsletter copy', () => {
    expect(aboutTitle).toBe('About Me')
    expect(authorName).toBe('Vanessa Morgan')
    expect(aboutBlurb).toBe('A small river named Duden flows by their place and supplies.')
    expect(authorPortraitAlt).toBe('Portrait of Vanessa Morgan')
    expect(latestTitle).toBe('Latest Blog')
    expect(latestPosts).toHaveLength(4)
    expect(latestPosts[0]!.title).toBe('How to become a fashionist?')
    expect(latestPosts[3]!.date).toBe('February 9, 2018')
    expect(latestPosts[3]!.seed).toBe('clamor-latest-4')
    expect(newsletterTitle).toBe('Newsletter')
    expect(newsletterBlurb).toBe('Subscribe to our newsletter and get fresh stories in your inbox.')
  })

  it('defines the newsletter form labels and validation copy', () => {
    expect(emailPlaceholder).toBe('Enter Email address')
    expect(subscribeLabel).toBe('Subscribe')
    expect(subscribeSuccess).toBe('Thanks for subscribing!')
    expect(emailError).toBe('Please enter a valid email address.')
  })

  it('builds the copyright line with the current year and the brand', () => {
    expect(copyright).toBe(`© ${new Date().getFullYear()} Clamor. All rights reserved.`)
  })

  it('defines the off-canvas search labels', () => {
    expect(searchPlaceholder).toBe('Enter any key to search...')
    expect(searchLabel).toBe('Search')
    expect(searchButtonLabel).toBe('Submit search')
  })

  it('defines four menu links with Blog active', () => {
    expect(menuLinks.map((link) => link.label)).toEqual([
      'Blog',
      'Single Blog',
      'About me',
      'Contact me',
    ])
    expect(menuLinks[0]!.active).toBe(true)
    expect(menuLinks.slice(1).every((link) => link.active === undefined)).toBe(true)
  })

  it('defines the social icon names and accessible labels', () => {
    expect(socialNames).toEqual(['Facebook', 'Twitter', 'Dribbble', 'Instagram'])
    expect(socialLabel('Facebook')).toBe('Visit Facebook profile')
  })

  it('defines four off-canvas Instagram tiles with labels', () => {
    expect(menuInstagramSeeds).toHaveLength(4)
    expect(menuInstagramSeeds[0]).toBe('clamor-menu-insta-1')
    expect(menuInstagramLabel(3)).toBe('Menu Instagram image 4')
  })
})
