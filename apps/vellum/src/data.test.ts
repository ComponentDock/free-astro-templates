import { describe, expect, it } from 'vitest'
import {
  activePage,
  address,
  blogEntries,
  copyright,
  credit,
  email,
  footerBlurb,
  heroHeadline,
  heroImageAlt,
  heroParagraph,
  heroSubheading,
  informationLinks,
  latestNews,
  navLinks,
  nextLabel,
  pageCount,
  paginationLabel,
  phone,
  prevLabel,
  questionsTitle,
  scrollLabel,
  siteName,
  skipLabel,
  socialLinks,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(siteName).toBe('Vellum')
    expect(skipLabel).toBe('Skip to main content')
    expect(paginationLabel).toBe('Pagination')
    expect(prevLabel).toBe('Previous page')
    expect(nextLabel).toBe('Next page')
    expect(pageCount).toBe(5)
    expect(activePage).toBe(1)
    expect(copyright).toBe('Copyright © All rights reserved')
    expect(credit).toBe('This template is made with ♥ by Component Dock')
    expect(credit).toContain('Component Dock')
  })

  it('lists the nav links', () => {
    expect(navLinks).toEqual(['Home', 'Articles', 'Team', 'Contact'])
  })

  it('carries the hero copy', () => {
    expect(heroImageAlt).toBe('Featured hero photograph')
    expect(heroSubheading).toBe('Hello! Welcome to')
    expect(heroHeadline).toBe('Vellum blog')
    expect(heroParagraph).toContain('Vokalia and Consonantia')
    expect(scrollLabel).toBe('Scroll down to the blog')
  })

  it('carries nine blog entries with unique seeds', () => {
    expect(blogEntries).toHaveLength(9)
    expect(new Set(blogEntries.map((entry) => entry.seed)).size).toBe(9)
    expect(blogEntries.map((entry) => entry.seed)).toEqual([
      'vellum-1',
      'vellum-2',
      'vellum-3',
      'vellum-4',
      'vellum-5',
      'vellum-6',
      'vellum-7',
      'vellum-8',
      'vellum-9',
    ])
    expect(blogEntries[0]).toEqual({
      seed: 'vellum-1',
      category: 'Illustration',
      title: 'Build a Website in Minutes with Adobe Templates',
      date: '11/13/2019',
      readTime: '12 min read',
    })
    expect(blogEntries[1]!.category).toBe('Application')
    expect(blogEntries[2]!.category).toBe('Design')
    expect(blogEntries[8]!.title).toBe('A Beginner’s Guide to Watercolor Textures')
    for (const entry of blogEntries) {
      expect(entry.title.length).toBeGreaterThan(0)
      expect(entry.date).toMatch(/^\d{2}\/\d{2}\/\d{4}$/)
      expect(entry.readTime).toMatch(/min read$/)
    }
  })

  it('carries the three brand-icon social links', () => {
    expect(socialLinks.map((social) => social.name)).toEqual(['Twitter', 'Facebook', 'Instagram'])
    expect(socialLinks.map((social) => social.label)).toEqual([
      'Share on Twitter',
      'Share on Facebook',
      'Share on Instagram',
    ])
    for (const social of socialLinks) {
      expect(social.path.startsWith('M')).toBe(true)
      expect(social.path.length).toBeGreaterThan(100)
    }
  })

  it('carries the footer content', () => {
    expect(footerBlurb).toContain('Bookmarksgrove right at the coast.')
    expect(latestNews).toHaveLength(2)
    expect(latestNews[0]).toEqual({
      headline: 'Even the all-powerful Pointing has no control about the blind texts',
      meta: 'Oct. 16, 2019 · Admin · 19',
    })
    expect(informationLinks).toEqual(['Home', 'About', 'Articles', 'Contact'])
    expect(questionsTitle).toBe('Have a Questions?')
    expect(address).toBe('203 Fake St. Mountain View, San Francisco, California, USA')
    expect(phone).toBe('+2 392 3929 210')
    expect(email).toBe('info@yourdomain.com')
  })
})
