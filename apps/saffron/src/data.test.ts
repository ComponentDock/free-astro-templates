import { describe, expect, it } from 'vitest'
import {
  advertisementLabel,
  authorName,
  authorSignature,
  categoryCards,
  categoriesSubmenu,
  contactEmail,
  creditLabel,
  creditUrl,
  featuredPosts,
  gridPosts,
  heroSlides,
  homeMenu,
  imgUrl,
  instagramSideSeeds,
  instagramStripSeeds,
  latestPosts,
  navLinks,
  newsletterConfirmation,
  newsletterHeading,
  newsletterPlaceholder,
  posts,
  searchPlaceholder,
  sideTitles,
  siteName,
  skipLabel,
  socialLinks,
  splitPost,
  tags,
  tagline,
  welcomeText,
  copyrightYear,
} from './data'

describe('data', () => {
  it('builds seeded placeholder image urls', () => {
    expect(imgUrl('saffron-test', 1000, 600)).toBe(
      'https://picsum.photos/seed/saffron-test/1000/600',
    )
  })

  it('ships the brand, header and chrome copy the page renders', () => {
    expect(siteName).toBe('Saffron')
    expect(tagline).toBe('Personal Blog')
    expect(skipLabel).toBe('Skip to main content')
    expect(welcomeText).toBe('Hello nice people, welcome to my blog')
    expect(contactEmail).toBe('hello@saffron.blog')
    expect(searchPlaceholder).toBe('Search')
  })

  it('ships the nav structure: primary links, Home menu, category submenu', () => {
    expect([...navLinks]).toEqual(['Home', 'Featured', 'About', 'Categories', 'Contact'])
    expect(homeMenu.map((item) => item.label)).toEqual(['Featured', 'About', 'Categories'])
    expect(homeMenu.map((item) => item.href)).toEqual(['#blog', '#about', '#categories'])
    expect(categoriesSubmenu.map((item) => item.label)).toEqual(['Travel', 'Fashion', 'Lifestyle'])
    for (const item of categoriesSubmenu) expect(item.href).toBe('#categories')
  })

  it('ships five social brands with labels', () => {
    expect(socialLinks.map((social) => social.brand)).toEqual([
      'facebook',
      'twitter',
      'instagram',
      'vimeo',
      'pinterest',
    ])
    expect(socialLinks.map((social) => social.label)).toEqual([
      'Facebook',
      'Twitter',
      'Instagram',
      'Vimeo',
      'Pinterest',
    ])
    for (const social of socialLinks) expect(social.href).toBe('#')
  })

  it('ships two hero slides with distinct headlines', () => {
    expect(heroSlides).toHaveLength(2)
    expect(heroSlides[0]!.headline).toBe('Travel, Love, Live')
    expect(heroSlides[1]!.headline).toBe('Wander Far, Remember More')
    for (const slide of heroSlides) {
      expect(slide.category).toBe('Travel')
      expect(slide.seed.startsWith('saffron-slide-')).toBe(true)
      expect(slide.date.length).toBeGreaterThan(0)
    }
  })

  it('ships seven posts: two full-width, four grid, one split', () => {
    expect(featuredPosts).toHaveLength(2)
    expect(gridPosts).toHaveLength(4)
    expect(posts).toHaveLength(7)
    expect(posts.map((post) => post.title)).toEqual([
      'This is post about travel, adventure and fun',
      'This is post for the ones that love to travel',
      'How to paint the wall and street',
      'One more night in the local clubs',
      'A new festival in your town',
      'How to make your home modern',
      'How to throw the best engagement party',
    ])
    expect(splitPost.title).toBe('How to throw the best engagement party')
    expect(posts[6]).toBe(splitPost)
    for (const post of posts) {
      expect(post.category).toBe('Travel')
      expect(post.seed.startsWith('saffron-post-')).toBe(true)
      expect(post.excerpt.length).toBeGreaterThan(0)
      expect(post.likes.length).toBeGreaterThan(0)
      expect(post.comments.length).toBeGreaterThan(0)
    }
    expect(posts[0]!.likes).toBe('03')
    expect(posts[0]!.comments).toBe('06')
  })

  it('ships the sidebar copy: author, categories, latest posts, ad, tags', () => {
    expect(authorName).toBe('Cristine Smith')
    expect(authorSignature).toBe('Cristine')
    expect(categoryCards.map((card) => card.name)).toEqual([
      'Travel',
      'Fashion',
      'Lifestyle',
      'Design',
    ])
    expect(latestPosts).toHaveLength(4)
    expect(latestPosts.map((item) => item.title)).toEqual([
      'One more night in the clubs',
      'Travel lights in winter',
      'How to travel with no money',
      'Smile 10 times a day',
    ])
    expect(advertisementLabel).toBe('DISCOVER')
    expect([...tags]).toEqual([
      'design',
      'fashion',
      'travel',
      'music',
      'video',
      'photography',
      'adventure',
    ])
    expect(sideTitles).toEqual({
      categories: 'Categories',
      latest: 'Latest Posts',
      advertisement: 'Advertisement',
      instagram: 'Instagram',
      tags: 'Tags',
    })
    expect(instagramSideSeeds).toHaveLength(6)
    expect(instagramStripSeeds).toHaveLength(7)
  })

  it('ships the newsletter, strip and footer copy', () => {
    expect(newsletterHeading).toBe('Subscribe to our newsletter')
    expect(newsletterPlaceholder).toBe('Your email here')
    expect(newsletterConfirmation).toContain('check your inbox')
    expect(creditLabel).toBe('Component Dock')
    expect(creditUrl).toBe('https://www.componentdock.com/')
    expect(copyrightYear).toBe(new Date().getFullYear())
  })
})
