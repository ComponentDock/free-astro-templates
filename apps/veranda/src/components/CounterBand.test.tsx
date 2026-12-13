import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mockMatchMedia, resetMatchMedia } from '../test/media'
import CounterBand from './CounterBand'

class Observer {
  static instances: Observer[] = []
  static intersects = true
  callback: IntersectionObserverCallback
  observed: Element[] = []
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    Observer.instances.push(this)
  }
  observe(element: Element) {
    this.observed.push(element)
  }
  disconnect() {
    this.observed = []
  }
  unobserve() {}
  takeRecords() {
    return []
  }
  root = null
  rootMargin = ''
  thresholds = []

  fire(isIntersecting: boolean) {
    this.callback(
      [{ isIntersecting } as unknown as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    )
  }
}

let frames: FrameRequestCallback[] = []

function stubFrameLoop() {
  frames = []
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    frames.push(callback)
    return frames.length
  })
  vi.stubGlobal('cancelAnimationFrame', vi.fn())
}

/** Run every queued frame with the given timestamps, refilling as the loop reschedules. */
function driveFrames(times: number[]) {
  act(() => {
    for (const time of times) {
      const pending = frames.splice(0)
      for (const callback of pending) {
        callback(time)
      }
    }
  })
}

afterEach(() => {
  Observer.instances = []
  frames = []
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  resetMatchMedia()
})

describe('CounterBand', () => {
  it('ships the settled literals when no observer exists', () => {
    mockMatchMedia(false)
    render(<CounterBand />)

    expect(screen.getByText('14,200')).toBeInTheDocument()
    expect(screen.getByText('92%')).toBeInTheDocument()
    expect(screen.getByText('< 3h')).toBeInTheDocument()
    expect(screen.getByText('240')).toBeInTheDocument()
    for (const label of [
      'Active members',
      'Questions answered',
      'Median first reply',
      'Events last year',
    ]) {
      expect(screen.getByText(label)).toBeInTheDocument()
    }
    expect(screen.getByRole('region', { name: 'Key numbers' })).toBeInTheDocument()
  })

  it('keeps the literals while the band is below the fold', () => {
    mockMatchMedia(false)
    stubFrameLoop()
    vi.stubGlobal('IntersectionObserver', Observer)

    render(<CounterBand />)
    expect(Observer.instances).toHaveLength(4)

    act(() => {
      Observer.instances.forEach((observer) => observer.fire(false))
    })
    expect(frames).toHaveLength(0)
    expect(screen.getByText('14,200')).toBeInTheDocument()
    expect(screen.getByText('< 3h')).toBeInTheDocument()
  })

  it('counts up from zero once half-visible and lands on the literal strings', () => {
    mockMatchMedia(false)
    stubFrameLoop()
    vi.stubGlobal('IntersectionObserver', Observer)

    render(<CounterBand />)
    act(() => {
      Observer.instances.forEach((observer) => observer.fire(true))
    })
    expect(frames).toHaveLength(4)

    driveFrames([100])
    expect(screen.getAllByText('0')).toHaveLength(2)
    expect(screen.getByText('0%')).toBeInTheDocument()
    expect(screen.getByText('< 0h')).toBeInTheDocument()

    // mid-run: the eased value is formatted with the prefix/suffix and grouping
    driveFrames([1100])
    expect(screen.getByText('12,425')).toBeInTheDocument()
    expect(screen.getByText('81%')).toBeInTheDocument()
    expect(screen.getByText('210')).toBeInTheDocument()

    // final frame: the literal wins, which is how `< 3h` survives
    driveFrames([2100])
    expect(screen.getByText('14,200')).toBeInTheDocument()
    expect(screen.getByText('92%')).toBeInTheDocument()
    expect(screen.getByText('< 3h')).toBeInTheDocument()
    expect(screen.getByText('240')).toBeInTheDocument()
    expect(frames).toHaveLength(0)
  })

  it('never starts the loop under reduced motion', () => {
    mockMatchMedia(true)
    stubFrameLoop()
    vi.stubGlobal('IntersectionObserver', Observer)

    render(<CounterBand />)
    expect(Observer.instances).toHaveLength(0)
    expect(frames).toHaveLength(0)
    expect(screen.getByText('14,200')).toBeInTheDocument()
    expect(screen.getByText('< 3h')).toBeInTheDocument()
  })
})
