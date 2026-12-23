import '@testing-library/jest-dom/vitest'

/* jsdom 30 removed localStorage/sessionStorage (breaking change). The
   tressly Navbar island persists the dark-mode preference via
   window.localStorage; provide a small in-memory Storage polyfill so tests
   can exercise persistence. */
class MemoryStorage implements Storage {
  private readonly store = new Map<string, string>()

  get length(): number {
    return this.store.size
  }

  clear(): void {
    this.store.clear()
  }

  getItem(key: string): string | null {
    return this.store.get(key) ?? null
  }

  key(index: number): string | null {
    return Array.from(this.store.keys())[index] ?? null
  }

  removeItem(key: string): void {
    this.store.delete(key)
  }

  setItem(key: string, value: string): void {
    this.store.set(key, String(value))
  }
}

// The build-output test runs in the node environment — only polyfill in
// jsdom, where `window` exists.
if (typeof window !== 'undefined' && !window.localStorage) {
  Object.defineProperty(window, 'localStorage', {
    value: new MemoryStorage(),
    configurable: true,
  })
}
