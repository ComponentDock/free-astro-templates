import { describe, expect, it } from 'vitest'
import {
  authorAvatar,
  authorName,
  bioName,
  bioSocials,
  bioText,
  blogGridLabel,
  categories,
  categoriesHeading,
  commentCount,
  documentTitle,
  footerAboutHeading,
  footerAboutText,
  footerCopyright,
  footerLatestHeading,
  footerPosts,
  footerSocials,
  goToSlideLabel,
  heroSlides,
  imgUrl,
  latestHeading,
  latestPosts,
  menuCloseLabel,
  menuOpenLabel,
  navLabel,
  navSections,
  nextPageLabel,
  nextSlideLabel,
  pageLabel,
  paginationLabel,
  popularHeading,
  popularPosts,
  postDate,
  postTitle,
  previousPageLabel,
  previousSlideLabel,
  quickLinks,
  quickLinksHeading,
  readBioLabel,
  readMoreLabel,
  sidebarSearchLabel,
  sidebarSearchPlaceholder,
  siteDescription,
  siteName,
  skipLabel,
  sliderLabel,
  socialHeading,
  socialLabels,
  socialPaths,
  tags,
  tagsHeading,
  topBarSearchLabel,
  topBarSearchPlaceholder,
  topBarSocials,
  type NavSection,
  type SocialName,
} from './data'

describe('data', () => {
  it('names the site and the document', () => {
    expect(siteName).toBe('Typeface')
    expect(documentTitle).toBe('Typeface — Minimal Blog Template')
    expect(siteDescription).toContain('minimal blog template')
    expect(siteDescription).toContain('Astro')
    expect(skipLabel).toBe('Skip to content')
    expect(navLabel).toBe('Main navigation')
  })

  it('defines the shared post meta', () => {
    expect(authorName).toBe('Mira Cole')
    expect(authorAvatar).toBe('https://picsum.photos/seed/typeface-4/60/60')
    expect(postDate).toBe('March 15, 2018')
    expect(commentCount).toBe(3)
    expect(postTitle).toBe('How to Find the Video Games of Your Youth')
  })

  it('builds seeded placeholder image URLs', () => {
    expect(imgUrl('typeface-1', 1600, 900)).toBe('https://picsum.photos/seed/typeface-1/1600/900')
    expect(imgUrl('typeface-5', 600, 400)).toBe('https://picsum.photos/seed/typeface-5/600/400')
    expect(imgUrl('typeface-13', 400, 260)).toBe('https://picsum.photos/seed/typeface-13/400/260')
  })

  it('lists the top-bar socials and search copy', () => {
    expect(topBarSocials).toEqual(['twitter', 'facebook', 'instagram', 'youtube'])
    expect(topBarSearchPlaceholder).toBe('Type keyword to search...')
    expect(topBarSearchLabel).toBe('Search the site')
  })

  it('labels every social network', () => {
    expect(socialLabels.twitter).toBe('Twitter')
    expect(socialLabels.youtube).toBe('YouTube')
    expect(socialLabels.vimeo).toBe('Vimeo')
    for (const name of Object.keys(socialLabels) as SocialName[]) {
      expect(socialPaths[name].startsWith('M')).toBe(true)
    }
    expect(Object.keys(socialPaths)).toEqual([
      'twitter',
      'facebook',
      'instagram',
      'youtube',
      'vimeo',
    ])
  })

  it('defines the hamburger labels', () => {
    expect(menuOpenLabel).toBe('Open navigation menu')
    expect(menuCloseLabel).toBe('Close navigation menu')
  })

  it('lists the six nav sections with two dropdowns', () => {
    expect(navSections.map((section: NavSection) => section.label)).toEqual([
      'Home',
      'Business',
      'Travel',
      'Categories',
      'About',
      'Contact',
    ])
    expect(navSections.every((section) => section.href === '#')).toBe(true)
    expect(navSections[2]!.children!.map((child) => child.label)).toEqual([
      'Asia',
      'Europe',
      'Dubai',
      'Africa',
      'South America',
    ])
    expect(navSections[3]!.children!.map((child) => child.label)).toEqual([
      'Lifestyle',
      'Food',
      'Adventure',
      'Travel',
      'Business',
    ])
    expect(navSections[0]!.children).toBeUndefined()
    expect(navSections[4]!.children).toBeUndefined()
  })

  it('defines the three hero slides', () => {
    expect(heroSlides).toHaveLength(3)
    expect(heroSlides.map((slide) => slide.category)).toEqual(['Food', 'Travel', 'Sports'])
    expect(heroSlides[0]!.seed).toBe('typeface-1')
    expect(heroSlides[2]!.seed).toBe('typeface-3')
    for (const slide of heroSlides) {
      expect(slide.title).toBe(postTitle)
      expect(slide.excerpt.length).toBeGreaterThan(0)
    }
    expect(sliderLabel).toBe('Featured posts')
    expect(previousSlideLabel).toBe('Previous slide')
    expect(nextSlideLabel).toBe('Next slide')
    expect(goToSlideLabel(1)).toBe('Go to slide 1')
    expect(goToSlideLabel(3)).toBe('Go to slide 3')
  })

  it('defines the eight latest posts and the grid labels', () => {
    expect(latestHeading).toBe('Latest Posts')
    expect(blogGridLabel).toBe('Latest posts')
    expect(latestPosts).toHaveLength(8)
    expect(latestPosts[0]!.seed).toBe('typeface-5')
    expect(latestPosts[7]!.seed).toBe('typeface-12')
    for (const post of latestPosts) {
      expect(post.title).toBe(postTitle)
      expect(post.excerpt.length).toBeGreaterThan(0)
    }
  })

  it('defines the pagination labels', () => {
    expect(paginationLabel).toBe('Page navigation')
    expect(previousPageLabel).toBe('Previous page')
    expect(nextPageLabel).toBe('Next page')
    expect(pageLabel(1)).toBe('Page 1')
    expect(pageLabel(5)).toBe('Page 5')
  })

  it('defines the sidebar copy', () => {
    expect(sidebarSearchPlaceholder).toBe('Type a keyword and hit enter')
    expect(sidebarSearchLabel).toBe('Search the blog')
    expect(bioName).toBe('David Craig')
    expect(bioText).toContain('Lisbon')
    expect(readBioLabel).toBe('Read my bio')
    expect(bioSocials).toEqual(['facebook', 'twitter', 'instagram', 'youtube'])
    expect(popularHeading).toBe('Popular Posts')
    expect(popularPosts).toHaveLength(3)
    expect(popularPosts.map((post) => post.seed)).toEqual([
      'typeface-2',
      'typeface-4',
      'typeface-12',
    ])
    expect(categoriesHeading).toBe('Categories')
    expect(categories.map((category) => `${category.name} (${category.count})`)).toEqual([
      'Food (12)',
      'Travel (22)',
      'Lifestyle (37)',
      'Business (42)',
      'Adventure (14)',
    ])
    expect(tagsHeading).toBe('Tags')
    expect(tags).toEqual(['Travel', 'Adventure', 'Food', 'Lifestyle', 'Business', 'Freelancing'])
  })

  it('defines the footer copy and columns', () => {
    expect(footerAboutHeading).toBe('About Us')
    expect(footerAboutText).toContain('minimal journal')
    expect(readMoreLabel).toBe('Read More')
    expect(footerLatestHeading).toBe('Latest Post')
    expect(footerPosts).toHaveLength(3)
    expect(footerPosts.map((post) => post.seed)).toEqual(['typeface-6', 'typeface-3', 'typeface-4'])
    expect(quickLinksHeading).toBe('Quick Links')
    expect(quickLinks).toEqual(['About Us', 'Travel', 'Adventure', 'Courses', 'Categories'])
    expect(socialHeading).toBe('Social')
    expect(footerSocials).toEqual(['twitter', 'facebook', 'instagram', 'vimeo', 'youtube'])
    expect(footerCopyright(2027)).toBe(
      'Copyright © 2027 All Rights Reserved | Made with ♥ by Typeface',
    )
  })
})
