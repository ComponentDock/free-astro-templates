import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Glyph from './Glyph'
import { menuPaths, wavePaths, xPaths } from './glyphs'

describe('Glyph', () => {
  it('renders the hamburger geometry as an aria-hidden stroke svg', () => {
    const { container } = render(<Glyph paths={menuPaths} />)

    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('path')).toHaveLength(3)
    expect(container.querySelectorAll('path')[0]).toHaveAttribute('d', 'M4 5h16')
  })

  it('renders the close-mark geometry', () => {
    const { container } = render(<Glyph paths={xPaths} />)

    expect(container.querySelectorAll('path')).toHaveLength(2)
    expect(container.querySelectorAll('path')[1]).toHaveAttribute('d', 'm6 6 12 12')
  })

  it('honours an explicit className and falls back to the default size', () => {
    const explicit = render(<Glyph paths={wavePaths} className="h-6 w-6" />)
    expect(explicit.container.querySelector('svg')).toHaveClass('h-6 w-6')
    expect(explicit.container.querySelectorAll('path')).toHaveLength(3)
    explicit.unmount()

    const fallback = render(<Glyph paths={wavePaths} />)
    expect(fallback.container.querySelector('svg')).toHaveClass('h-5 w-5')
  })
})
