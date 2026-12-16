import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { LuArrowDown, LuMapPin } from 'react-icons/lu'
import Button from '../Button'
import RatingBadge from '../RatingBadge'
import { business } from '../../data/businessInfo'

const EASE = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.25 } },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

export default function Hero() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-espresso text-cream grain"
      aria-labelledby="hero-heading"
    >
      <motion.div
        style={reduceMotion ? undefined : { y: imageY }}
        className="absolute inset-0 -bottom-[14%] top-0"
      >
        <img
          src="/images/hero-pour.webp"
          srcSet="/images/hero-pour-sm.webp 1200w, /images/hero-pour.webp 2200w"
          sizes="(max-width: 640px) 100vw, 100vw"
          alt="Barista pouring steamed milk into an espresso, finishing a cup with latte art"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>

      <div
        className="absolute inset-0 bg-gradient-to-r from-espresso/95 via-espresso/65 to-espresso/20"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-espresso/55"
        aria-hidden="true"
      />

      <motion.div
        style={reduceMotion ? undefined : { opacity: contentOpacity }}
        className="container-flow relative flex flex-1 flex-col justify-end pb-10 pt-36 md:pt-40"
      >
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.p
            variants={item}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-cream/70"
          >
            <span className="h-1 w-1 rounded-full bg-caramel" />
            Specialty Coffee
            <span className="text-cream/30">/</span>
            New Blue Area, Islamabad
          </motion.p>

          <motion.h1
            variants={item}
            id="hero-heading"
            className="mt-7 max-w-4xl text-[clamp(2.85rem,8vw,6.4rem)] leading-[0.94] tracking-[-0.025em]"
          >
            Good Coffee.
            <br />
            <span className="italic text-beige">Beautiful Moments.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-lg text-[0.98rem] leading-[1.8] text-cream/70"
          >
            Discover specialty coffee, handcrafted drinks, delicious bites, and moments worth
            slowing down for at Flow Specialty Coffee.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Button to="/menu" variant="light">
              Explore Our Menu
            </Button>
            <Button to="/contact#visit" variant="outlineLight">
              <LuMapPin className="h-4 w-4" />
              Find Our Cafe
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-cream/15 pt-6 md:mt-16"
        >
          <div className="flex items-center gap-3">
            <RatingBadge rating={business.ratings.google.value} light size="lg" />
            <span className="text-[0.6rem] uppercase leading-tight tracking-[0.18em] text-cream/55">
              Google
              <br />
              <span className="text-cream/35">{business.ratings.google.countLabel}</span>
            </span>
          </div>
          <span className="hidden h-8 w-px bg-cream/15 sm:block" aria-hidden="true" />
          <div className="flex items-center gap-3">
            <RatingBadge rating={business.ratings.foodpanda.value} light size="lg" />
            <span className="text-[0.6rem] uppercase leading-tight tracking-[0.18em] text-cream/55">
              Foodpanda
              <br />
              <span className="text-cream/35">{business.ratings.foodpanda.countLabel}</span>
            </span>
          </div>

          <div className="ml-auto hidden items-center gap-4 pr-14 sm:flex xl:pr-20">
            <span className="text-[0.58rem] uppercase tracking-[0.26em] text-cream/50">Scroll</span>
            <span className="relative h-12 w-px overflow-hidden bg-cream/20" aria-hidden="true">
              <span className="scroll-dot absolute inset-x-0 top-0 h-5 bg-caramel" />
            </span>
            <LuArrowDown className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
