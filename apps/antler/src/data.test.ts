import { describe, expect, it } from 'vitest'
import {
  brandName,
  brandTitle,
  contactAddress,
  contactEmail,
  contactPhone,
  copyrightText,
  emailLabel,
  emailPlaceholder,
  footerBlurb,
  heroBio,
  heroHeadline,
  heroIntro,
  heroName,
  imgUrl,
  infoHeading,
  infoLinks,
  invalidEmailMessage,
  menuCloseLabel,
  menuOpenLabel,
  navLinks,
  newsletterHeading,
  posts,
  questionsHeading,
  socials,
  subscribeButtonLabel,
  successMessage,
  viewAllArticlesLabel,
} from './data'

describe('data', () => {
  it('names the site and the header labels', () => {
    expect(brandName).toBe('antler')
    expect(brandTitle).toBe('Antler')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
  })

  it('lists the four nav links', () => {
    expect([...navLinks]).toEqual(['Home', 'Articles', 'About', 'Contact'])
  })

  it('builds seeded picsum URLs', () => {
    expect(imgUrl('antler-hero-avatar', 70, 70)).toBe(
      'https://picsum.photos/seed/antler-hero-avatar/70/70',
    )
  })

  it('carries the hero copy', () => {
    expect(heroName).toBe('Avery Antler')
    expect(heroHeadline).toContain('Newest News Update About Digital')
    expect(heroIntro).toContain('Vokalia and Consonantia')
    expect(heroBio).toContain('digital news editor')
  })

  it('ships six alternating article rows with unique cover seeds', () => {
    expect(posts).toHaveLength(6)
    expect(posts.map((post) => post.seed)).toEqual([
      'antler-1',
      'antler-2',
      'antler-3',
      'antler-5',
      'antler-6',
      'antler-7',
    ])
    for (const post of posts) {
      expect(post.date).toBe('Sept. 27, 2020')
      expect(post.comments).toBe('3')
      expect(post.author).toMatch(/^[A-Z]/)
      expect(post.role).not.toBe('')
      expect(post.avatar).toMatch(/^antler-a[1-4]$/)
      expect(post.title).not.toBe('')
    }
    expect(new Set(posts.map((post) => post.avatar)).size).toBe(4)
  })

  it('carries the newsletter labels', () => {
    expect(newsletterHeading).toBe('Subscribe to our Newsletter')
    expect(emailPlaceholder).toBe('Enter email address')
    expect(emailLabel).toBe('Email address')
    expect(subscribeButtonLabel).toBe('Subscribe')
    expect(invalidEmailMessage).toBe('Please enter a valid email address.')
    expect(successMessage).toBe('Thanks for subscribing! Please check your inbox.')
    expect(viewAllArticlesLabel).toBe('View all articles')
  })

  it('carries the footer copy and links', () => {
    expect(footerBlurb).toContain('behind the word mountains')
    expect(infoHeading).toBe('Info')
    expect([...infoLinks]).toEqual(['Blog', 'Career', 'Team', 'Team'])
    expect(questionsHeading).toBe('Have a Questions?')
    expect(contactAddress).toBe('203 Fake St. Mountain View, San Francisco, California, USA')
    expect(contactPhone).toBe('+2 392 3929 210')
    expect(contactEmail).toBe('info@yourdomain.com')
    expect(copyrightText).toBe('All rights reserved | This template is made with')
  })

  it('lists the three footer socials', () => {
    expect(socials.map((social) => social.name)).toEqual(['twitter', 'facebook', 'instagram'])
    expect(socials.map((social) => social.label)).toEqual(['Twitter', 'Facebook', 'Instagram'])
  })
})
