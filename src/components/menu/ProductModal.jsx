import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { LuX } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa6'
import SmartImage from '../SmartImage'
import useLockBodyScroll from '../../hooks/useLockBodyScroll'
import { formatPrice } from '../../utils/format'
import { getCategoryById } from '../../data/menuData'
import { productWhatsappLink } from '../../data/businessInfo'

const EASE = [0.22, 1, 0.36, 1]

export default function ProductModal({ product, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const titleId = `product-title-${product.id}`

  useLockBodyScroll(true)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [])

  const category = getCategoryById(product.category)

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="absolute inset-0 bg-ink/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative z-10 max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-[1.25rem] bg-cream shadow-2xl sm:rounded-[1.25rem]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-espresso shadow-sm backdrop-blur transition-colors hover:bg-caramel"
        >
          <LuX className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-2">
          <SmartImage
            src={product.image}
            alt={`${product.name} at Flow Specialty Coffee`}
            className="aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[420px]"
            loading="eager"
            sizes="(min-width: 768px) 50vw, 100vw"
          />

          <div className="flex flex-col p-6 pt-8 sm:p-8 md:p-10">
            <span className="text-[0.55rem] uppercase tracking-[0.24em] text-caramel-deep">
              {category?.name}
            </span>
            <h2
              id={titleId}
              className="mt-3 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.1] tracking-[-0.02em]"
            >
              {product.name}
            </h2>
            <p className="mt-2 text-[0.95rem] font-semibold tracking-[0.04em] text-espresso/80">
              {formatPrice(product.price)}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.tags.includes('popular') ? (
                <span className="rounded-full border border-espresso/15 px-2.5 py-1 text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-espresso/60">
                  Popular
                </span>
              ) : null}
              {product.tags.includes('new') ? (
                <span className="rounded-full bg-caramel/20 px-2.5 py-1 text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-caramel-deep">
                  New arrival
                </span>
              ) : null}
            </div>

            <p className="mt-5 text-[0.9rem] leading-[1.8] text-espresso/60">
              {product.description}
            </p>

            <div className="mt-auto pt-8">
              <a
                href={productWhatsappLink(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark w-full"
              >
                <FaWhatsapp className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
              <p className="mt-4 text-[0.62rem] leading-relaxed text-espresso/35">
                Menu prices are in Pakistani Rupees and may change. Please confirm availability and
                pricing with the cafe. Images are representative of our menu.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
