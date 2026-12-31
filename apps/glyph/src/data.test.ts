import { describe, expect, it } from 'vitest'
import {
  activePage,
  authorBio,
  authorName,
  authorRole,
  authorSocials,
  authorWidgetTitle,
  blogGridLabel,
  blogPosts,
  brandName,
  footerAboutText,
  footerAboutTitle,
  footerCopyright,
  footerCredit,
  footerFollowTagline,
  footerFollowTitle,
  footerInstagramSeeds,
  footerInstagramTitle,
  footerMadeWith,
  footerNewsletterTagline,
  footerSocials,
  headerSocials,
  heroAutoAdvanceMs,
  heroNextLabel,
  heroPrevLabel,
  heroReadMoreLabel,
  heroSlides,
  imgUrl,
  menuCloseLabel,
  menuOpenLabel,
  pagesSubmenu,
  pagesSubmenuLabel,
  pagesToggleLabel,
  paginationLabel,
  paginationPages,
  newsletterEmailLabel,
  newsletterInvalidEmailMessage,
  newsletterPlaceholder,
  newsletterSubscribeLabel,
  newsletterSuccessMessage,
  newsletterTitle,
  popularPosts,
  popularPostsTitle,
  postCategories,
  postCategoriesTitle,
  searchFieldLabel,
  searchPlaceholder,
  searchSubmitLabel,
  searchWidgetTitle,
  topNavLinks,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(brandName).toBe('Glyph')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(pagesToggleLabel).toBe('Toggle pages menu')
    expect(pagesSubmenuLabel).toBe('Pages')
  })

  it('lists the top-level nav links and the Pages submenu', () => {
    expect(topNavLinks).toEqual(['Home', 'Category', 'Archive', 'Contact'])
    expect(pagesSubmenu).toEqual(['Single Blog', 'Elements'])
  })

  it('builds seeded picsum urls', () => {
    expect(imgUrl('glyph-hero-1', 1600, 700)).toBe(
      'https://picsum.photos/seed/glyph-hero-1/1600/700',
    )
  })

  it('defines the three social sets', () => {
    expect(headerSocials.map((social) => social.label)).toEqual([
      'Facebook',
      'Twitter',
      'Behance',
      'Dribbble',
    ])
    expect(authorSocials.map((social) => social.label)).toEqual([
      'Facebook',
      'Twitter',
      'GitHub',
      'Behance',
    ])
    expect(footerSocials.map((social) => social.label)).toEqual([
      'Facebook',
      'Twitter',
      'GitHub',
      'Behance',
    ])
    for (const social of [...headerSocials, ...authorSocials, ...footerSocials]) {
      expect(social.name).toBeTruthy()
    }
  })

  it('defines three hero slides with shared chrome', () => {
    expect(heroSlides).toHaveLength(3)
    for (const slide of heroSlides) {
      expect(slide.category).toBe('Gadgets')
      expect(slide.date).toBe('March 14, 2018')
      expect(slide.comments).toBe('05')
      expect(slide.title.length).toBeGreaterThan(0)
      expect(slide.excerpt.length).toBeGreaterThan(0)
    }
    expect(heroSlides[0]!.seed).toBe('glyph-hero-1')
    expect(heroSlides.map((slide) => slide.seed)).toEqual([
      'glyph-hero-1',
      'glyph-hero-2',
      'glyph-hero-3',
    ])
    expect(heroAutoAdvanceMs).toBe(4000)
    expect(heroReadMoreLabel).toBe('Read More')
    expect(heroPrevLabel).toBe('Previous slide')
    expect(heroNextLabel).toBe('Next slide')
  })

  it('defines nine blog posts with unique seeds', () => {
    expect(blogPosts).toHaveLength(9)
    expect(new Set(blogPosts.map((post) => post.seed)).size).toBe(9)
    for (const post of blogPosts) {
      expect(post.seed.startsWith('glyph-post-')).toBe(true)
      expect(post.date).toBe('March 14, 2018')
      expect(post.comments).toBe('05')
    }
    expect(blogGridLabel).toBe('Latest posts')
  })

  it('defines the pagination pages and active page', () => {
    expect(paginationPages).toEqual(['01', '02', '03', '04', '09'])
    expect(activePage).toBe('01')
    expect(paginationPages).toContain(activePage)
    expect(paginationLabel).toBe('Blog pagination')
  })

  it('defines the search and author widgets', () => {
    expect(searchWidgetTitle).toBe('Search')
    expect(searchPlaceholder).toBe('Search Keyword')
    expect(searchFieldLabel).toBe('Search the blog')
    expect(searchSubmitLabel).toBe('Submit search')
    expect(authorWidgetTitle).toBe('About author')
    expect(authorName).toBe('Charlie Barber')
    expect(authorRole).toBe('Senior blog writer')
    expect(authorBio).toContain('Lorem Ipsum')
  })

  it('defines four popular posts and seven categories', () => {
    expect(popularPostsTitle).toBe('Popular Posts')
    expect(popularPosts).toHaveLength(4)
    for (const post of popularPosts) {
      expect(post.seed.startsWith('glyph-pop-')).toBe(true)
      expect(post.time).toMatch(/Hours ago$/)
    }
    expect(postCategoriesTitle).toBe('Post Categories')
    expect(postCategories.map((category) => `${category.label} ${category.count}`)).toEqual([
      'Technology 37',
      'Lifestyle 24',
      'Fashion 59',
      'Art 29',
      'Food 15',
      'Architecture 09',
      'Adventure 44',
    ])
  })

  it('defines the newsletter labels and messages', () => {
    expect(newsletterTitle).toBe('Newsletter')
    expect(newsletterEmailLabel).toBe('Email address')
    expect(newsletterPlaceholder).toBe('Email Address')
    expect(newsletterSubscribeLabel).toBe('Subscribe')
    expect(newsletterInvalidEmailMessage).toBe('Please enter a valid email address.')
    expect(newsletterSuccessMessage).toBe('Thanks for subscribing! Please check your inbox.')
  })

  it('defines the footer copy and instagram seeds', () => {
    expect(footerAboutTitle).toBe('About Us')
    expect(footerAboutText).toContain('Lorem ipsum dolor sit amet')
    expect(footerNewsletterTagline).toBe('Stay updated with our latest trends')
    expect(footerInstagramTitle).toBe('Instagram Feed')
    expect(footerFollowTitle).toBe('Follow Us')
    expect(footerFollowTagline).toBe('Let us be social')
    expect(footerInstagramSeeds).toEqual([
      'glyph-ig-1',
      'glyph-ig-2',
      'glyph-ig-3',
      'glyph-ig-4',
      'glyph-ig-5',
      'glyph-ig-6',
    ])
    expect(footerCopyright).toBe('Copyright © All rights reserved')
    expect(footerMadeWith).toBe('This template is made with ♥ by')
    expect(footerCredit).toBe('Component Dock')
  })
})
