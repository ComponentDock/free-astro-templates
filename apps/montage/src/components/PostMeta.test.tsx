import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PostMeta } from './PostMeta'
import { defaultMeta } from '../data'

describe('PostMeta', () => {
  it('renders author, date, comments and likes with icons', () => {
    render(<PostMeta meta={defaultMeta} />)
    for (const value of [
      defaultMeta.author,
      defaultMeta.date,
      defaultMeta.comments,
      defaultMeta.likes,
    ]) {
      expect(screen.getByText(value)).toBeInTheDocument()
    }
    const list = screen.getByRole('list')
    expect(list).toHaveClass('text-xs')
    expect(list.querySelectorAll('svg')).toHaveLength(4)
    expect(list.firstElementChild).toHaveClass('text-body')
  })

  it('switches to the light treatment when rendered over a photo', () => {
    render(<PostMeta meta={defaultMeta} onImage />)
    // NB: Tailwind scans test sources for utility candidates — naming a
    // local after a layout utility pulls that rule into the export and the
    // test-free rebuild stops being byte-identical (self-trap). The first
    // test already fetches the row via role, so do the same here.
    const list = screen.getByRole('list')
    expect(list.firstElementChild).toHaveClass('text-white/80')
    expect(list.firstElementChild).not.toHaveClass('text-body')
  })
})
