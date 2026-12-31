import { describe, expect, it } from 'vitest'
import {
  bannerAutoplayMs,
  bannerHeadline,
  bannerSlides,
  blogPosts,
  categoriesTitle,
  categoryRows,
  copyright,
  credit,
  followUsNames,
  footerInstagramCount,
  footerInstagramTitle,
  footerNewsletterPlaceholder,
  instagramPostLabel,
  instagramSidebarCount,
  instagramTitle,
  leftLinks,
  nextLabel,
  pageNumbers,
  paginationLabel,
  popularPosts,
  popularTitle,
  prevLabel,
  readMoreLabel,
  rightLinks,
  shareStripLabel,
  shareTitle,
  shareWidgetNames,
  siteName,
  skipLabel,
  slideIndicatorLabel,
  socialLinks,
  subscribeLabel,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(siteName).toBe('Rekindle')
    expect(skipLabel).toBe('Skip to main content')
    expect(paginationLabel).toBe('Pagination')
    expect(prevLabel).toBe('Previous')
    expect(nextLabel).toBe('Next')
    expect(readMoreLabel).toBe('Read More')
    expect(subscribeLabel).toBe('Subscribe')
    expect(copyright).toBe('Copyright © All rights reserved')
    expect(credit).toBe('This template is made with ♥ by Component Dock')
    expect(credit).toContain('Component Dock')
  })

  it('lists the nav link groups', () => {
    expect(leftLinks).toEqual(['Home', 'Category', 'Archive'])
    expect(rightLinks).toEqual(['Elements', 'Blog Detail', 'Contact'])
  })

  it('carries the banner copy', () => {
    expect(bannerHeadline).toBe('Make the world a better place with camera')
    expect(shareStripLabel).toBe('sharre now')
    expect(bannerAutoplayMs).toBe(4000)
    expect(bannerSlides.map((slide) => slide.seed)).toEqual([
      'rekindle-banner-1',
      'rekindle-banner-2',
      'rekindle-banner-3',
      'rekindle-banner-4',
    ])
    expect(bannerSlides[0]!.alt).toBe('Editorial photograph one')
    expect(bannerSlides).toHaveLength(4)
    expect(slideIndicatorLabel(0)).toBe('Go to slide 1')
    expect(slideIndicatorLabel(3)).toBe('Go to slide 4')
    expect(instagramPostLabel(0)).toBe('Instagram post 1')
    expect(instagramPostLabel(5)).toBe('Instagram post 6')
  })

  it('carries the eight blog posts in reference order', () => {
    expect(blogPosts).toHaveLength(8)
    expect(blogPosts.map((post) => post.seed)).toEqual([
      'rekindle-1',
      'rekindle-2',
      'rekindle-3',
      'rekindle-4',
      'rekindle-5',
      'rekindle-6',
      'rekindle-7',
      'rekindle-8',
    ])
    expect(blogPosts[0]!.title).toBe("There's goting to be a musical about meghan")
    expect(blogPosts[0]!.date).toBe('20th Nov, 2018')
    expect(blogPosts[0]!.comments).toBe('05')
    expect(blogPosts[0]!.category).toBe('Travel')
    for (const post of blogPosts) {
      expect(post.excerpt.length).toBeGreaterThan(0)
    }
  })

  it('lists the pagination pages', () => {
    expect(pageNumbers).toEqual(['01', '02', '03', '04', '09'])
  })

  it('carries the sidebar widgets data', () => {
    expect(categoriesTitle).toBe('Catgories')
    expect(categoryRows).toEqual([
      { name: 'Fashion', count: '59' },
      { name: 'Travel', count: '09' },
      { name: 'Lifestyle', count: '24' },
      { name: 'Shopping', count: '44' },
      { name: 'Food', count: '15' },
    ])
    expect(instagramTitle).toBe('Instagram')
    expect(instagramSidebarCount).toBe(6)
    expect(popularTitle).toBe('Popular Posts')
    expect(popularPosts).toHaveLength(4)
    expect(popularPosts[0]!.byline).toBe('Mate Winston | Dec 15')
    expect(shareTitle).toBe('Share this post')
    expect(shareWidgetNames).toEqual(['Facebook', 'Twitter', 'Pinterest', 'Instagram'])
  })

  it('carries the footer data', () => {
    expect(footerInstagramTitle).toBe('Instragram Feed')
    expect(footerInstagramCount).toBe(8)
    expect(footerNewsletterPlaceholder).toBe('Email Address')
    expect(followUsNames).toEqual(['Facebook', 'Twitter', 'Dribbble', 'Behance'])
  })

  it('lists the brand-icon paths with accessible labels', () => {
    expect(socialLinks.map((social) => social.name)).toEqual([
      'Facebook',
      'Twitter',
      'Pinterest',
      'Instagram',
      'Dribbble',
      'Behance',
    ])
    for (const social of socialLinks) {
      expect(social.label).toBe(`Share on ${social.name}`)
      expect(social.path.length).toBeGreaterThan(50)
    }
  })
})
