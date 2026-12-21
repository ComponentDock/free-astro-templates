/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them.
 *
 * This app needs: Bot (navbar + hero chat + footer logo mark), Menu / Moon /
 * Sun / X (navbar island), ArrowRight (hero + CTA buttons), Send (hero chat
 * input), TrendingUp / Target / ShieldCheck / Receipt / Bell (features),
 * Link2 / Target / Sparkles / LineChart (how-it-works steps), LayoutDashboard
 * / ArrowUpRight / Wallet (dashboard), Star (testimonials), Check (pricing),
 * ChevronDown (FAQ island).
 *
 * Lucide's `line` nodes are folded into an `M … L …` path (Link2's line) and
 * nodes that only carry a circle or a rect ship through the `circles` /
 * `rects` branches (Target, LayoutDashboard).
 */

export const botPaths = ['M12 8V4H8', 'M2 14h2', 'M20 14h2', 'M15 13v2', 'M9 13v2'] as const
export const botRects = [{ width: '16', height: '12', x: '4', y: '8', rx: '2' }] as const

export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

export const moonPaths = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
] as const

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

export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

export const arrowRightPaths = ['M5 12h14', 'm12 5 7 7-7 7'] as const

export const sendPaths = [
  'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  'm21.854 2.147-10.94 10.939',
] as const

export const trendingUpPaths = ['M16 7h6v6', 'm22 7-8.5 8.5-5-5L2 17'] as const

export const targetCircles = [
  { cx: '12', cy: '12', r: '10' },
  { cx: '12', cy: '12', r: '6' },
  { cx: '12', cy: '12', r: '2' },
] as const

export const shieldCheckPaths = [
  'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
  'm9 12 2 2 4-4',
] as const

export const receiptPaths = [
  'M12 17V7',
  'M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8',
  'M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z',
] as const

export const bellPaths = [
  'M10.268 21a2 2 0 0 0 3.464 0',
  'M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326',
] as const

export const link2Paths = [
  'M9 17H7A5 5 0 0 1 7 7h2',
  'M15 7h2a5 5 0 1 1 0 10h-2',
  'M8 12h8',
] as const

export const sparklesPaths = [
  'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  'M20 2v4',
  'M22 4h-4',
] as const
export const sparklesCircles = [{ cx: '4', cy: '20', r: '2' }] as const

export const lineChartPaths = ['M3 3v16a2 2 0 0 0 2 2h16', 'm19 9-5 5-4-4-3 3'] as const

export const arrowUpRightPaths = ['M7 7h10v10', 'M7 17 17 7'] as const

export const layoutDashboardRects = [
  { width: '7', height: '9', x: '3', y: '3', rx: '1' },
  { width: '7', height: '5', x: '14', y: '3', rx: '1' },
  { width: '7', height: '9', x: '14', y: '12', rx: '1' },
  { width: '7', height: '5', x: '3', y: '16', rx: '1' },
] as const

export const walletPaths = [
  'M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1',
  'M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4',
] as const

export const starPaths = [
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
] as const

export const checkPaths = ['M20 6 9 17l-5-5'] as const

export const chevronDownPaths = ['m6 9 6 6 6-6'] as const
