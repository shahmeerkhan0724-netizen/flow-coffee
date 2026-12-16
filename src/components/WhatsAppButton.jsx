import { motion, useReducedMotion } from 'motion/react'
import { FaWhatsapp } from 'react-icons/fa6'
import { whatsappMessages, whatsappLink } from '../data/businessInfo'

export default function WhatsAppButton() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-5 z-40 md:bottom-7 md:right-7"
    >
      <a
        href={whatsappLink(whatsappMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Flow Specialty Coffee on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-espresso text-cream shadow-[0_14px_40px_rgba(25,17,16,0.35)] transition-all duration-500 ease-flow hover:-translate-y-1 hover:bg-caramel hover:text-espresso"
      >
        <span
          className="absolute inset-0 -z-10 rounded-full border border-caramel/40 transition-transform duration-700 group-hover:scale-125 group-hover:opacity-0"
          aria-hidden="true"
        />
        <FaWhatsapp className="h-6 w-6" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-espresso px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">
          Chat on WhatsApp
        </span>
      </a>
    </motion.div>
  )
}
