import { describe, expect, it } from 'vitest'
import {
  aboutHeading,
  aboutLinks,
  adImage,
  adImgAlt,
  adLabel,
  asideCloseLabel,
  asideOpenLabel,
  badgeClass,
  badgeColor,
  categoryCounts,
  categoryLinkClass,
  categoryLinks,
  categoriesHeading,
  copyrightLine,
  documentTitle,
  drawerLabel,
  drawerNavLabel,
  drawerPosts,
  featuredGreyLabel,
  featuredHeading,
  featuredLarge,
  featuredPosts,
  followLabel,
  footerLabel,
  footerNavLabel,
  footerNavLinks,
  mostRead,
  mostReadHeading,
  navHover,
  navHoverClass,
  navLabel,
  navLinks,
  newsletterHeading,
  newsletterLabel,
  newsletterPlaceholder,
  newsletterThanks,
  postImage,
  postsSidebarLabel,
  recentHeading,
  recentPosts,
  recentSectionLabel,
  searchCloseLabel,
  searchOpenLabel,
  searchPlaceholder,
  searchSubmitLabel,
  sidebarLabel,
  siteDescription,
  siteName,
  skipLabel,
  socialLabel,
  socialLinks,
  socialPaths,
  subscribeLabel,
  tags,
  type CategoryCount,
  type CategoryId,
  type NavLink,
  type Post,
  type SocialLink,
  type SocialName,
} from './data'

describe('data', () => {
  it('names the site and the document', () => {
    expect(siteName).toBe('Newsstand')
    expect(documentTitle).toBe('Newsstand — Magazine & Blog Template')
    expect(skipLabel).toBe('Skip to content')
    expect(siteDescription).toContain('magazine & blog landing template')
  })

  it('lists the six nav links with category ids', () => {
    expect(navLinks.map((link) => link.label)).toEqual([
      'News',
      'Popular',
      'Web Design',
      'JavaScript',
      'CSS',
      'TypeScript',
    ])
    expect(navLabel).toBe('Main')
    expect(asideOpenLabel).toBe('Open menu')
    expect(asideCloseLabel).toBe('Close menu')
    expect(searchOpenLabel).toBe('Open search')
    expect(searchCloseLabel).toBe('Close search')
    expect(searchPlaceholder).toBe('Enter Your Search ...')
    expect(searchSubmitLabel).toBe('Submit search')
    const news: NavLink = navLinks[0]!
    expect(news.href).toBe('#')
    expect(news.categoryId).toBeUndefined()
    expect(navLinks[2]!.categoryId).toBe(1)
    expect(navLinks[5]!.categoryId).toBe(4)
  })

  it('maps category ids to badge and hover classes', () => {
    expect(badgeClass).toEqual({
      1: 'bg-cat-1',
      2: 'bg-brand',
      3: 'bg-cat-3',
      4: 'bg-cat-4',
    })
    expect(badgeColor(1)).toBe('bg-cat-1')
    expect(badgeColor(4)).toBe('bg-cat-4')
    expect(badgeColor(undefined)).toBe('bg-ink')
    expect(navHoverClass[2]).toBe('hover:text-brand')
    expect(navHover(3)).toBe('hover:text-cat-3')
    expect(navHover(undefined)).toBe('hover:text-brand')
    expect(categoryLinkClass[1]).toBe('text-cat-1 hover:underline')
    expect(categoryLinkClass[4]).toBe('text-cat-4 hover:underline')
  })

  it('defines the section headings and labels', () => {
    expect(recentHeading).toBe('Recent Posts')
    expect(featuredHeading).toBe('Featured Posts')
    expect(mostReadHeading).toBe('Most Read')
    expect(categoriesHeading).toBe('Categories')
    expect(recentSectionLabel).toBe('Recent posts')
    expect(featuredGreyLabel).toBe('Featured posts')
    expect(postsSidebarLabel).toBe('Featured posts with sidebar')
    expect(sidebarLabel).toBe('Sidebar')
  })

  it('defines the recent posts with categories, dates and seeds', () => {
    expect(recentPosts).toHaveLength(6)
    for (const post of recentPosts) {
      const typed: Post = post
      expect(typed.title.length).toBeGreaterThan(0)
      expect(typed.date).toMatch(/^[A-Z][a-z]+ \d{2}, \d{4}$/)
      expect(typed.seed).toContain('newsstand-')
      expect(typed.categoryId === undefined || 1 <= typed.categoryId).toBe(true)
    }
    expect(recentPosts[0]!.categoryId).toBe(1)
    expect(recentPosts[4]!.categoryId).toBe(4)
    expect(recentPosts[5]!.categoryId).toBe(3)
  })

  it('builds seeded placeholder image URLs', () => {
    expect(postImage(recentPosts[0]!, 800, 500)).toBe(
      'https://picsum.photos/seed/newsstand-1/800/500',
    )
    expect(postImage(featuredLarge[1]!, 1200, 675)).toBe(
      'https://picsum.photos/seed/newsstand-8/1200/675',
    )
    expect(postImage(mostRead[3]!, 150, 100)).toBe(
      'https://picsum.photos/seed/newsstand-16/150/100',
    )
  })

  it('defines the grey-band featured cards', () => {
    expect(featuredLarge).toHaveLength(2)
    expect(featuredLarge[0]!.seed).toBe('newsstand-7')
    expect(featuredLarge[1]!.categoryId).toBe(1)
  })

  it('defines the second section posts and the ad box', () => {
    expect(featuredPosts).toHaveLength(4)
    expect(featuredPosts[0]!.categoryId).toBe(4)
    expect(adLabel).toBe('Advertisement')
    expect(adImgAlt).toBe('Advertisement placeholder')
    expect(adImage).toBe('https://picsum.photos/seed/newsstand-17/300/250')
  })

  it('defines the most-read widget rows', () => {
    expect(mostRead).toHaveLength(4)
    expect(mostRead[0]!.title).toBe('The Best Free Fonts For Your Next Project')
    expect(mostRead[3]!.title).toContain("TypeScript's")
  })

  it('defines the drawer copy', () => {
    expect(drawerLabel).toBe('Menu drawer')
    expect(drawerNavLabel).toBe('Drawer')
    expect(drawerPosts).toEqual(recentPosts.slice(0, 3))
    expect(followLabel).toBe('Follow us')
  })

  it('defines the category counts from the reference', () => {
    expect(categoryCounts.map((cat: CategoryCount) => cat.count)).toEqual([340, 74, 41, 35])
    expect(categoryCounts[0]!.name).toBe('Web Design')
    expect(categoryCounts[2]!.categoryId).toBe(4)
    expect(categoryCounts[3]!.name).toBe('CSS')
  })

  it('defines the nine tag pills', () => {
    expect(tags).toEqual([
      'Chrome',
      'CSS',
      'Tutorial',
      'Backend',
      'TypeScript',
      'Design',
      'Development',
      'JavaScript',
      'Website',
    ])
  })

  it('defines the footer copy and columns', () => {
    expect(footerLabel).toBe('Footer')
    expect(footerNavLabel).toBe('Footer links')
    expect(footerNavLinks).toEqual(['Privacy Policy', 'Advertisement'])
    expect(aboutHeading).toBe('About Us')
    expect(aboutLinks).toEqual(['About Us', 'Join Us', 'Contacts'])
    expect(categoryLinks).toEqual(['Web Design', 'JavaScript', 'CSS', 'TypeScript'])
    expect(newsletterHeading).toBe('Join our Newsletter')
    expect(newsletterLabel).toBe('Email address')
    expect(newsletterPlaceholder).toBe('Enter your email')
    expect(subscribeLabel).toBe('Subscribe')
    expect(newsletterThanks).toBe('Thanks for subscribing!')
    expect(copyrightLine).toBe('All rights reserved | This template is made with ♥ by Newsstand')
  })

  it('defines the social links and brand icon paths', () => {
    expect(socialLabel).toBe('Social links')
    expect(socialLinks.map((link: SocialLink) => link.label)).toEqual([
      'Facebook',
      'X',
      'Pinterest',
      'YouTube',
      'TikTok',
    ])
    for (const link of socialLinks) {
      expect(link.href).toBe('#')
      expect(socialPaths[link.name as SocialName].startsWith('M')).toBe(true)
    }
    expect(Object.keys(socialPaths)).toEqual(['facebook', 'x', 'pinterest', 'youtube', 'tiktok'])
  })

  it('keeps typed shapes intact', () => {
    const post: Post = recentPosts[0]!
    expect(typeof post.category).toBe('string')
    const ids: CategoryId[] = [1, 2, 3, 4]
    expect(ids).toHaveLength(4)
  })
})
