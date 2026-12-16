import { Link } from 'react-router'
import { LuChevronRight } from 'react-icons/lu'
import { motion, useReducedMotion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = '',
  current,
  children,
  align = 'left',
  minHeight = 'min-h-[62svh] md:min-h-[68svh]',
}) {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className={`relative isolate overflow-hidden bg-espresso text-cream grain ${minHeight}`}
    >
      <motion.img
        src={image}
        alt={imageAlt}
        initial={reduceMotion ? false : { scale: 1.06, opacity: 0.4 }}
        animate={{ scale: 1, opacity: 0.72 }}
        transition={{ duration: 1.6, ease: EASE }}
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
        decoding="async"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-espresso/95 via-espresso/75 to-espresso/30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/10 to-espresso/50"
        aria-hidden="true"
      />

      <div
        className={`container-flow relative flex ${minHeight} flex-col justify-end pb-14 pt-40 md:pb-20 ${
          align === 'center' ? 'items-center text-center' : ''
        }`}
      >
        {current ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.24em] text-cream/50">
              <li>
                <Link to="/" className="transition-colors hover:text-cream">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <LuChevronRight className="h-3 w-3" />
              </li>
              <li className="text-cream/80" aria-current="page">
                {current}
              </li>
            </ol>
          </nav>
        ) : null}

        {eyebrow ? <span className="eyebrow eyebrow-light">{eyebrow}</span> : null}
        <h1 className="mt-5 max-w-4xl text-[clamp(2.6rem,6vw,4.9rem)] leading-[0.98] tracking-[-0.02em]">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-xl text-[0.98rem] leading-[1.8] text-cream/70">{description}</p>
        ) : null}
        {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  )
}
