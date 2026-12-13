import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useScrollSpy } from './useScrollSpy'

class Observer {
  static last: Observer | null = null
  callback: IntersectionObserverCallback
  observed: Element[] = []
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    Observer.last = this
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
}

const IDS = ['channels', 'discussions']

function entry(id: string, isIntersecting: boolean) {
  return { isIntersecting, target: { id } } as unknown as IntersectionObserverEntry
}

afterEach(() => {
  Observer.last = null
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('useScrollSpy', () => {
  it('returns an empty id when no observer exists', () => {
    const { result } = renderHook(() => useScrollSpy(IDS))
    expect(result.current).toBe('')
  })

  it('emphasises the intersecting band', () => {
    document.body.innerHTML = '<div id="channels"></div><div id="discussions"></div>'
    vi.stubGlobal('IntersectionObserver', Observer)
    const { result } = renderHook(() => useScrollSpy(IDS))

    expect(Observer.last?.observed).toHaveLength(2)

    act(() => {
      Observer.last?.callback(
        [entry('channels', false), entry('discussions', true)],
        Observer.last as unknown as IntersectionObserver,
      )
    })

    expect(result.current).toBe('discussions')
  })

  it('keeps the previous id when nothing intersects', () => {
    document.body.innerHTML = '<div id="channels"></div>'
    vi.stubGlobal('IntersectionObserver', Observer)
    const { result } = renderHook(() => useScrollSpy(['channels']))

    act(() => {
      Observer.last?.callback(
        [entry('channels', true)],
        Observer.last as unknown as IntersectionObserver,
      )
    })
    expect(result.current).toBe('channels')

    act(() => {
      Observer.last?.callback(
        [entry('channels', false)],
        Observer.last as unknown as IntersectionObserver,
      )
    })
    expect(result.current).toBe('channels')
  })

  it('observes only the ids that exist on the page', () => {
    document.body.innerHTML = '<div id="channels"></div>'
    vi.stubGlobal('IntersectionObserver', Observer)
    renderHook(() => useScrollSpy(['channels', 'missing']))

    expect(Observer.last?.observed).toHaveLength(1)
  })
})
