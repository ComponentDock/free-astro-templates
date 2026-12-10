import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ExpandaAccordion from './ExpandaAccordion'

describe('ExpandaAccordion island', () => {
  it('renders the three accordion sections', () => {
    render(<ExpandaAccordion />)
    expect(screen.getByRole('button', { name: /manage/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /location/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /hobbies/i })).toBeInTheDocument()
  })

  it('starts with the Manage section open showing its sub-items', () => {
    render(<ExpandaAccordion />)
    expect(screen.getByText('01 Account')).toBeInTheDocument()
    expect(screen.getByText('02 Settings')).toBeInTheDocument()
    expect(screen.getByText('03 Profile')).toBeInTheDocument()
  })

  it('renders the status pills from the shared Badge', () => {
    render(<ExpandaAccordion />)
    expect(screen.getByText('Active')).toHaveClass('rounded-full', 'bg-indigo-50')
    expect(screen.getByText('Config')).toHaveClass('bg-slate-100')
    expect(screen.getByText('Secure')).toHaveClass('bg-emerald-50')
  })

  it('collapses the Manage section when its header is clicked again', async () => {
    const user = userEvent.setup()
    render(<ExpandaAccordion />)

    expect(screen.getByText('01 Account')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /manage/i }))

    expect(screen.queryByText('01 Account')).not.toBeInTheDocument()
  })

  it('expands the Location section and shows its content', async () => {
    const user = userEvent.setup()
    render(<ExpandaAccordion />)

    await user.click(screen.getByRole('button', { name: /location/i }))

    expect(screen.getByText(/regional headquarters/i)).toBeInTheDocument()
    expect(screen.getByText(/global operations hub/i)).toBeInTheDocument()
  })

  it('collapses the Location section when clicked a second time', async () => {
    const user = userEvent.setup()
    render(<ExpandaAccordion />)

    const locationBtn = screen.getByRole('button', { name: /location/i })
    await user.click(locationBtn)
    expect(screen.getByText(/regional headquarters/i)).toBeInTheDocument()

    await user.click(locationBtn)
    expect(screen.queryByText(/regional headquarters/i)).not.toBeInTheDocument()
  })

  it('expands the Hobbies section and shows its content', async () => {
    const user = userEvent.setup()
    render(<ExpandaAccordion />)

    await user.click(screen.getByRole('button', { name: /hobbies/i }))

    expect(screen.getByText(/photography & hiking/i)).toBeInTheDocument()
    expect(screen.getByText(/exploring wilderness/i)).toBeInTheDocument()
  })

  it('collapses the Hobbies section when clicked a second time', async () => {
    const user = userEvent.setup()
    render(<ExpandaAccordion />)

    const hobbiesBtn = screen.getByRole('button', { name: /hobbies/i })
    await user.click(hobbiesBtn)
    expect(screen.getByText(/photography & hiking/i)).toBeInTheDocument()

    await user.click(hobbiesBtn)
    expect(screen.queryByText(/photography & hiking/i)).not.toBeInTheDocument()
  })

  it('keeps sections mutually exclusive with correct aria-expanded', async () => {
    const user = userEvent.setup()
    render(<ExpandaAccordion />)

    const manageBtn = screen.getByRole('button', { name: /manage/i })
    const locationBtn = screen.getByRole('button', { name: /location/i })

    expect(manageBtn).toHaveAttribute('aria-expanded', 'true')
    expect(locationBtn).toHaveAttribute('aria-expanded', 'false')

    await user.click(locationBtn)

    expect(locationBtn).toHaveAttribute('aria-expanded', 'true')
    expect(manageBtn).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('01 Account')).not.toBeInTheDocument()
  })
})
