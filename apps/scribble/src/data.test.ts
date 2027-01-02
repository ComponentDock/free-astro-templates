import { describe, expect, it } from 'vitest'
import {
  documentTitle,
  featuredPost,
  footerCopyright,
  loadMoreLabel,
  logoLabel,
  menuCloseLabel,
  menuOpenLabel,
  navItems,
  navLabel,
  posts,
  readMoreLabel,
  scrollTopLabel,
  searchLabel,
  searchPlaceholder,
  siteDescription,
  siteName,
  skipLabel,
  socialLinks,
  socialPaths,
} from './data'

describe('data', () => {
  it('names the site and the document', () => {
    expect(siteName).toBe('Scribble')
    expect(documentTitle).toBe('Scribble — Blog Template')
    expect(skipLabel).toBe('Skip to content')
    expect(navLabel).toBe('Primary')
    expect(logoLabel).toBe('Scribble — home')
  })

  it('describes the four decorative nav items', () => {
    expect(navItems).toHaveLength(4)
    expect(navItems.map((item) => item.label)).toEqual(['Home', 'About', 'Scroll', 'Contact'])
    for (const item of navItems) {
      expect(item.href).toBe('#')
    }
  })

  it('names the sidebar controls', () => {
    expect(searchLabel).toBe('Search for:')
    expect(searchPlaceholder).toBe('Type here to search...')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(scrollTopLabel).toBe('Scroll to top')
    expect(readMoreLabel).toBe('Read more')
    expect(loadMoreLabel).toBe('LOAD MORE ENTRIES')
  })

  it('carries a build-time copyright year', () => {
    expect(footerCopyright).toBe(
      `© ${new Date().getFullYear()} Scribble HTML Template. Crafted with ♥ by Scribble.`,
    )
    expect(siteDescription).toBe(
      'Scribble is a simple and yet cool blog template for writers who love words.',
    )
  })

  it('lists the six rail socials with simple-icons paths', () => {
    expect(socialLinks.map((social) => social.label)).toEqual([
      'Twitter',
      'YouTube',
      'Facebook',
      'Vimeo',
      'Behance',
      'RSS',
    ])
    for (const social of socialLinks) {
      expect(social.href).toBe('#')
      expect(socialPaths[social.name].startsWith('M')).toBe(true)
    }
    expect(Object.keys(socialPaths)).toHaveLength(6)
  })

  it('mirrors the reference content: one featured post and five posts', () => {
    expect(featuredPost).toMatchObject({
      title: 'Whatever is begun in anger ends in shame',
      category: 'Crafting',
      date: 'February 12, 2016',
    })
    expect(featuredPost.excerpt).toContain('steamboating')

    expect(posts).toHaveLength(5)
    expect(posts.map((post) => post.category)).toEqual([
      'Science',
      'Art',
      'Life',
      'Coding',
      'Advocacy',
    ])
    for (const post of posts) {
      expect(post.date).toBe('February 12, 2016')
    }
  })
})
