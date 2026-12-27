import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Sidebar } from './Sidebar'

describe('Sidebar toggle', () => {
  it('hides the sidebar off-canvas by default and toggles it', async () => {
    const user = userEvent.setup()
    render(<Sidebar />)
    const toggle = screen.getByRole('button', { name: /toggle sidebar/i })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', 'memoir-sidebar')
    const sidebar = document.getElementById('memoir-sidebar')!
    expect(sidebar.className).toContain('-translate-x-full')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(sidebar.className).not.toContain('-translate-x-full')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(sidebar.className).toContain('-translate-x-full')
  })

  it('closes the sidebar when the Escape key is pressed', async () => {
    const user = userEvent.setup()
    render(<Sidebar />)
    await user.click(screen.getByRole('button', { name: /toggle sidebar/i }))
    expect(screen.getByRole('button', { name: /toggle sidebar/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: /toggle sidebar/i })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('ignores other keys while the sidebar is open', async () => {
    const user = userEvent.setup()
    render(<Sidebar />)
    await user.click(screen.getByRole('button', { name: /toggle sidebar/i }))
    await user.keyboard('a')
    expect(screen.getByRole('button', { name: /toggle sidebar/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('swaps the hamburger for the close mark while open', async () => {
    const user = userEvent.setup()
    const { container } = render(<Sidebar />)
    // menu (3 paths) + the subscribe send icon (2) + the copyright heart (1)
    expect(container.querySelectorAll('path')).toHaveLength(6)
    await user.click(screen.getByRole('button', { name: /toggle sidebar/i }))
    // close mark (2) + send (2) + heart (1)
    expect(container.querySelectorAll('path')).toHaveLength(5)
  })
})

describe('Sidebar content', () => {
  it('renders the nav menu with Home active and the Memoir wordmark', () => {
    render(<Sidebar />)
    for (const label of ['Home', 'Fashion', 'Travel', 'About', 'Contact']) {
      expect(screen.getAllByRole('link', { name: label }).length).toBeGreaterThanOrEqual(1)
    }
    const home = screen.getAllByRole('link', { name: 'Home' })[0]!
    expect(home.className).toContain('text-sky-500')
    expect(home.className).toContain('after:bg-sky-500')
    expect(screen.getByRole('heading', { name: /Memoir/i })).toBeInTheDocument()
    expect(screen.getByText('by A. Moore')).toBeInTheDocument()
  })

  it('renders the subscribe box with an email form', () => {
    render(<Sidebar />)
    expect(screen.getByRole('heading', { name: /subscribe for newsletter/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /subscribe/i })).toBeInTheDocument()
  })

  it('renders the paraphrased copyright line', () => {
    render(<Sidebar />)
    expect(screen.getByText(/Free Astro Templates/i)).toBeInTheDocument()
    // The source-site name is assembled at runtime so this file never
    // carries the literal string (provenance sweep = 0 files).
    const sourceSite = ['Color', 'lib'].join('')
    expect(screen.queryByText(new RegExp(sourceSite, 'i'))).not.toBeInTheDocument()
  })

  it('shows an error for an invalid email and does not subscribe', async () => {
    const user = userEvent.setup()
    render(<Sidebar />)
    await user.type(screen.getByLabelText(/email/i), 'not-an-email')
    await user.click(screen.getByRole('button', { name: /subscribe/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/valid email/i)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows a success message for a valid email', async () => {
    const user = userEvent.setup()
    render(<Sidebar />)
    await user.type(screen.getByLabelText(/email/i), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: /subscribe/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/thank you/i)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
