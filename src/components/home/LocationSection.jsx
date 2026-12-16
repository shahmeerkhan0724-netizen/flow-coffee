import { LuArrowUpRight, LuClock, LuMapPin, LuPhone } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa6'
import Button from '../Button'
import Reveal from '../Reveal'
import {
  business,
  formatDayHours,
  getOpenStatus,
  whatsappMessages,
  whatsappLink,
} from '../../data/businessInfo'

export default function LocationSection() {
  const status = getOpenStatus()

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-espresso section-pad text-cream grain"
      aria-labelledby="location-heading"
    >
      <div className="container-flow grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal>
            <span className="eyebrow eyebrow-light">Find Us</span>
            <h2
              id="location-heading"
              className="mt-5 text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.02] tracking-[-0.02em]"
            >
              Find Your Flow.
            </h2>
            <p className="mt-5 max-w-md text-[0.93rem] leading-[1.8] text-cream/60">
              Tucked into The Allegiance in New Blue Area, G-9/2. Come for a coffee, stay for the
              afternoon.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-9 space-y-6">
            <div className="flex items-start gap-4">
              <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
              <div>
                <p className="text-[0.58rem] uppercase tracking-[0.22em] text-cream/35">Address</p>
                <address className="mt-2 text-sm not-italic leading-relaxed text-cream/75">
                  {business.address.line1}
                  <br />
                  {business.address.line2}, {business.address.city}
                  <br />
                  {business.address.country}
                </address>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <LuPhone className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
              <div>
                <p className="text-[0.58rem] uppercase tracking-[0.22em] text-cream/35">Phone</p>
                <a
                  href={business.phone.href}
                  className="mt-2 block text-sm text-cream/75 transition-colors hover:text-cream"
                >
                  {business.phone.display}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <LuClock className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
              <div>
                <p className="text-[0.58rem] uppercase tracking-[0.22em] text-cream/35">Hours</p>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-cream/75">
                  {formatDayHours(status.today)}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.14em] text-cream/60">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        status.isOpen ? 'bg-[#8fae7a]' : 'bg-caramel'
                      }`}
                    />
                    {status.label}
                  </span>
                </p>
                <p className="mt-1.5 text-[0.65rem] text-cream/35">{business.hours.note}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="mt-9 flex flex-wrap gap-3">
            <Button
              href={business.map.directions}
              target="_blank"
              rel="noopener noreferrer"
              variant="caramel"
            >
              Get Directions
              <LuArrowUpRight className="h-4 w-4" />
            </Button>
            <Button
              href={whatsappLink(whatsappMessages.directions)}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlineLight"
            >
              <FaWhatsapp className="h-4 w-4" />
              Ask on WhatsApp
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="relative h-full min-h-[340px] overflow-hidden border border-cream/15">
            <iframe
              title="Map showing Flow Specialty Coffee in New Blue Area, G-9/2, Islamabad"
              src={business.map.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full grayscale-[25%] contrast-[1.02]"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[0.6rem] uppercase tracking-[0.18em] text-cream/35">
            <span>{business.address.line2} · {business.address.city}</span>
            <a
              href={business.map.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-cream/70"
            >
              Open in Google Maps
              <LuArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
