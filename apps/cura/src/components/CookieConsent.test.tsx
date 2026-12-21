import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { CookieConsent } from './CookieConsent'

const COOKIE_KEY = 'cura-cookie-consent'

beforeEach(() => {
  window.localStorage.clear()
})

describe('CookieConsent', () => {
  it('shows the banner when no consent choice is stored', () => {
    render(<CookieConsent />)
    expect(screen.getByRole('dialog', { name: 'Cookie consent' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Decline' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Accept All' })).toBeInTheDocument()
  })

  it('dismisses and persists the choice when Accept All is pressed', async () => {
    const user = userEvent.setup()
    render(<CookieConsent />)

    await user.click(screen.getByRole('button', { name: 'Accept All' }))
    expect(screen.queryByRole('dialog', { name: 'Cookie consent' })).toBeNull()
    expect(window.localStorage.getItem(COOKIE_KEY)).toBe('accepted')
  })

  it('dismisses and persists the choice when Decline is pressed', async () => {
    const user = userEvent.setup()
    render(<CookieConsent />)

    await user.click(screen.getByRole('button', { name: 'Decline' }))
    expect(screen.queryByRole('dialog', { name: 'Cookie consent' })).toBeNull()
    expect(window.localStorage.getItem(COOKIE_KEY)).toBe('declined')
  })

  it('keeps the banner hidden on the next load after an accepted choice', () => {
    window.localStorage.setItem(COOKIE_KEY, 'accepted')
    render(<CookieConsent />)

    expect(screen.queryByRole('dialog', { name: 'Cookie consent' })).toBeNull()
  })

  it('shows the banner again after a declined choice (session-only decline)', () => {
    window.localStorage.setItem(COOKIE_KEY, 'declined')
    render(<CookieConsent />)

    expect(screen.getByRole('dialog', { name: 'Cookie consent' })).toBeInTheDocument()
  })
})
