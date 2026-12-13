import { useEffect, useState } from 'react'

/**
 * Emphasises the nav item for the band in view. With no IntersectionObserver
 * (jsdom included) nothing is emphasised, which matches the reference's
 * behaviour above the first band. The spy ids are the four bands whose nav
 * labels actually name them (channels, discussions, members, events); the
 * other five labels never take the active style.
 */
export function useScrollSpy(ids: readonly string[]): string {
  const [active, setActive] = useState('')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    }
    return () => observer.disconnect()
  }, [ids])

  return active
}
