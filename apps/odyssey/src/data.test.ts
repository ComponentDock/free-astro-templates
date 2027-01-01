import { describe, expect, it } from 'vitest'
import {
  authorBio,
  authorName,
  authorRole,
  authorWidgetLabel,
  authorWidgetName,
  blogListLabel,
  blogPosts,
  categories,
  categoriesTitle,
  continueReadingLabel,
  copyright,
  dropdownOpenLabel,
  dropdownToggleLabel,
  emailPlaceholder,
  footerAboutBlurb,
  footerAboutTitle,
  footerCredit,
  footerInstagramCount,
  footerInstagramTitle,
  footerNewsletterTagline,
  footerNewsletterTitle,
  followUsTagline,
  followUsTitle,
  heroHeadline,
  heroSlideLabel,
  heroSlides,
  instagramImageLabel,
  mobileMenuLabel,
  navItems,
  nextPageLabel,
  nextSlideLabel,
  pageLinkLabel,
  paginationLabel,
  paginationPages,
  postCategory,
  postComments,
  postDate,
  postMetaLabel,
  postSliderLabel,
  postType,
  popularPosts,
  popularTitle,
  prevPageLabel,
  prevSlideLabel,
  readMoreLabel,
  searchLabel,
  searchPlaceholder,
  sidebarLabel,
  siteName,
  skipLabel,
  slideIndicatorLabel,
  sliderPosts,
  socialLabel,
  socialNames,
  subscribeError,
  subscribeLabel,
  subscribeSuccess,
  newsletterTitle,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(siteName).toBe('Odyssey')
    expect(skipLabel).toBe('Skip to main content')
    expect(mobileMenuLabel).toBe('Toggle navigation menu')
    expect(blogListLabel).toBe('Blog posts')
    expect(postMetaLabel).toBe('Post meta')
    expect(paginationLabel).toBe('Blog pagination')
    expect(sidebarLabel).toBe('Sidebar')
    expect(copyright).toBe(`© ${new Date().getFullYear()} Odyssey. All rights reserved.`)
  })

  it('lists the nav items with real anchors and the active Home link', () => {
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Category',
      'Archive',
      'Pages',
      'Blog',
      'Contact',
    ])
    for (const item of navItems) {
      expect(item.href).toBe('#top')
    }
    expect(navItems.filter((item) => item.active)).toHaveLength(1)
    expect(navItems.find((item) => item.active)?.label).toBe('Home')
    expect(navItems.find((item) => item.label === 'Pages')?.children).toEqual(['Elements'])
    expect(navItems.find((item) => item.label === 'Blog')?.children).toEqual(['Blog Details'])
  })

  it('builds the dropdown accessible names', () => {
    expect(dropdownToggleLabel('Pages')).toBe('Toggle Pages submenu')
    expect(dropdownOpenLabel('Pages')).toBe('Pages submenu open')
  })

  it('carries the banner hero copy', () => {
    expect(heroHeadline).toEqual(['Charter Yacht', 'The Luxury Of Traveling'])
    expect(heroSlideLabel).toBe('Travel destinations slideshow')
    expect(heroSlides.map((slide) => slide.seed)).toEqual([
      'odyssey-hero-1',
      'odyssey-hero-2',
      'odyssey-hero-3',
    ])
    expect(heroSlides[0]!.alt).toContain('yacht')
    expect(prevSlideLabel).toBe('Previous slide')
    expect(nextSlideLabel).toBe('Next slide')
    expect(slideIndicatorLabel(0)).toBe('Go to slide 1')
    expect(slideIndicatorLabel(2)).toBe('Go to slide 3')
  })

  it('carries the featured post slider copy', () => {
    expect(postSliderLabel).toBe('Featured posts')
    expect(authorName).toBe('Marvel Maison')
    expect(postDate).toBe('13th Oct, 2018')
    expect(postType).toBe('Image Post')
    expect(postCategory).toBe('Food & Travel')
    expect(postComments).toBe('03 Comments')
    expect(readMoreLabel).toBe('Read More')
    expect(sliderPosts).toHaveLength(4)
    expect(sliderPosts.map((post) => post.seed)).toEqual([
      'odyssey-slide-1',
      'odyssey-slide-2',
      'odyssey-slide-3',
      'odyssey-slide-4',
    ])
    for (const post of sliderPosts) {
      expect(post.excerpt.length).toBeGreaterThan(0)
    }
  })

  it('carries the five blog posts and the pagination copy', () => {
    expect(blogPosts).toHaveLength(5)
    expect(blogPosts[0]!.title).toBe("It's Hurricane Season But We Are Visiting Hilton Island")
    expect(blogPosts.map((post) => post.seed)).toEqual([
      'odyssey-post-1',
      'odyssey-post-2',
      'odyssey-post-3',
      'odyssey-post-4',
      'odyssey-post-5',
    ])
    expect(continueReadingLabel).toBe('continue Reading')
    expect(paginationPages).toEqual(['01', '02', '03', '04', '09'])
    expect(prevPageLabel).toBe('Previous')
    expect(nextPageLabel).toBe('Next')
    expect(pageLinkLabel('01')).toBe('Page 01')
  })

  it('carries the sidebar widget copy', () => {
    expect(searchPlaceholder).toBe('Search Posts')
    expect(searchLabel).toBe('Search')
    expect(authorWidgetName).toBe('Charlie ALison Barber')
    expect(authorRole).toBe('Senior blog writer')
    expect(authorBio.length).toBeGreaterThan(0)
    expect(authorWidgetLabel).toBe('About the author')
    expect(socialNames).toEqual(['Facebook', 'Twitter', 'Dribbble', 'Behance'])
    expect(socialLabel('Facebook')).toBe('Visit Facebook profile')
    expect(popularTitle).toBe('Popular Posts')
    expect(popularPosts).toHaveLength(4)
    expect(popularPosts[0]).toEqual({
      title: 'Space Final Frontier',
      time: '02 hours ago',
      seed: 'odyssey-popular-1',
    })
    expect(categoriesTitle).toBe('Post Categories')
    expect(categories).toHaveLength(7)
    expect(categories[0]).toEqual({ name: 'Techlology', count: '37' })
    expect(categories[6]).toEqual({ name: 'Adventure', count: '44' })
    expect(newsletterTitle).toBe('Newsletter')
    expect(emailPlaceholder).toBe('Email Address')
    expect(subscribeLabel).toBe('Subscribe Now')
    expect(subscribeSuccess).toBe('Thanks for subscribing!')
    expect(subscribeError).toBe('Please enter a valid email address.')
  })

  it('carries the footer copy', () => {
    expect(footerAboutTitle).toBe('About Us')
    expect(footerAboutBlurb).toContain('Lorem ipsum')
    expect(footerNewsletterTitle).toBe('Newsletter')
    expect(footerNewsletterTagline).toBe('Stay updated with our latest trends')
    expect(footerInstagramTitle).toBe('Instagram Feed')
    expect(footerInstagramCount).toBe(8)
    expect(instagramImageLabel(0)).toBe('Instagram feed image 1')
    expect(instagramImageLabel(7)).toBe('Instagram feed image 8')
    expect(followUsTitle).toBe('Follow Us')
    expect(followUsTagline).toBe('Let us be social')
    expect(footerCredit).toBe('Component Dock')
    expect(copyright).toContain(siteName)
    expect(copyright).not.toContain(footerCredit)
  })
})
