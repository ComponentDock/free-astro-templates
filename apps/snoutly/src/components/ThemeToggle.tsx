import { useEffect, useState } from 'react'
import { Button } from '@free-astro-templates/ui'

/**
 * Dark-mode toggle — the only interactive part of the header. The header
 * itself is static `.astro` markup; this island owns the `.dark` class on
 * <html> and the button label.
 */
export default function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <Button variant="ghost" size="sm" onClick={() => setDark((d) => !d)}>
      {dark ? 'Light mode' : 'Dark mode'}
    </Button>
  )
}
