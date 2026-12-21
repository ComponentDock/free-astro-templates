/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules and are strings exactly as lucide writes
 * them.
 *
 * This app needs: Radio (navbar + footer + preloader), Play (featured
 * episode + the six episode cards), Mic (host badge), BarChart3 / Blocks /
 * Cloud / Users / Handshake (sponsor cards + the sponsorship CTA), Sun /
 * Moon / Menu / X (navbar), Star (testimonial rating), ChevronDown (FAQ
 * toggle), Mail / Send (contact form) and ArrowUp (back to top). The four
 * platform marks (Spotify, Apple, Google, YouTube) are the reference's own
 * inline SVGs and live in BrandIcon.astro.
 */
export const radioPaths = [
  'M16.247 7.761a6 6 0 0 1 0 8.478',
  'M19.075 4.933a10 10 0 0 1 0 14.134',
  'M4.925 19.067a10 10 0 0 1 0-14.134',
  'M7.753 16.239a6 6 0 0 1 0-8.478',
] as const
export const radioCircles = [{ cx: '12', cy: '12', r: '2' }] as const

export const playPaths = [
  'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
] as const

export const micPaths = ['M12 19v3', 'M19 10v2a7 7 0 0 1-14 0v-2'] as const
export const micRects = [{ x: '9', y: '2', width: '6', height: '13', rx: '3' }] as const

export const barChart3Paths = [
  'M3 3v16a2 2 0 0 0 2 2h16',
  'M18 17V9',
  'M13 17V5',
  'M8 17v-3',
] as const

export const blocksPaths = [
  'M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2',
] as const
export const blocksRects = [{ x: '14', y: '2', width: '8', height: '8', rx: '1' }] as const

export const cloudPaths = ['M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z'] as const

export const handshakePaths = [
  'm11 17 2 2a1 1 0 1 0 3-3',
  'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
  'm21 3 1 11h-2',
  'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3',
  'M3 4h8',
] as const

export const usersPaths = [
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M16 3.128a4 4 0 0 1 0 7.744',
  'M22 21v-2a4 4 0 0 0-3-3.87',
] as const
export const usersCircles = [{ cx: '9', cy: '7', r: '4' }] as const

export const sunPaths = [
  'M12 2v2',
  'M12 20v2',
  'm4.93 4.93 1.41 1.41',
  'm17.66 17.66 1.41 1.41',
  'M2 12h2',
  'M20 12h2',
  'm6.34 17.66-1.41 1.41',
  'm19.07 4.93-1.41 1.41',
] as const
export const sunCircles = [{ cx: '12', cy: '12', r: '4' }] as const

export const moonPaths = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
] as const

export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const
export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

export const starPaths = [
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
] as const

export const chevronDownPaths = ['m6 9 6 6 6-6'] as const

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const
export const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }] as const

export const sendPaths = [
  'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  'm21.854 2.147-10.94 10.939',
] as const

export const arrowUpPaths = ['m5 12 7-7 7 7', 'M12 19V5'] as const
