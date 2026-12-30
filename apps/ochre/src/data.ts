export const brandName = 'Ochre'

export const menuOpenLabel = 'Open menu'
export const menuCloseLabel = 'Close menu'
export const toggleDarkLabel = 'Toggle dark mode'
export const searchLabel = 'Search'

export const navLinks = ['Home', 'Archive', 'Category', 'Contact'] as const

export const imgUrl = (seed: string, w: number, h: number): string =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`

/* ── Brand social marks (inline SVG, 24×24) ───────────────────────────── */

export const brandPaths = {
  facebook:
    'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  instagram:
    'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.204-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
  pinterest:
    'M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.412 0-5.417 2.561-5.417 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.746 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.532 3.53.532 6.627 0 12-5.373 12-12S18.627 0 12 0z',
} as const

export type BrandName = keyof typeof brandPaths

export const socialLinks = [
  { label: 'Facebook', name: 'facebook' },
  { label: 'X', name: 'x' },
  { label: 'Instagram', name: 'instagram' },
  { label: 'Pinterest', name: 'pinterest' },
] as const satisfies ReadonlyArray<{ label: string; name: BrandName }>

/* ── Banner (3 posts) ─────────────────────────────────────────────────── */

export interface BannerPost {
  seed: string
  category: string
  title: string
  date: string
}

export const bannerPosts: BannerPost[] = [
  {
    seed: 'ochre-banner-1',
    category: 'Fashion / Life style',
    title: 'All said replenish years void kind say void',
    date: 'Posted on April 15, 2026',
  },
  {
    seed: 'ochre-banner-2',
    category: 'Fashion / Life style',
    title: 'Your life is a product of the choices you keep',
    date: 'Posted on April 14, 2026',
  },
  {
    seed: 'ochre-banner-3',
    category: 'Fashion / Life style',
    title: 'Winged lesser beasts and fruitful days ahead',
    date: 'Posted on April 13, 2026',
  },
]

/* ── Blog grid (8 posts) ──────────────────────────────────────────────── */

export interface BlogPost {
  seed: string
  category: string
  title: string
  date: string
}

export const posts: BlogPost[] = [
  {
    seed: 'ochre-p1',
    category: 'Culture',
    title: 'All said replenish years void kind say void',
    date: 'Posted on April 12, 2026',
  },
  {
    seed: 'ochre-p2',
    category: 'Creative Design',
    title: 'Your life is a product your choices make',
    date: 'Posted on April 11, 2026',
  },
  {
    seed: 'ochre-p3',
    category: 'Illustration',
    title: 'Subdue lesser beast winged fruitful days',
    date: 'Posted on April 10, 2026',
  },
  {
    seed: 'ochre-p4',
    category: 'Production',
    title: 'Heaven fruitful does not appear creeping',
    date: 'Posted on April 9, 2026',
  },
  {
    seed: 'ochre-p5',
    category: 'Management',
    title: 'Gathering seasons under one steady light',
    date: 'Posted on April 8, 2026',
  },
  {
    seed: 'ochre-p6',
    category: 'Branding',
    title: 'The slow craft of a well-worn identity',
    date: 'Posted on April 7, 2026',
  },
  {
    seed: 'ochre-p7',
    category: 'Lifestyle',
    title: 'Small rituals that keep a day in order',
    date: 'Posted on April 6, 2026',
  },
  {
    seed: 'ochre-p8',
    category: 'Culture',
    title: 'Notes from a studio by the river',
    date: 'Posted on April 5, 2026',
  },
]

/* ── Sidebar ──────────────────────────────────────────────────────────── */

export const categories = [
  'Culture',
  'Creative Design',
  'Illustration',
  'Production',
  'Management',
  'Branding',
] as const

export interface FeedItem {
  seed: string
  title: string
  date: string
}

export const popularFeeds: FeedItem[] = [
  {
    seed: 'ochre-feed-1',
    title: 'Subdue lesser beast winged fruitful',
    date: 'April 3, 2026',
  },
  {
    seed: 'ochre-feed-2',
    title: 'Gathering seasons one steady light',
    date: 'March 28, 2026',
  },
  {
    seed: 'ochre-feed-3',
    title: 'Heaven fruitful creeping days',
    date: 'March 19, 2026',
  },
]

export const sidebarSearchLabel = 'Search posts'
export const emailLabel = 'Email address'
export const subscribeLabel = 'Subscribe'
export const categoriesHeading = 'Categories'
export const feedsHeading = 'Popular Feeds'

/* ── Social strip ─────────────────────────────────────────────────────── */

export const socialTileLabel = (n: number): string => `Instagram tile ${n}`

export const socialTiles = Array.from({ length: 6 }, (_, i) => ({
  seed: `ochre-social-${i + 1}`,
}))

/* ── Footer ───────────────────────────────────────────────────────────── */

export const aboutHeading = 'About Us'
export const aboutText =
  "Heaven fruitful doesn't over the lesser days appear creeping. The seasons turn and the work stays honest, one small post at a time."
export const contactHeading = 'Contact Info'
export const contactAddress = 'Address : Your address goes here'
export const contactPhone = 'Phone : +8880 44338899'
export const contactEmail = 'Email : hello@componentdock.com'
export const linksHeading = 'Important Link'
export const importantLinks = [
  'WHMCS-bridge',
  'Search Domain',
  'My Account',
  'Shopping Cart',
  'Our Main Shop',
] as const
export const newsletterHeading = 'Newsletter'
export const newsletterText =
  "Heaven fruitful doesn't over lesser in days. Appear creeping seasons under one light."
export const newsletterLabel = 'Newsletter email'
export const creditPrefix = 'All rights reserved | This template is made with'
export const creditBrand = 'Component Dock'
