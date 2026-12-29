import { describe, expect, it } from 'vitest'
import {
  archives,
  author,
  contact,
  counters,
  destinations,
  navItems,
  popularArticles,
  posts,
  socials,
  slides,
  tags,
} from './data'

describe('data', () => {
  it('ships five nav items with four dropdowns', () => {
    expect(navItems).toHaveLength(5)
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Post',
      'Archives',
      'Pages',
      'Contact',
    ])
    expect(navItems.filter((item) => item.children)).toHaveLength(4)
    expect(navItems[0]!.children).toEqual([
      { label: 'Home with slider', href: '#home' },
      { label: 'Home with full slider', href: '#home' },
      { label: 'Home with parallax', href: '#home' },
    ])
    expect(navItems[4]).toEqual({ label: 'Contact', href: '#footer' })
  })

  it('builds seeded picsum urls for the two hero slides', () => {
    expect(slides).toHaveLength(2)
    expect(slides.map((slide) => slide.watermark)).toEqual(['Europe', 'USA'])
    expect(slides[0]!.image).toBe('https://picsum.photos/seed/nomad-hero-1/900/1200')
    expect(slides[1]!.image).toBe('https://picsum.photos/seed/nomad-hero-2/900/1200')
    expect(slides[0]!.avatar).toContain('seed/nomad-avatar-1')
    expect(slides[1]!.headline).toBe('Hawaii known as the Big Island')
  })

  it('carries five posts with unique watermarks and seeded images', () => {
    expect(posts).toHaveLength(5)
    expect(new Set(posts.map((post) => post.title)).size).toBe(5)
    expect(posts.map((post) => post.watermark)).toEqual([
      'South America',
      'Europe',
      'Asia',
      'Africa',
      'USA',
    ])
    for (const [index, post] of posts.entries()) {
      expect(post.image).toBe(`https://picsum.photos/seed/nomad-blog-${index + 1}/1200/800`)
    }
  })

  it('lists six destinations with their counts', () => {
    expect(destinations).toEqual([
      { label: 'Africa', count: 6 },
      { label: 'Asia', count: 8 },
      { label: 'Australia', count: 2 },
      { label: 'Europe', count: 2 },
      { label: 'North America', count: 7 },
      { label: 'South America', count: 5 },
    ])
  })

  it('has three popular articles with thumbs and identical meta', () => {
    expect(popularArticles).toHaveLength(3)
    expect(popularArticles.every((item) => item.meta === 'Oct. 04, 2018 Dave Lewis 19')).toBe(true)
    expect(popularArticles[0]!.thumb).toContain('seed/nomad-pop-1')
    expect(popularArticles[2]!.thumb).toContain('seed/nomad-pop-3')
  })

  it('lists the eight tags', () => {
    expect(tags).toEqual([
      'dish',
      'menu',
      'food',
      'sweet',
      'tasty',
      'delicious',
      'desserts',
      'drinks',
    ])
  })

  it('lists the six archive months', () => {
    expect(archives).toHaveLength(6)
    expect(archives[0]).toEqual({ label: 'September 2018', count: 6 })
    expect(archives[5]).toEqual({ label: 'April 2018', count: 3 })
  })

  it('defines the author, counters, socials and contact block', () => {
    expect(author).toEqual({
      name: 'Dave Lewis',
      date: 'October 04, 2018',
      avatar: 'https://picsum.photos/seed/nomad-author/160/160',
    })
    expect(counters).toEqual([
      { icon: 'heart', value: 3 },
      { icon: 'eye', value: 100 },
      { icon: 'comment', value: 5 },
    ])
    expect(socials.map((social) => social.label)).toEqual(['Twitter', 'Facebook', 'Instagram'])
    expect(contact).toEqual({
      address: '203 Fake St. Mountain View, San Francisco, California, USA',
      phone: '+2 392 3929 210',
      email: 'info@yourdomain.com',
    })
  })
})
