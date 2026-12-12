import { useEffect, useState } from 'react'
import { Button } from '@free-astro-templates/ui'

/**
 * Dark-mode toggle — the interactive part of the header. The header itself
 * is static `.astro` markup; this island owns the `.dark` class on <html>
 * and the button label. The ghost label is recoloured white because the
 * header floats over the gradient hero.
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
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setDark((d) => !d)}
      className="rounded-full text-white/85 hover:bg-white/10 hover:text-white"
    >
      {dark ? 'Light mode' : 'Dark mode'}
    </Button>
  )
}
