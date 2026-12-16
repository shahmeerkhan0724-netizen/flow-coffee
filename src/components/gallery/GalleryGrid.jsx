import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { LuExpand } from 'react-icons/lu'
import { galleryCategories, galleryImages } from '../../data/galleryData'
import Lightbox from './Lightbox'
import { cn } from '../../utils/format'
import SmartImage from '../SmartImage'

const EASE = [0.22, 1, 0.36, 1]

export default function GalleryGrid() {
  const [active, setActive] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const reduceMotion = useReducedMotion()

  const filtered =
    active === 'all'
      ? galleryImages
      : galleryImages.filter((image) => image.category === active)

  const activeLabel = galleryCategories.find((category) => category.id === active)?.name

  function navigate(direction) {
    setLightboxIndex((current) => {
      if (current === null) return current
      return (current + direction + filtered.length) % filtered.length
    })
  }

  return (
    <section className="bg-cream section-pad" aria-labelledby="gallery-grid-heading">
      <div className="container-flow">
        <div className="flex flex-col gap-6 border-b border-espresso/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">A Closer Look</span>
            <h2
              id="gallery-grid-heading"
              className="mt-4 text-[clamp(2rem,3.6vw,2.8rem)] leading-[1.05] tracking-[-0.02em]"
            >
              A look around.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-espresso/50">
            Moments from the bar, the kitchen and the room. Tap any photograph to view it larger.
          </p>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="group" aria-label="Filter gallery">
          {galleryCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActive(category.id)}
              aria-pressed={active === category.id}
              className={cn('chip', active === category.id && 'chip-active')}
            >
              {category.name}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-8 grid auto-rows-[170px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-3 md:gap-4 lg:auto-rows-[230px] lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((image, index) => (
              <motion.div
                key={image.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE }}
                className={cn(
                  image.span === 'tall' && 'row-span-2',
                  image.span === 'wide' && 'col-span-2',
                )}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open larger view: ${image.alt}`}
                  className="group relative block h-full w-full overflow-hidden bg-beige text-left"
                >
                  <SmartImage
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-[1200ms] ease-flow group-hover:scale-[1.06]"
                    sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
                  />
                  <span
                    className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/0 to-ink/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="absolute inset-x-4 bottom-4 flex translate-y-2 items-end justify-between gap-2 opacity-0 transition-all duration-500 ease-flow group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-[0.55rem] uppercase tracking-[0.22em] text-cream/80">
                      {image.category}
                    </span>
                    <LuExpand className="h-4 w-4 text-cream" />
                  </span>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 text-[0.6rem] uppercase tracking-[0.18em] text-espresso/35">
          Showing {filtered.length} photographs{activeLabel && active !== 'all' ? ` · ${activeLabel}` : ''}
        </p>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null ? (
          <Lightbox
            items={filtered}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={navigate}
          />
        ) : null}
      </AnimatePresence>
    </section>
  )
}
