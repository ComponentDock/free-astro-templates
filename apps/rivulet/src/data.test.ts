import { describe, expect, it } from 'vitest'
import {
  footerSocials,
  heroQuote,
  heroTitle,
  imgUrl,
  madeWithText,
  navItems,
  posts,
  readMoreLabel,
  scrollLabel,
  siteName,
  socialLabels,
  testimonials,
  testimonialsLabel,
  watchVideoLabel,
} from './data'

describe('data', () => {
  it('builds deterministic seeded placeholder URLs', () => {
    expect(imgUrl('rivulet-post-1', 1600, 900)).toBe(
      'https://picsum.photos/seed/rivulet-post-1/1600/900',
    )
    expect(imgUrl('rivulet-post-5', 1600, 900)).toBe(
      'https://picsum.photos/seed/rivulet-post-5/1600/900',
    )
  })

  it('ships the chrome strings and the six-entry nav', () => {
    expect(siteName).toBe('Rivulet')
    expect(heroTitle).toBe('DESIGNER. PHOTOGRAPHER. BLOGGER.')
    expect(heroQuote).toContain('you recognized yourself as a friend')
    expect(scrollLabel).toBe('Scroll down')
    expect(navItems).toEqual(['Home', 'About', 'About 2', 'About 3', 'Gallery', 'Contact'])
    expect(readMoreLabel).toBe('READ MORE')
    expect(watchVideoLabel).toBe('WATCH VIDEO')
    expect(madeWithText).toBe('All rights reserved | This template is made with')
  })

  it('ships five posts with distinct seeds and two video posts', () => {
    expect(posts).toHaveLength(5)
    expect(posts.map((post) => post.seed)).toEqual([
      'rivulet-post-1',
      'rivulet-post-2',
      'rivulet-post-3',
      'rivulet-post-4',
      'rivulet-post-5',
    ])
    expect(posts.map((post) => post.hasVideo)).toEqual([false, true, false, true, false])
    expect(posts[0]?.title).toBe("Start by doing what's necessary then do what's possible")
    expect(posts[4]?.categories).toBe('Books / 6 Comments')
    expect(new Set(posts.map((post) => post.date)).size).toBe(1)
  })

  it('ships three testimonials and the four footer socials', () => {
    expect(testimonials).toHaveLength(3)
    expect(testimonials.map((t) => t.author)).toEqual([
      'CHRISTIAN LINDHOLM',
      'JAY-Z',
      'MIKE DAVISON',
    ])
    expect(testimonials[0]?.quote).toContain('emotional connection with their customers')
    expect(testimonialsLabel).toBe('Testimonials')
    expect(footerSocials).toEqual(['twitter', 'linkedin', 'dribbble', 'instagram'])
    expect(footerSocials.map((name) => socialLabels[name])).toEqual([
      'Twitter',
      'Linkedin',
      'Dribbble',
      'Instagram',
    ])
  })
})
