export const brandName = 'Zine'

export const menuOpenLabel = 'Open menu'
export const menuCloseLabel = 'Close menu'
export const toggleDarkLabel = 'Toggle dark mode'

export const navLinks = ['Home', 'About', 'Contact'] as const

export const imgUrl = (seed: string, w: number, h: number): string =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`

/* ── Hero slider post ────────────────────────────────────────────────── */

export interface HeroSlide {
  seed: string
  alt: string
}

export const heroSlides: HeroSlide[] = [
  { seed: 'zine-hero-1', alt: 'A creative studio workspace' },
  { seed: 'zine-hero-2', alt: 'Design sketches on a desk' },
  { seed: 'zine-hero-3', alt: 'A moodboard pinned on a wall' },
]

export const heroCategory = 'Design'
export const heroTitle =
  'We are design & digital studio based in New York. This is our showcase of crafted awesomeness.'

/* ── Blog posts ──────────────────────────────────────────────────────── */

type PostVariant = 'text' | 'image-left' | 'image-right'

export interface ZinePost {
  title: string
  category: string
  variant: PostVariant
  seed?: string
}

export const posts: ZinePost[] = [
  {
    title:
      'Gathered by gravity bits of moving fluff Flatland venture hearts of the stars Hypatia birth cosmic ocean! Flatland are creatures of the cosmos Orion’s sword two ghostly white figures',
    category: 'Handmade',
    variant: 'text',
  },
  {
    title: 'What was most significant about the office chairs',
    category: 'Interior',
    variant: 'image-left',
    seed: 'zine-p3',
  },
  {
    title: 'The sky is the limit only for those who aren’t afraid to fly',
    category: 'Packaging',
    variant: 'image-right',
    seed: 'zine-p4',
  },
  {
    title:
      'To go places and do things that have never been done before, that’s what living is all about',
    category: 'Handmade',
    variant: 'image-left',
    seed: 'zine-p5',
  },
  {
    title:
      'It suddenly struck me that that tiny pea, pretty and blue, was the Earth. I put up my thumb and shut one eye, and my thumb blotted out the planet Earth. I didn’t feel like a giant. I felt very, very small.',
    category: 'Handmade',
    variant: 'text',
  },
  {
    title: 'I believe every human has a finite number of heartbeats',
    category: 'Lifestyle',
    variant: 'image-right',
    seed: 'zine-p7',
  },
]

/* ── Load more + footer ──────────────────────────────────────────────── */

export const loadMoreLabel = 'Load more articles'

export const footerSocials = ['Twitter', 'Linkedin', 'Dribbble', 'Instagram'] as const

export type SocialName = (typeof footerSocials)[number]

/* Brand icons (icon libraries removed brand marks) — inline SVG paths,
   24×24 viewBox, fill currentColor. */
export const brandPaths: Record<SocialName, readonly string[]> = {
  Twitter: [
    'M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.936 4.936 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0 0 23.953 4.57z',
  ],
  Linkedin: [
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z',
  ],
  Dribbble: [
    'M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.816zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z',
  ],
  Instagram: [
    'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
  ],
}

export const creditLabel = 'Component Dock'
export const creditPrefix = 'All rights reserved | This template is made with'
export const creditBrand = 'Component Dock'
