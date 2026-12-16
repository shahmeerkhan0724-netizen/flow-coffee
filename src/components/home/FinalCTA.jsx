import { FaWhatsapp } from 'react-icons/fa6'
import Button from '../Button'
import Reveal from '../Reveal'
import { whatsappMessages, whatsappLink } from '../../data/businessInfo'

export default function FinalCTA() {
  return (
    <section
      className="relative isolate overflow-hidden bg-espresso py-24 text-cream md:py-32 grain"
      aria-labelledby="final-cta-heading"
    >
      <img
        src="/images/latte-cup.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/40"
        aria-hidden="true"
      />
      <div className="container-flow relative flex flex-col items-center text-center">
        <Reveal>
          <span className="eyebrow eyebrow-light">See You Soon</span>
          <h2
            id="final-cta-heading"
            className="mx-auto mt-6 max-w-3xl text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[0.98] tracking-[-0.025em]"
          >
            Your Next Favourite Coffee
            <br />
            <span className="italic text-beige">Is Waiting.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[0.92rem] leading-[1.8] text-cream/60">
            Whether it is a quiet morning or a long catch-up, there is a seat at Flow with your name
            on it.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button to="/menu" variant="light">
              Explore Menu
            </Button>
            <Button to="/contact" variant="outlineLight">
              Visit Flow
            </Button>
            <Button
              href={whatsappLink(whatsappMessages.visit)}
              target="_blank"
              rel="noopener noreferrer"
              variant="caramel"
            >
              <FaWhatsapp className="h-4 w-4" />
              Enquire
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
