import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { LuArrowUpRight, LuMapPin, LuPhone, LuX } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa6'
import BrandMark from './BrandMark'
import Button from './Button'
import useLockBodyScroll from '../hooks/useLockBodyScroll'
import { business, dailyHoursLabel, whatsappMessages, whatsappLink } from '../data/businessInfo'
import { cn } from '../utils/format'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Our Menu' },
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

const EASE = [0.22, 1, 0.36, 1]

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState({ open: false, path: pathname })
  const reduceMotion = useReducedMotion()
  const isHome = pathname === '/'
  const solid = !isHome || scrolled
  const open = menu.open && menu.path === pathname

  const openMenu = () => setMenu({ open: true, path: pathname })
  const closeMenu = () => setMenu((previous) => ({ ...previous, open: false }))

  useLockBodyScroll(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-espresso"
      >
        Skip to content
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-flow',
          solid
            ? 'border-b border-espresso/10 bg-cream/95 py-3 text-espresso backdrop-blur-xl'
            : 'border-b border-transparent py-5 text-cream md:py-6',
        )}
      >
        <div className="container-flow flex items-center justify-between gap-6">
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="Flow Specialty Coffee â€” home"
          >
            <BrandMark className="h-9 w-9 transition-transform duration-700 ease-flow group-hover:rotate-[-8deg]" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.55rem] tracking-[0.16em]">FLOW</span>
              <span className="mt-1 text-[0.5rem] uppercase tracking-[0.42em] opacity-65">
                Specialty Coffee
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300',
                    isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-caramel"
                        transition={{ duration: 0.45, ease: EASE }}
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={business.phone.href}
              className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] opacity-70 transition-opacity hover:opacity-100"
            >
              <LuPhone className="h-3.5 w-3.5" />
              Call
            </a>
            <Button
              href={whatsappLink(whatsappMessages.visit)}
              target="_blank"
              rel="noopener noreferrer"
              variant={solid ? 'dark' : 'light'}
              size="sm"
            >
              <FaWhatsapp className="h-4 w-4" />
              Enquire
            </Button>
          </div>

          <button
            type="button"
            onClick={() => openMenu()}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open navigation menu"
            className={cn(
              'flex h-11 w-11 flex-col items-center justify-center gap-[7px] rounded-full border border-current lg:hidden',
              solid ? 'border-espresso/20' : 'border-cream/25',
            )}
          >
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-3 self-center bg-current" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[70] overflow-y-auto bg-espresso text-cream lg:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="grain relative flex min-h-[100svh] flex-col px-6 pb-10 pt-6">
              <div className="flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3" onClick={() => closeMenu()}>
                  <BrandMark className="h-9 w-9" />
                  <span className="font-display text-[1.5rem] tracking-[0.16em]">FLOW</span>
                </Link>
                <button
                  type="button"
                  onClick={() => closeMenu()}
                  aria-label="Close navigation menu"
                  autoFocus
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:border-caramel hover:text-caramel"
                >
                  <LuX className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-16 flex flex-1 flex-col" aria-label="Mobile primary">
                <motion.ul
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
                  }}
                  className="space-y-1"
                >
                  {links.map((link, index) => (
                    <motion.li
                      key={link.to}
                      variants={{
                        hidden: reduceMotion ? {} : { opacity: 0, y: 18 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                      }}
                    >
                      <NavLink
                        to={link.to}
                        end={link.end}
                        onClick={() => closeMenu()}
                        className={({ isActive }) =>
                          cn(
                            'group flex items-baseline gap-4 border-b border-cream/10 py-4',
                            isActive ? 'text-caramel' : 'text-cream',
                          )
                        }
                      >
                        <span className="text-[0.6rem] font-semibold tracking-[0.2em] opacity-45">
                          0{index + 1}
                        </span>
                        <span className="font-display text-[2rem] leading-none tracking-[-0.01em]">
                          {link.label}
                        </span>
                        <LuArrowUpRight className="ml-auto h-5 w-5 self-center opacity-40 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-80" />
                      </NavLink>
                    </motion.li>
                  ))}
                </motion.ul>

                <div className="mt-10 space-y-4 text-sm text-cream/65">
                  <a
                    href={business.map.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 transition-colors hover:text-cream"
                  >
                    <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
                    <span>
                      {business.address.line1}
                      <br />
                      {business.address.line2}
                      <br />
                      {business.address.city}, {business.address.country}
                    </span>
                  </a>
                  <a
                    href={business.phone.href}
                    className="flex items-center gap-3 transition-colors hover:text-cream"
                  >
                    <LuPhone className="h-4 w-4 shrink-0 text-caramel" />
                    {business.phone.display}
                  </a>
                  <p className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-caramel" />
                    {dailyHoursLabel()}
                  </p>
                </div>

                <Button
                  href={whatsappLink(whatsappMessages.visit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="caramel"
                  className="mt-8 w-full"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  Enquire on WhatsApp
                </Button>
              </nav>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
