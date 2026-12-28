import { describe, expect, it } from 'vitest'
import {
  aboutBlurb,
  advertisementLabel,
  contactInfo,
  darkModeLabel,
  editorsPickRows,
  editorsPickTitle,
  featuredCenter,
  featuredLarge,
  featuredStacked,
  fashionNewsTitle,
  fashionPosts,
  footerSocials,
  headerSocials,
  importantLinks,
  imgUrl,
  latestPosts,
  madeWithText,
  navItems,
  newsletterError,
  newsletterPlaceholder,
  newsletterSuccess,
  siteName,
  socialLabels,
  travelNewsTitle,
  travelSidePosts,
  travelVideo,
  videoButtonLabel,
} from './data'

describe('data', () => {
  it('builds deterministic seeded placeholder URLs', () => {
    expect(imgUrl('glossy-featured-large', 760, 520)).toBe(
      'https://picsum.photos/seed/glossy-featured-large/760/520',
    )
    expect(imgUrl('glossy-ad', 1200, 150)).toBe('https://picsum.photos/seed/glossy-ad/1200/150')
  })

  it('ships the chrome strings, labels and the six-entry nav', () => {
    expect(siteName).toBe('Glossy.')
    expect(darkModeLabel).toBe('Toggle dark mode')
    expect(videoButtonLabel).toBe('Play video')
    expect(advertisementLabel).toBe('Advertisement')
    expect(madeWithText).toBe('All rights reserved | This template is made with')
    expect(newsletterPlaceholder).toBe('Your Email Address')
    expect(newsletterError).toBe('Please enter a valid email address.')
    expect(newsletterSuccess).toBe('Thank you for subscribing!')
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Categories',
      'Archive',
      'Blog',
      'Latest news',
      'Contact us',
    ])
    expect(navItems[0]?.active).toBe(true)
    expect(navItems[3]?.dropdown).toEqual(['Blog', 'Blog Details'])
    expect(headerSocials).toEqual(['facebook', 'twitter', 'instagram', 'skype', 'vimeo'])
    expect(footerSocials).toEqual(['facebook', 'twitter', 'dribbble', 'linkedin'])
    expect(socialLabels['skype']).toBe('Skype')
    expect(socialLabels['dribbble']).toBe('Dribbble')
  })

  it('ships the featured + editor + travel + fashion post sets with distinct seeds', () => {
    expect(featuredLarge.category).toBe('Tours & Travel')
    expect(featuredCenter.title).toBe('The abundantly brought after day fish there image')
    expect(featuredStacked.map((post) => post.seed)).toEqual([
      'glossy-featured-stack-1',
      'glossy-featured-stack-2',
    ])
    expect(editorsPickRows).toHaveLength(2)
    expect(travelSidePosts).toHaveLength(2)
    expect(fashionPosts).toHaveLength(3)
    expect(latestPosts).toHaveLength(4)
    const seeds = [
      featuredLarge.seed,
      featuredCenter.seed,
      ...featuredStacked.map((post) => post.seed),
      ...editorsPickRows.map((post) => post.seed),
      ...travelSidePosts.map((post) => post.seed),
      ...fashionPosts.map((post) => post.seed),
      ...latestPosts.map((post) => post.seed),
      travelVideo.seed,
    ]
    expect(new Set(seeds).size).toBe(seeds.length)
    expect(travelVideo.category).toBe('shoes')
    expect(travelVideo.comments).toBe('05 comment')
    expect(travelVideo.likes).toBe('0 like')
    expect(travelVideo.views).toBe('1k view')
  })

  it('ships the section titles, footer widgets and blurb', () => {
    expect(editorsPickTitle).toBe('Editor Picks')
    expect(travelNewsTitle).toBe('Travel News')
    expect(fashionNewsTitle).toBe('Fashion News')
    expect(aboutBlurb).toContain('Bearing fruitful shall fish')
    expect(contactInfo.map((row) => row.label)).toEqual(['Address', 'Phone', 'Email'])
    expect(contactInfo[2]?.value).toBe('hello@glossy.example')
    expect([...importantLinks]).toEqual([
      'WHMCS-bridge',
      'Search Domain',
      'My Account',
      'Shopping Cart',
      'Our Shop',
    ])
  })
})
