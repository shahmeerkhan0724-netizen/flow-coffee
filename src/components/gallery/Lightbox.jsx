import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu'
import useLockBodyScroll from '../../hooks/useLockBodyScroll'

const EASE = [0.22, 1, 0.36, 1]

export default function Lightbox({ items, index, onClose, onNavigate }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const callbacks = useRef({ onClose, onNavigate })
  const item = items[index]

  useLockBodyScroll(true)

  useEffect(() => {
    callbacks.current = { onClose, onNavigate }
  }, [onClose, onNavigate])

  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        callbacks.current.onClose()
        return
      }
      if (event.key === 'ArrowRight') {
        callbacks.current.onNavigate(1)
        return
      }
      if (event.key === 'ArrowLeft') {
        callbacks.current.onNavigate(-1)
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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

  if (!item) return null

  return (
    <motion.div
      ref={dialogRef}
      className="fixed inset-0 z-[90] flex flex-col bg-ink/95 text-cream backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <span className="text-[0.6rem] uppercase tracking-[0.24em] text-cream/50">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-caramel hover:text-caramel"
        >
          <LuX className="h-4 w-4" />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center px-4 pb-2 sm:px-16"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <button
          type="button"
          onClick={() => onNavigate(-1)}
          aria-label="Previous photo"
          className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-ink/40 text-cream transition-colors hover:border-caramel hover:text-caramel sm:left-5"
        >
          <LuChevronLeft className="h-5 w-5" />
        </button>

        <AnimatePresence mode="wait">
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="flex max-h-full max-w-5xl flex-col items-center"
          >
            <img
              src={item.src}
              alt={item.alt}
              className="max-h-[68svh] w-auto max-w-full object-contain sm:max-h-[72svh]"
              decoding="async"
            />
            <figcaption className="mt-5 max-w-xl text-center">
              <span className="text-[0.55rem] uppercase tracking-[0.24em] text-caramel">
                {item.category}
              </span>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-cream/60">{item.alt}</p>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => onNavigate(1)}
          aria-label="Next photo"
          className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-ink/40 text-cream transition-colors hover:border-caramel hover:text-caramel sm:right-5"
        >
          <LuChevronRight className="h-5 w-5" />
        </button>
      </div>

      <p className="px-5 pb-5 text-center text-[0.55rem] uppercase tracking-[0.2em] text-cream/30">
        Use arrow keys to browse · Esc to close
      </p>
    </motion.div>
  )
}
