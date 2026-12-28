import { describe, expect, it } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Navbar } from './Navbar'

describe('Navbar', () => {
  it('shows the site wordmark with the Food Blog tagline', () => {
    render(<Navbar />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByText('Savory')).toBeInTheDocument()
    expect(screen.getByText('Food Blog')).toBeInTheDocument()
  })

  it('shows the nav links, Login/Register link and the hamburger trigger', () => {
    render(<Navbar />)

    for (const link of ['Home', 'About Us', 'Pages', 'Blog', 'Contact']) {
      expect(screen.getByRole('link', { name: link })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'Login / Register' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open trending panel' })).toBeInTheDocument()
  })

  it('opens the Recipes mega menu listing recipe categories and closes on selection', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const recipes = screen.getByRole('button', { name: 'Recipes' })
    expect(recipes).toHaveAttribute('aria-expanded', 'false')

    await user.click(recipes)
    expect(recipes).toHaveAttribute('aria-expanded', 'true')
    for (const category of ['Recipe', 'Bread', 'Breakfast', 'Meat', 'Fastfood', 'Salad', 'Soup']) {
      expect(screen.getByRole('link', { name: category })).toBeInTheDocument()
    }

    await user.click(screen.getByRole('link', { name: 'Bread' }))
    expect(recipes).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Bread' })).not.toBeInTheDocument()
  })

  it('closes the mega menu when the user clicks away', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const recipes = screen.getByRole('button', { name: 'Recipes' })
    await user.click(recipes)
    expect(recipes).toHaveAttribute('aria-expanded', 'true')

    fireEvent.mouseDown(document.body)
    expect(recipes).toHaveAttribute('aria-expanded', 'false')
  })

  it('opens the trending panel with the hamburger and closes it with the close icon', async () => {
    const user = userEvent.setup()
    const { container } = render(<Navbar />)

    const panel = container.querySelector('aside[aria-label="Trending posts panel"]')
    expect(panel).toHaveAttribute('aria-hidden', 'true')

    await user.click(screen.getByRole('button', { name: 'Open trending panel' }))
    expect(panel).not.toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('Trending Posts')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close trending panel' }))
    expect(panel).toHaveAttribute('aria-hidden', 'true')
  })

  it('keeps the panel open state independent of the Recipes menu', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Open trending panel' }))
    const recipes = screen.getByRole('button', { name: 'Recipes' })
    await user.click(recipes)

    expect(screen.getByRole('button', { name: 'Open trending panel' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close trending panel' })).toBeInTheDocument()
    expect(recipes).toHaveAttribute('aria-expanded', 'true')
  })
})
