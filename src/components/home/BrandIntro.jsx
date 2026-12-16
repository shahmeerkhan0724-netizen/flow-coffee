import { LuArrowUpRight } from 'react-icons/lu'
import { Link } from 'react-router'
import Reveal from '../Reveal'
import SmartImage from '../SmartImage'
import { business } from '../../data/businessInfo'

export default function BrandIntro() {
  return (
    <section className="bg-cream section-pad" aria-labelledby="brand-intro-heading">
      <div className="container-flow grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-6">
          <div className="relative">
            <SmartImage
              src="/images/intro-espresso.webp"
              alt="Black coffee served in a glass cup with soft window light at Flow Specialty Coffee"
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 42vw, 90vw"
            />
            <div className="absolute -bottom-8 -right-4 w-40 border-4 border-cream sm:-right-8 sm:w-52">
              <SmartImage
                src="/images/beans-texture.webp"
                alt="Freshly roasted coffee beans in close-up"
                className="aspect-square w-full"
                sizes="200px"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute -left-3 -top-3 hidden h-20 w-20 border-l border-t border-caramel/40 sm:block"
            />
          </div>
          <p className="mt-14 max-w-xs text-[0.6rem] uppercase leading-relaxed tracking-[0.24em] text-espresso/40 sm:mt-16">
            A considered space for coffee, conversation and a slower pace.
          </p>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal>
            <span className="eyebrow">Our Story</span>
            <h2
              id="brand-intro-heading"
              className="mt-5 text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.02] tracking-[-0.02em]"
            >
              More Than
              <br />
              Just Coffee.
            </h2>
            <p className="mt-7 text-[0.98rem] leading-[1.85] text-espresso/65">
              At Flow Specialty Coffee, every cup is an opportunity to experience something special.
              From carefully crafted coffee to delicious food and desserts, we bring together great
              taste, beautiful spaces, and memorable moments.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-espresso/10 py-6">
              <div>
                <dt className="text-[0.55rem] uppercase tracking-[0.22em] text-espresso/40">
                  Google
                </dt>
                <dd className="mt-2 font-display text-2xl leading-none">
                  {business.ratings.google.value}
                  <span className="text-sm text-espresso/40">/5</span>
                </dd>
                <dd className="mt-1 text-[0.62rem] text-espresso/45">
                  {business.ratings.google.count} reviews
                </dd>
              </div>
              <div>
                <dt className="text-[0.55rem] uppercase tracking-[0.22em] text-espresso/40">
                  Foodpanda
                </dt>
                <dd className="mt-2 font-display text-2xl leading-none">
                  {business.ratings.foodpanda.value}
                  <span className="text-sm text-espresso/40">/5</span>
                </dd>
                <dd className="mt-1 text-[0.62rem] text-espresso/45">500+ ratings</dd>
              </div>
              <div>
                <dt className="text-[0.55rem] uppercase tracking-[0.22em] text-espresso/40">
                  Find us
                </dt>
                <dd className="mt-2 font-display text-2xl leading-none">G-9/2</dd>
                <dd className="mt-1 text-[0.62rem] text-espresso/45">New Blue Area</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.2} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-espresso"
            >
              <span className="border-b border-espresso/25 pb-1 transition-colors group-hover:border-caramel">
                Discover our story
              </span>
              <LuArrowUpRight className="h-4 w-4 text-caramel transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/menu"
              className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-espresso/45 transition-colors hover:text-espresso"
            >
              Explore the menu
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
