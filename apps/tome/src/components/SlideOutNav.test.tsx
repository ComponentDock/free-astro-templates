import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SlideOutNav } from './SlideOutNav'
import { copyrightBrand, copyrightLine, menuCloseLabel, navLinks } from '../data'

describe('SlideOutNav', () => {
  it('ships in the DOM while closed but hidden from the accessibility tree', () => {
    const { container } = render(<SlideOutNav open={false} onClose={vi.fn()} />)

    // Documented deviation: the reference unmounts the panel; we keep it
    // SSR'd closed so the credit line survives into the static export.
    const nav = container.querySelector('nav')
    expect(nav).not.toBeNull()
    expect(nav).toHaveClass('-translate-x-full')
    expect(nav).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('navigation', { name: 'Main menu' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Component Dock' })).not.toBeInTheDocument()
  })

  it('renders the link list, the close control and the credit line while open', () => {
    render(<SlideOutNav open={true} onClose={vi.fn()} />)

    const nav = screen.getByRole('navigation', { name: 'Main menu' })
    expect(nav).toHaveClass('translate-x-0')
    expect(nav).not.toHaveAttribute('aria-hidden') // accessible while open
    for (const link of navLinks) {
      expect(nav).toContainElement(screen.getByRole('link', { name: link }))
    }
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('button', { name: menuCloseLabel })).toBeInTheDocument()

    expect(
      screen.getByText(/All rights reserved \| This template is made with/),
    ).toBeInTheDocument()
    const credit = screen.getByRole('link', { name: copyrightBrand })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
    expect(copyrightLine).toContain('All rights reserved')
  })

  it('closes via the close control', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<SlideOutNav open={true} onClose={onClose} />)

    await user.click(screen.getByRole('button', { name: menuCloseLabel }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('closes when a panel link is activated', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<SlideOutNav open={true} onClose={onClose} />)

    await user.click(screen.getByRole('link', { name: 'Fashion' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('closes on Escape and ignores other keys', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<SlideOutNav open={true} onClose={onClose} />)

    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledTimes(1)

    await user.keyboard('a')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('does not listen for Escape while closed', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<SlideOutNav open={false} onClose={onClose} />)

    await user.keyboard('{Escape}')
    expect(onClose).not.toHaveBeenCalled()
  })
})
