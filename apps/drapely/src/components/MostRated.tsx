import { useState } from 'react'
import Glyph from './Glyph'
import { formatPrice, photo, ratedProducts, type Product } from '../data'
import { chevronLeftPaths, chevronRightPaths } from './glyphs'
import StarRow from './StarRow'

/** Rated product tile: photo on a light-gray block, name, bold black price
 *  (with a struck-through list price when discounted) and the star row. */
function RatedCard({ product }: { product: Product }) {
  return (
    <article>
      <a href="#popular" className="block h-[320px] bg-surface p-6 md:h-[400px]">
        <img
          src={photo(product.seed, 600, 600)}
          alt={`${product.name} product photo`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </a>
      <h3 className="mt-4 text-lg leading-snug font-normal text-ink">
        <a href="#popular" className="transition-colors hover:text-brand">
          {product.name}
        </a>
      </h3>
      <p className="mt-1 font-bold text-black">
        {product.wasPrice !== undefined && (
          <del className="mr-2 font-normal text-price-old">{formatPrice(product.wasPrice)}</del>
        )}
        {formatPrice(product.price)}
      </p>
      {product.rating !== undefined && <StarRow value={product.rating} />}
    </article>
  )
}

/**
 * Most Rated — the centered carousel band (island, `client:visible`): a
 * three-card window over the five rated products that advances one card at
 * a time and wraps at both ends, driven by the bordered prev/next chevron
 * controls. The reference wires the rest of the band to no behaviour, but
 * the window state makes the whole section one island (the title and the
 * controls live with the cards they drive).
 */
export function MostRated() {
  const [start, setStart] = useState(0)

  const visible = [0, 1, 2].map((offset) => ratedProducts[(start + offset) % ratedProducts.length]!)

  return (
    <section id="most-rated" aria-label="Most Rated" className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <div className="mb-10 text-center md:mb-14">
          <h2 className="inline-block border-l-4 border-brand pl-[30px] text-2xl leading-tight font-normal uppercase text-black md:text-[30px]">
            Most Rated
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product, offset) => (
            <RatedCard key={`${product.seed}-${offset}`} product={product} />
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous rated products"
            onClick={() =>
              setStart((current) => (current - 1 + ratedProducts.length) % ratedProducts.length)
            }
            className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:bg-black hover:text-white"
          >
            <Glyph paths={chevronLeftPaths} className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next rated products"
            onClick={() => setStart((current) => (current + 1) % ratedProducts.length)}
            className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:bg-black hover:text-white"
          >
            <Glyph paths={chevronRightPaths} className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default MostRated
