import { describe, expect, it } from 'vitest'
import {
  brandName,
  creditBrand,
  featured,
  imgUrl,
  navLinks,
  sidebarImg,
  verticalPosts,
  widePosts,
} from './data'

describe('data', () => {
  it('builds seeded placeholder image urls', () => {
    expect(imgUrl('volt-test', 600, 340)).toBe('https://picsum.photos/seed/volt-test/600/340')
    expect(sidebarImg).toBe('https://picsum.photos/seed/volt-sidebar/600/900')
  })

  it('ships the brand, nav and credit copy the page renders', () => {
    expect(brandName).toBe('Volt')
    expect(creditBrand).toBe('Volt')
    expect([...navLinks]).toEqual(['Home', 'Travel', 'Lifestyle', 'About', 'Contact'])
  })

  it('ships the three copy sets: featured, wide pair and nine verticals', () => {
    expect(featured.images).toHaveLength(3)
    expect(featured.images.map((image) => image.seed)).toEqual(['volt-f1', 'volt-f2', 'volt-f3'])
    expect(widePosts).toHaveLength(2)
    expect(verticalPosts).toHaveLength(9)

    // Default date (the makePost signature's optional parameter) …
    expect(featured.post.date).toBe('Sept. 10, 2019')
    expect(verticalPosts[0]!.date).toBe('Sept. 2, 2019')
    // … and explicitly-passed dates on both wide posts.
    expect(widePosts[0]!.date).toBe('Aug. 21, 2019')
    expect(widePosts[1]!.date).toBe('July 30, 2019')
    for (const post of [...widePosts, ...verticalPosts]) {
      expect(post.title.length).toBeGreaterThan(0)
      expect(post.excerpt.length).toBeGreaterThan(0)
      expect(post.seed.startsWith('volt-')).toBe(true)
    }
  })
})
