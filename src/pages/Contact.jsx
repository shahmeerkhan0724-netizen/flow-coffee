import { LuArrowUpRight, LuClock, LuMapPin, LuPhone } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa6'
import PageHero from '../components/PageHero'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import HoursTable from '../components/HoursTable'
import Button from '../components/Button'
import useSeo from '../hooks/useSeo'
import {
  business,
  whatsappMessages,
  whatsappLink,
} from '../data/businessInfo'

export default function Contact() {
  useSeo({
    title: 'Contact & Location',
    description:
      'Find Flow Specialty Coffee in The Allegiance, New Blue Area, G-9/2, Islamabad. Call +92 325 2085555, get directions, check opening hours or send us a message.',
    path: '/contact',
  })

  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact"
        title="Come say hello."
        description="Questions about the menu, directions, or a quiet table for the afternoon — the easiest way to reach us is a call or a WhatsApp message."
        image="/images/cafe-outdoor.webp"
        imageAlt="Outdoor seating area at a cafe with timber tables on a quiet street"
        current="Contact Us"
      >
        <Button href={business.phone.href} variant="light">
          <LuPhone className="h-4 w-4" />
          Call the Cafe
        </Button>
        <Button
          href={whatsappLink(whatsappMessages.reservation)}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlineLight"
        >
          <FaWhatsapp className="h-4 w-4" />
          Enquire on WhatsApp
        </Button>
      </PageHero>

      <section id="visit" className="bg-cream section-pad scroll-mt-24" aria-labelledby="contact-heading">
        <div className="container-flow grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">Visit Flow</span>
              <h2
                id="contact-heading"
                className="mt-5 text-[clamp(2.1rem,4.2vw,3.3rem)] leading-[1.03] tracking-[-0.02em]"
              >
                We would love
                <br />
                to hear from you.
              </h2>
              <p className="mt-5 max-w-md text-[0.92rem] leading-[1.85] text-espresso/60">
                Drop in for coffee, ask about the menu, or check whether a table is free. We are in
                The Allegiance, New Blue Area, G-9/2.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-9 space-y-6 border-t border-espresso/10 pt-7">
              <div className="flex items-start gap-4">
                <LuMapPin className="mt-1 h-4 w-4 shrink-0 text-caramel-deep" />
                <div>
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-espresso/40">
                    Address
                  </p>
                  <address className="mt-2 text-sm not-italic leading-relaxed text-espresso/70">
                    {business.address.line1}
                    <br />
                    {business.address.line2}, {business.address.city}
                    <br />
                    {business.address.country}
                  </address>
                  <a
                    href={business.map.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3 inline-flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-espresso/50 transition-colors hover:text-espresso"
                  >
                    Get directions
                    <LuArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <LuPhone className="mt-1 h-4 w-4 shrink-0 text-caramel-deep" />
                <div>
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-espresso/40">
                    Phone
                  </p>
                  <a
                    href={business.phone.href}
                    className="mt-2 block text-sm text-espresso/70 transition-colors hover:text-espresso"
                  >
                    {business.phone.display}
                  </a>
                  <p className="mt-1 text-[0.65rem] text-espresso/35">Tap to call</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <LuClock className="mt-1 h-4 w-4 shrink-0 text-caramel-deep" />
                <div className="w-full">
                  <HoursTable />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="mt-8">
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-espresso/40">
                Good to know
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {business.services.map((service) => (
                  <span
                    key={service}
                    className="rounded-full border border-espresso/15 px-3 py-1.5 text-[0.55rem] uppercase tracking-[0.14em] text-espresso/50"
                  >
                    {service}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-[0.68rem] text-espresso/40">
                Typical spend: {business.priceRange.label}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.06}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-20 md:pb-24" aria-labelledby="contact-map-heading">
        <div className="container-flow">
          <div className="flex flex-wrap items-end justify-between gap-4 border-y border-espresso/10 py-6">
            <div>
              <span className="eyebrow">Find Us</span>
              <h2
                id="contact-map-heading"
                className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] leading-tight tracking-[-0.02em]"
              >
                The Allegiance, New Blue Area.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                href={business.map.directions}
                target="_blank"
                rel="noopener noreferrer"
                variant="dark"
                size="sm"
              >
                Get Directions
                <LuArrowUpRight className="h-3.5 w-3.5" />
              </Button>
              <Button
                href={whatsappLink(whatsappMessages.directions)}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlineDark"
                size="sm"
              >
                <FaWhatsapp className="h-3.5 w-3.5" />
                Ask on WhatsApp
              </Button>
            </div>
          </div>

          <div className="mt-6 aspect-[16/10] w-full overflow-hidden border border-espresso/10 sm:aspect-[16/7]">
            <iframe
              title="Google Map showing Flow Specialty Coffee in G-9/2, Islamabad"
              src={business.map.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full w-full grayscale-[25%]"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[0.6rem] uppercase tracking-[0.18em] text-espresso/40">
            <span>{business.address.full}</span>
            <a
              href={business.map.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-espresso"
            >
              Open in Google Maps
              <LuArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
