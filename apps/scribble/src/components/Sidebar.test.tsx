import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Sidebar from './Sidebar'
import {
  footerCopyright,
  menuCloseLabel,
  menuOpenLabel,
  navItems,
  navLabel,
  searchLabel,
  searchPlaceholder,
  siteDescription,
  siteName,
} from '../data'

describe('Sidebar', () => {
  it('renders the search field, site info, nav, copyright, and rail toggle', () => {
    render(<Sidebar />)

    expect(screen.getByLabelText(searchLabel)).toHaveAttribute('placeholder', searchPlaceholder)
    expect(screen.getByRole('heading', { level: 1, name: siteName })).toBeInTheDocument()
    expect(screen.getByText(siteDescription)).toBeInTheDocument()
    for (const item of navItems) {
      expect(screen.getByRole('link', { name: item.label })).toBeInTheDocument()
    }
    expect(screen.getByText(footerCopyright)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: menuOpenLabel })).toBeInTheDocument()
  })

  it('names the navigation landmark', () => {
    render(<Sidebar />)

    expect(screen.getByRole('navigation', { name: navLabel })).toBeInTheDocument()
  })

  it('keeps the rail visible when closed and slides the panel in when open', async () => {
    const user = userEvent.setup()
    const { container } = render(<Sidebar />)
    const shell = container.querySelector('.sidebar')

    // Closed: translated so only the rail (right edge of the shell) shows.
    expect(shell?.className).toContain('-translate-x-[calc(100%_-_4rem)]')
    expect(shell?.className).toContain('md:-translate-x-[320px]')

    await user.click(screen.getByRole('button', { name: menuOpenLabel }))

    expect(shell?.className).toContain('translate-x-0')
    expect(shell?.className).not.toContain('-translate-x-[calc(100%_-_4rem)]')

    await user.click(screen.getByRole('button', { name: menuCloseLabel }))

    expect(shell?.className).toContain('-translate-x-[calc(100%_-_4rem)]')
  })

  it('toggles the sidebar-open class on <html> so the content column shifts', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Sidebar />)

    expect(document.documentElement.classList.contains('sidebar-open')).toBe(false)

    await user.click(screen.getByRole('button', { name: menuOpenLabel }))
    expect(document.documentElement.classList.contains('sidebar-open')).toBe(true)

    await user.click(screen.getByRole('button', { name: menuCloseLabel }))
    expect(document.documentElement.classList.contains('sidebar-open')).toBe(false)

    await user.click(screen.getByRole('button', { name: menuOpenLabel }))
    unmount()
    expect(document.documentElement.classList.contains('sidebar-open')).toBe(false)
  })
})
