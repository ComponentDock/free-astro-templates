import { cn } from '@free-astro-templates/ui'
import { brandIcons, socialLinks } from '../data'

interface SocialLinksProps {
  className?: string
  itemClassName?: string
}

/**
 * SocialLinks (React) — the brand icon row used by the Navbar island
 * (islands cannot render `.astro` components). The static sidebar and
 * footer use the identical `SocialLinks.astro`; both draw the shared
 * `brandIcons` paths from `data.ts`.
 */
export function SocialLinks({ className, itemClassName }: SocialLinksProps) {
  return (
    <ul className={cn('flex items-center', className)}>
      {socialLinks.map((social) => (
        <li key={social.brand}>
          <a
            href={social.href}
            aria-label={social.label}
            className={cn('inline-flex transition-colors hover:text-brand', itemClassName)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
              <path d={brandIcons[social.brand]}></path>
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks
