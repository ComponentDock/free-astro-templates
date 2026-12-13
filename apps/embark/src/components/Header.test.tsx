import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from './Header'

describe('Header island (navbar + auth modal)', () => {
  it('shows the brand, section links, Sign in and the dark toggle', () => {
    render(<Header />)

    expect(screen.getByRole('link', { name: 'Embark.' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    for (const label of ['Home', 'Features', 'Pricing', 'Testimonials', 'About', 'Contact']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('toggles dark mode on and off on the document root', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Header />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    const toggle = screen.getByRole('button', { name: 'Switch to dark mode' })
    await user.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('opens the auth modal from the Sign in button', async () => {
    const user = userEvent.setup()
    render(<Header />)

    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    const dialog = screen.getByRole('dialog', { name: 'Sign in or Sign up' })
    expect(
      within(dialog).getByRole('heading', { level: 2, name: 'Welcome Back' }),
    ).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Continue with Google' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Continue with GitHub' })).toBeInTheDocument()
    expect(within(dialog).getByLabelText('Email address')).toBeInTheDocument()
    expect(within(dialog).getByLabelText('Password')).toBeInTheDocument()
  })

  it('closes from the close button and from the backdrop', async () => {
    const user = userEvent.setup()
    render(<Header />)

    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    await user.click(screen.getByRole('button', { name: 'Close sign-in modal' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    const dialog = screen.getByRole('dialog', { name: 'Sign in or Sign up' })
    await user.click(dialog.parentElement as HTMLElement)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('keeps the modal open when the dialog body itself is clicked', async () => {
    const user = userEvent.setup()
    render(<Header />)

    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    const dialog = screen.getByRole('dialog', { name: 'Sign in or Sign up' })
    await user.click(within(dialog).getByRole('heading', { level: 2, name: 'Welcome Back' }))
    expect(screen.getByRole('dialog', { name: 'Sign in or Sign up' })).toBeInTheDocument()
  })

  it('switches between the sign-in and sign-up tabs', async () => {
    const user = userEvent.setup()
    render(<Header />)

    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    const dialog = screen.getByRole('dialog', { name: 'Sign in or Sign up' })

    await user.click(within(dialog).getByRole('button', { name: 'Sign up' }))
    expect(
      within(dialog).getByRole('heading', { level: 2, name: 'Create Account' }),
    ).toBeInTheDocument()
    expect(within(dialog).getByLabelText('Full name')).toBeInTheDocument()
    expect(within(dialog).getByLabelText('Confirm password')).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Sign up' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    await user.click(within(dialog).getByRole('button', { name: 'Sign in' }))
    expect(
      within(dialog).getByRole('heading', { level: 2, name: 'Welcome Back' }),
    ).toBeInTheDocument()
    expect(within(dialog).getByLabelText('Password')).toBeInTheDocument()
  })

  it('submits the sign-in form without navigating', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const href = window.location.href

    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    const dialog = screen.getByRole('dialog', { name: 'Sign in or Sign up' })
    await user.type(within(dialog).getByLabelText('Email address'), 'ada@example.com')
    await user.type(within(dialog).getByLabelText('Password'), 'hunter2')
    await user.click(within(dialog).getByRole('button', { name: 'Sign In' }))

    expect(within(dialog).getByRole('button', { name: 'Sign In' })).toBeInTheDocument()
    expect(window.location.href).toBe(href)
  })

  it('submits the sign-up form without navigating', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const href = window.location.href

    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    const dialog = screen.getByRole('dialog', { name: 'Sign in or Sign up' })
    await user.click(within(dialog).getByRole('button', { name: 'Sign up' }))
    await user.type(within(dialog).getByLabelText('Full name'), 'Ada Lovelace')
    await user.type(within(dialog).getByLabelText('Email address'), 'ada@example.com')
    await user.type(within(dialog).getByLabelText('Password'), 'hunter2')
    await user.type(within(dialog).getByLabelText('Confirm password'), 'hunter2')
    await user.click(within(dialog).getByRole('button', { name: 'Create Account' }))

    expect(within(dialog).getByRole('button', { name: 'Create Account' })).toBeInTheDocument()
    expect(window.location.href).toBe(href)
  })
})
