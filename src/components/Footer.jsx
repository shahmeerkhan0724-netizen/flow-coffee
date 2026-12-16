import { Link } from 'react-router'
import { LuArrowUpRight, LuClock, LuMapPin, LuPhone } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa6'
import BrandMark from './BrandMark'
import RatingBadge from './RatingBadge'
import {
  business,
  dailyHoursLabel,
  whatsappMessages,
  whatsappLink,
} from '../data/businessInfo'

const exploreLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Our Menu' },
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
]

const menuLinks = [
  { to: '/menu?category=hot-coffee', label: 'Hot Coffee' },
  { to: '/menu?category=iced-coffee', label: 'Iced Coffee' },
  { to: '/menu?category=breakfast', label: 'Breakfast' },
  { to: '/menu?category=desserts', label: 'Desserts' },
  { to: '/menu?category=slow-bar', label: 'Slow Bar' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-espresso text-cream grain">
      <div className="container-flow pt-16 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3" aria-label="Flow Specialty Coffee — home">
              <BrandMark className="h-10 w-10" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[1.7rem] tracking-[0.16em]">FLOW</span>
                <span className="mt-1 text-[0.52rem] uppercase tracking-[0.42em] opacity-60">
                  Specialty Coffee
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-[1.85] text-cream/60">
              Good coffee, beautiful moments. A specialty coffee shop in New Blue Area, Islamabad,
              serving handcrafted drinks, breakfast, sandwiches and desserts.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-cream/60">
              <span className="flex items-center gap-2">
                <RatingBadge rating={business.ratings.google.value} light />
                <span className="uppercase tracking-[0.18em]">Google</span>
                <span className="text-cream/35">({business.ratings.google.count})</span>
              </span>
              <span className="flex items-center gap-2">
                <RatingBadge rating={business.ratings.foodpanda.value} light />
                <span className="uppercase tracking-[0.18em]">Foodpanda</span>
                <span className="text-cream/35">(500+)</span>
              </span>
            </div>

            <address className="mt-7 flex items-start gap-3 text-sm not-italic leading-relaxed text-cream/60">
              <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
              <span>
                {business.address.line1}, {business.address.line2}
                <br />
                {business.address.city}, {business.address.country}
              </span>
            </address>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-cream/40">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors duration-300 hover:text-caramel">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-cream/40">
              The Menu
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {menuLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors duration-300 hover:text-caramel">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-cream/40">
              Visit Flow
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-cream/70">
              <li className="flex items-start gap-3">
                <LuClock className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
                <span>
                  {dailyHoursLabel()}
                  <span className="mt-1 block text-xs text-cream/40">
                    {business.hours.note}
                  </span>
                </span>
              </li>
              <li>
                <a
                  href={business.phone.href}
                  className="flex items-center gap-3 transition-colors hover:text-caramel"
                >
                  <LuPhone className="h-4 w-4 shrink-0 text-caramel" />
                  {business.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={business.map.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 transition-colors hover:text-caramel"
                >
                  <LuMapPin className="h-4 w-4 shrink-0 text-caramel" />
                  Get directions
                  <LuArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            </ul>

            <a
              href={whatsappLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-cream/25 px-5 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:border-caramel hover:bg-caramel hover:text-espresso"
            >
              <FaWhatsapp className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-16 select-none text-center font-display text-[22vw] leading-[0.68] tracking-[-0.02em] text-cream/[0.045] sm:text-[20vw] lg:mt-20"
        >
          FLOW
        </p>

        <div className="flex flex-col gap-3 border-t border-cream/10 py-7 text-[0.68rem] uppercase tracking-[0.16em] text-cream/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Flow Specialty Coffee. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>{business.category} · Islamabad</span>
            <span aria-hidden="true" className="hidden text-cream/20 sm:inline">
              /
            </span>
            <a
              href="https://unsplash.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cream/60"
            >
              Photography via Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
