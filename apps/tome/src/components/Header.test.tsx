import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Header } from './Header'
import { brandName, menuCloseLabel, menuOpenLabel, navLinks } from '../data'

describe('Header', () => {
  it('renders the fixed bar with the wordmark link and the hamburger trigger', () => {
    const { container } = render(<Header />)

    expect(container.querySelector('header')).toHaveClass('fixed', 'inset-x-0', 'top-0', 'z-50')
    expect(screen.getByRole('link', { name: brandName })).toHaveAttribute('href', '#top')
    const trigger = screen.getByRole('button', { name: menuOpenLabel })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('opens the slide-out panel from the hamburger and reflects the state', async () => {
    const user = userEvent.setup()
    render(<Header />)

    // The panel ships SSR'd in its closed state (documented deviation:
    // the reference unmounts it; we keep the credit line in the export).
    expect(screen.queryByRole('navigation', { name: 'Main menu' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: menuOpenLabel }))
    const menu = screen.getByRole('navigation', { name: 'Main menu' })
    for (const link of navLinks) {
      expect(menu).toContainElement(screen.getByRole('link', { name: link }))
    }
    // Both the hamburger and the panel's close control are labelled
    // "Close menu" while open — disambiguate via aria-expanded.
    const [trigger, closeControl] = screen.getAllByRole('button', { name: menuCloseLabel })
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(closeControl).not.toHaveAttribute('aria-expanded')

    await user.click(trigger!)
    expect(screen.queryByRole('navigation', { name: 'Main menu' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: menuOpenLabel })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('closes the panel when a panel link is clicked', async () => {
    const user = userEvent.setup()
    render(<Header />)

    await user.click(screen.getByRole('button', { name: menuOpenLabel }))
    const menu = screen.getByRole('navigation', { name: 'Main menu' })
    await user.click(menu.querySelector('a[href="#top"]')!)
    expect(screen.queryByRole('navigation', { name: 'Main menu' })).not.toBeInTheDocument()
  })
})
