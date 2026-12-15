import { useState } from 'react'

const apartments = [
  { name: 'Riverside Duplex', seed: 'manorly-gallery-1' },
  { name: 'Old Town Loft', seed: 'manorly-gallery-2' },
  { name: 'Garden Terrace Flat', seed: 'manorly-gallery-3' },
  { name: 'Skyline Penthouse', seed: 'manorly-gallery-4' },
]

// lucide geometries (bed-double / bath / maximize) rendered inline.
const stats = [
  {
    label: 'beds',
    value: '04',
    paths: [
      'M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8',
      'M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4',
      'M12 4v6',
      'M2 18h20',
    ],
  },
  {
    label: 'baths',
    value: '03',
    paths: [
      'M10 4 8 6',
      'M17 19v2',
      'M2 12h20',
      'M7 19v2',
      'M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5',
    ],
  },
  {
    label: 'sqft',
    value: '2400',
    paths: [
      'M8 3H5a2 2 0 0 0-2 2v3',
      'M21 8V5a2 2 0 0 0-2-2h-3',
      'M3 16v3a2 2 0 0 0 2 2h3',
      'M16 21h3a2 2 0 0 0 2-2v-3',
    ],
  },
]

// lucide Heart
const heartPath =
  'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5'

function ApartmentCard({ name, seed }: { name: string; seed: string }) {
  const [liked, setLiked] = useState(false)

  return (
    <li className="group">
      <div className="relative overflow-hidden">
        <img
          src={`https://picsum.photos/seed/${seed}/720/540`}
          alt={`${name} apartment exterior`}
          className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <button
          type="button"
          aria-pressed={liked}
          aria-label={liked ? `Unlike ${name}` : `Like ${name}`}
          onClick={() => setLiked((current) => !current)}
          className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-4 w-4 ${liked ? 'fill-brand text-brand' : 'text-ink'}`}
            aria-hidden="true"
          >
            <path d={heartPath}></path>
          </svg>
          {liked ? 'Liked' : 'Like'}
        </button>
      </div>
      <div className="bg-panel px-6 py-5">
        <h3 className="text-lg font-semibold text-ink">{name}</h3>
        <p className="mt-1 text-sm text-muted">Home Apartment · Detached House For Sale</p>
        <ul className="mt-4 flex items-center gap-6 text-sm text-muted">
          {stats.map((stat) => (
            <li key={stat.label} className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-brand"
                aria-hidden="true"
              >
                {stat.paths.map((d) => (
                  <path key={d} d={d}></path>
                ))}
              </svg>
              <span>
                {stat.value} {stat.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

/**
 * Gallery — a React island: the four-card luxury-apartment band whose
 * per-card heart toggles Like/Liked (behaviour static markup cannot
 * provide). The default (all unliked) view server-renders into dist/.
 */
export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand">
          <span>Luxuries</span>
          <span className="h-px w-12 bg-ink/30" aria-hidden="true"></span>
          <span>Apartment</span>
        </p>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {apartments.map((apartment) => (
            <ApartmentCard key={apartment.name} {...apartment} />
          ))}
        </ul>
      </div>
    </section>
  )
}
