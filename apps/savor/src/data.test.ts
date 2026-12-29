import { describe, expect, it } from 'vitest'
import {
  aboutBlurb,
  aboutHeading,
  aboutPhotoAlt,
  blogLabel,
  blogPosts,
  brandName,
  brandPaths,
  categories,
  categoriesHeading,
  categoriesLabel,
  componentDockName,
  componentDockUrl,
  dropdownToggleLabel,
  featuredHeading,
  featuredLarge,
  featuredList,
  followHeading,
  footerCopyright,
  heroLabel,
  heroSlides,
  instagramFollowers,
  instagramHandle,
  instagramHeading,
  instagramTiles,
  imgUrl,
  loadMoreLabel,
  menuToggleLabel,
  mobileMenuLabel,
  mobilePagesHref,
  navLinks,
  nextSlideLabel,
  pagesDropdown,
  pagesDropdownLabel,
  previousSlideLabel,
  primaryNavLabel,
  searchLabel,
  searchPlaceholder,
  shareLabel,
  sidebarCategories,
  socialLabels,
  socialLinks,
  subscribeButtonLabel,
  subscribeHeading,
  subscribePlaceholder,
  subscribeSuccess,
  subscribeText,
} from './data'

describe('data', () => {
  it('ships the brand, nav links and chrome labels', () => {
    expect(brandName).toBe('Savor')
    expect(primaryNavLabel).toBe('Primary')
    expect(mobileMenuLabel).toBe('Mobile menu')
    expect(menuToggleLabel).toBe('Open menu')
    expect(searchLabel).toBe('Search')
    expect(searchPlaceholder).toBe('Search')
    expect(subscribeButtonLabel).toBe('Subscribe')
    expect(dropdownToggleLabel).toBe('Toggle pages dropdown')
    expect(navLinks.map((link) => `${link.label} ${link.href}`)).toEqual([
      'Home #home',
      'Recipes #blog',
      'Dinner #categories',
      'Desserts #categories',
    ])
    expect(pagesDropdownLabel).toBe('Pages')
    expect(mobilePagesHref).toBe('#about')
    expect(pagesDropdown.map((item) => `${item.label} ${item.href}`)).toEqual([
      'Categories Grid #categories',
      'Categories List #categories',
      'Single Post #blog',
      'About #about',
      'Contact #footer',
    ])
  })

  it('builds seeded picsum URLs', () => {
    expect(imgUrl('savor-hero-1', 1600, 633)).toBe(
      'https://picsum.photos/seed/savor-hero-1/1600/633',
    )
  })

  it('ships six social labels with inline brand glyph paths', () => {
    expect(socialLinks).toEqual([
      'facebook',
      'twitter',
      'pinterest',
      'instagram',
      'google-plus',
      'youtube',
    ])
    socialLinks.forEach((name) => {
      expect(socialLabels[name]).toBeTruthy()
      expect(brandPaths[name].startsWith('M')).toBe(true)
    })
  })

  it('ships four hero slides with date, category and byline', () => {
    expect(heroLabel).toBe('Featured stories')
    expect(previousSlideLabel).toBe('Previous slide')
    expect(nextSlideLabel).toBe('Next slide')
    expect(heroSlides).toHaveLength(4)
    expect(heroSlides[0]).toEqual({
      title: 'Vegan White Peach Mug Cobbler With Cardamom',
      day: '08',
      month: 'Aug',
      category: 'Vegan Desserts',
      byline: 'by Admin · 3 min read · 20 Comment',
      seed: 'savor-hero-1',
    })
    expect(heroSlides[3]!.seed).toBe('savor-hero-4')
  })

  it('ships four category tiles', () => {
    expect(categoriesLabel).toBe('Categories')
    expect(categories).toHaveLength(4)
    expect(categories.map((tile) => `${tile.name} ${tile.posts}`)).toEqual([
      'Dinner 128 Posts',
      'Desserts 96 Posts',
      'Vegan 74 Posts',
      'Breakfast 52 Posts',
    ])
  })

  it('ships six blog posts in mixed variants', () => {
    expect(blogLabel).toBe('Blog posts')
    expect(shareLabel).toBe('Share this post')
    expect(loadMoreLabel).toBe('Load More')
    expect(blogPosts).toHaveLength(6)
    expect(blogPosts.map((post) => post.variant)).toEqual([
      'standard',
      'plain',
      'standard',
      'small',
      'standard',
      'small',
    ])
    expect(blogPosts.map((post) => post.seed)).toEqual([
      'savor-post-1',
      'savor-post-2',
      'savor-post-3',
      'savor-post-4',
      'savor-post-5',
      'savor-post-6',
    ])
    expect(blogPosts.every((post) => post.byline === 'by Admin')).toBe(true)
  })

  it('ships the sidebar widget copy', () => {
    expect(aboutHeading).toBe('About Me')
    expect(aboutBlurb).toBe('Hi every one! I’m Lena Mollein.')
    expect(aboutPhotoAlt).toBe('Portrait of Lena Mollein, the Savor author')
    expect(followHeading).toBe('Follow')
    expect(featuredHeading).toBe('Featured Posts')
    expect(featuredLarge).toEqual({
      title: 'The Best Grass Stain Remover Is Already In Your Pantry',
      date: 'Aug 08, 2018',
      seed: 'savor-featured-large',
    })
    expect(featuredList).toHaveLength(4)
    expect(featuredList[3]!.seed).toBe('savor-featured-4')
    expect(categoriesHeading).toBe('Categories')
    expect(sidebarCategories).toEqual([
      { name: 'Dinner', count: '128' },
      { name: 'Desserts', count: '96' },
      { name: 'Vegan', count: '74' },
      { name: 'Breakfast', count: '52' },
    ])
    expect(subscribeHeading).toBe('Subscribe')
    expect(subscribeText).toContain('delivered straight to your inbox')
    expect(subscribePlaceholder).toBe('Enter your email')
    expect(subscribeSuccess).toBe('Thanks for subscribing!')
  })

  it('ships the Instagram strip and footer copy', () => {
    expect(instagramHeading).toBe('Instagram')
    expect(instagramHandle).toBe('@savorblog')
    expect(instagramFollowers).toBe('128k Followers')
    expect(instagramTiles).toEqual([
      'savor-ig-1',
      'savor-ig-2',
      'savor-ig-3',
      'savor-ig-4',
      'savor-ig-5',
      'savor-ig-6',
    ])
    expect(footerCopyright).toBe('All rights reserved.')
    expect(componentDockName).toBe('Component Dock')
    expect(componentDockUrl).toBe('https://www.componentdock.com/')
  })
})
