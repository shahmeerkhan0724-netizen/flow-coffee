import { Link } from 'react-router'
import { LuArrowUpRight, LuCheck } from 'react-icons/lu'
import PageHero from '../components/PageHero'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import Button from '../components/Button'
import useSeo from '../hooks/useSeo'
import { business } from '../data/businessInfo'

const brewMethods = ['Espresso', 'V60', 'AeroPress', 'Chemex', 'Cold Brew', 'Iced Coffee']

const values = [
  {
    title: 'Coffee first',
    copy: 'A focused menu, pulled and poured with care — from a short espresso to a slow filter brew.',
  },
  {
    title: 'An easy welcome',
    copy: 'Attentive, unfussy service. Whether you are here for five minutes or five hours, you are welcome.',
  },
  {
    title: 'Details that matter',
    copy: 'Warm light, considered seating and a room that feels as good as the coffee tastes.',
  },
]

export default function About() {
  useSeo({
    title: 'About Us',
    description:
      'Meet Flow Specialty Coffee — a specialty coffee shop in New Blue Area, G-9/2, Islamabad, built around considered coffee, freshly prepared food and a warm, design-led space.',
    path: '/about',
  })

  return (
    <PageTransition>
      <PageHero
        eyebrow="Our Story"
        title="Coffee, Crafted With Passion."
        description="A specialty coffee shop in New Blue Area, Islamabad — built around good coffee, generous food and a room worth lingering in."
        image="/images/cafe-bar.webp"
        imageAlt="The Flow Specialty Coffee bar with espresso equipment and warm pendant lighting"
        current="About Us"
      >
        <Button to="/menu" variant="light">
          Explore the Menu
        </Button>
        <Button to="/contact#visit" variant="outlineLight">
          Visit Flow
        </Button>
      </PageHero>

      {/* Introduction */}
      <section className="bg-cream section-pad" aria-labelledby="about-intro-heading">
        <div className="container-flow">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="eyebrow">Welcome to Flow</span>
                <h2
                  id="about-intro-heading"
                  className="mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] tracking-[-0.02em]"
                >
                  A place built around
                  <br />
                  <span className="italic text-caramel-deep">a good cup.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1} className="mt-8 hidden lg:block">
                <div className="border-t border-espresso/10 pt-5">
                  <p className="text-[0.6rem] uppercase leading-[2] tracking-[0.22em] text-espresso/40">
                    Specialty coffee
                    <br />
                    Breakfast · Sandwiches · Desserts
                    <br />
                    G-9/2, Islamabad
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="prose-flow max-w-xl">
                <p>
                  Flow Specialty Coffee is a specialty coffee shop in New Blue Area, G-9/2,
                  Islamabad — a calm, design-led space built around good coffee and an easy pace.
                </p>
                <p>
                  The menu moves from espresso and milk drinks to manual brews, iced coffee, teas and
                  coolers, alongside breakfast, generous sandwiches, salads and a counter of
                  desserts. There is something for a quick flat white and something for a long
                  weekend brunch.
                </p>
                <p>
                  Whether you are settling in with a laptop, meeting a friend, or simply passing
                  through, the aim is the same: a cup worth slowing down for.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <SmartImage
                src="/images/cafe-greenhouse.webp"
                alt="Bright cafe interior at Flow with greenery, timber tables and natural light"
                className="aspect-[4/3] w-full"
                sizes="(min-width: 768px) 55vw, 92vw"
              />
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-5">
              <SmartImage
                src="/images/coffee-tools.webp"
                alt="Espresso brewing tools arranged on a wooden counter"
                className="aspect-[4/3] h-full w-full md:aspect-auto"
                sizes="(min-width: 768px) 38vw, 92vw"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Coffee */}
      <section className="bg-paper section-pad" aria-labelledby="about-coffee-heading">
        <div className="container-flow grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative lg:col-span-6">
            <SmartImage
              src="/images/experience-espresso.webp"
              alt="Coffee grounds in a portafilter before espresso extraction"
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 45vw, 92vw"
            />
            <div className="absolute -bottom-6 right-4 bg-caramel px-6 py-5 text-espresso sm:right-8">
              <p className="font-display text-3xl leading-none">Bar &amp; Slow Bar</p>
              <p className="mt-2 text-[0.55rem] uppercase tracking-[0.2em] text-espresso/60">
                Made to order
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal>
              <span className="eyebrow">The Specialty Coffee Experience</span>
              <h2
                id="about-coffee-heading"
                className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.03] tracking-[-0.02em]"
              >
                From the first grind
                <br />
                to the final pour.
              </h2>
              <div className="prose-flow mt-6 max-w-lg">
                <p>
                  Coffee is the heart of Flow. Behind the bar, espresso is pulled shot by shot,
                  milk is steamed to order, and the slow bar offers a different side of the same
                  bean — brighter, quieter and worth the wait.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-espresso/10 py-6">
                {brewMethods.map((method) => (
                  <li key={method} className="flex items-center gap-2.5 text-[0.8rem] text-espresso/65">
                    <LuCheck className="h-3.5 w-3.5 shrink-0 text-caramel-deep" />
                    {method}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16} className="mt-8 flex flex-wrap gap-3">
              <Button to="/menu?category=hot-coffee" variant="dark" size="sm">
                Hot Coffee
              </Button>
              <Button to="/menu?category=slow-bar" variant="outlineDark" size="sm">
                Slow Bar
              </Button>
              <Button to="/menu?category=iced-coffee" variant="outlineDark" size="sm">
                Iced Coffee
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Kitchen */}
      <section className="bg-cream section-pad" aria-labelledby="about-food-heading">
        <div className="container-flow grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="eyebrow">Food &amp; Desserts</span>
              <h2
                id="about-food-heading"
                className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.03] tracking-[-0.02em]"
              >
                A kitchen
                <br />
                with range.
              </h2>
              <div className="prose-flow mt-6 max-w-lg">
                <p>
                  Breakfast runs from a salmon and honey mustard bagel to a generous granola bowl.
                  Sandwiches are built to be a proper meal — think grilled chicken pesto, or roast
                  beef with wasabi and fig jam.
                </p>
                <p>
                  And then there is the dessert case: blueberry cheesecake, Basque chocolate
                  cheesecake, tres leches and more. Order a slice for the table, or keep it all to
                  yourself.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12} className="mt-8">
              <Link
                to="/menu?category=desserts"
                className="group inline-flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-espresso"
              >
                <span className="border-b border-espresso/25 pb-1 transition-colors group-hover:border-caramel">
                  See the dessert menu
                </span>
                <LuArrowUpRight className="h-4 w-4 text-caramel transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <Reveal className="col-span-2">
              <SmartImage
                src="/images/food-pesto.webp"
                alt="Grilled chicken pesto sandwich served at Flow Specialty Coffee"
                className="aspect-[16/10] w-full"
                sizes="(min-width: 1024px) 45vw, 92vw"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <SmartImage
                src="/images/product-blueberry.webp"
                alt="Blueberry cheesecake with a glossy berry topping"
                className="aspect-square w-full"
                sizes="(min-width: 1024px) 22vw, 44vw"
              />
            </Reveal>
            <Reveal delay={0.14}>
              <SmartImage
                src="/images/food-granola.webp"
                alt="Granola bowl with fresh fruit"
                className="aspect-square w-full"
                sizes="(min-width: 1024px) 22vw, 44vw"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Ambience */}
      <section className="relative isolate overflow-hidden bg-espresso py-24 text-cream md:py-32 grain">
        <img
          src="/images/cafe-lounge.webp"
          alt="Warm, upscale cafe lounge with woven chairs and timber tables"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/80 to-espresso/30"
          aria-hidden="true"
        />
        <div className="container-flow relative max-w-2xl">
          <Reveal>
            <span className="eyebrow eyebrow-light">The Room</span>
            <h2 className="mt-5 text-[clamp(2.2rem,4.8vw,3.9rem)] leading-[1.02] tracking-[-0.02em]">
              A room that invites
              <br />
              <span className="italic text-beige">you to stay.</span>
            </h2>
            <p className="mt-6 max-w-lg text-[0.95rem] leading-[1.85] text-cream/65">
              Cosy but considered. Casual enough for a quick coffee, polished enough for a long
              catch-up. There is seating inside and out, room to work on a laptop, and space for
              friends and groups.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2">
            {business.atmosphere.map((item) => (
              <span
                key={item}
                className="rounded-full border border-cream/20 px-3.5 py-1.5 text-[0.58rem] uppercase tracking-[0.16em] text-cream/60"
              >
                {item}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-paper section-pad" aria-labelledby="about-values-heading">
        <div className="container-flow">
          <Reveal>
            <span className="eyebrow">What We Care About</span>
            <h2
              id="about-values-heading"
              className="mt-5 max-w-2xl text-[clamp(2rem,4.2vw,3.3rem)] leading-[1.04] tracking-[-0.02em]"
            >
              Three simple things, done well.
            </h2>
          </Reveal>

          <div className="mt-12 grid border-t border-espresso/10 md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <div className="h-full border-b border-espresso/10 py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                  <span className="text-[0.55rem] uppercase tracking-[0.24em] text-caramel-deep">
                    0{index + 1}
                  </span>
                  <h3 className="mt-6 text-[1.6rem] leading-tight">{value.title}</h3>
                  <p className="mt-3 max-w-xs text-[0.84rem] leading-[1.8] text-espresso/55">
                    {value.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-espresso py-16 text-cream md:py-20 grain">
        <div className="container-flow flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Reveal>
            <p className="text-[0.6rem] uppercase tracking-[0.26em] text-caramel">Come by</p>
            <h2 className="mt-3 max-w-xl text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.05] tracking-[-0.02em]">
              The coffee is ready. The seat is yours.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3">
            <Button to="/menu" variant="light">
              Explore Menu
            </Button>
            <Button to="/contact#visit" variant="outlineLight">
              Visit Flow
            </Button>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
