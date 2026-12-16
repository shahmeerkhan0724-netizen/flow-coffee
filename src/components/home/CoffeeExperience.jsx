import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'
import SmartImage from '../SmartImage'
import Button from '../Button'

const moments = [
  {
    title: 'Espresso, dialled in',
    copy: 'The foundation of every drink on the bar.',
    image: '/images/experience-espresso.webp',
    alt: 'Freshly ground coffee in a portafilter ready for espresso extraction',
    offset: '',
  },
  {
    title: 'Milk, poured by hand',
    copy: 'Silky microfoam, finished with a little care.',
    image: '/images/experience-latte-art.webp',
    alt: 'Cappuccino with delicate latte art seen from above',
    offset: 'sm:mt-8 lg:mt-12',
  },
  {
    title: 'Filter, brewed to order',
    copy: 'V60, AeroPress and Chemex from the slow bar.',
    image: '/images/experience-brew.webp',
    alt: 'Barista brewing pour-over coffee with a gooseneck kettle',
    offset: 'lg:mt-24',
  },
  {
    title: 'Served cold',
    copy: 'Espresso over ice for warmer Islamabad afternoons.',
    image: '/images/experience-iced.webp',
    alt: 'Iced coffee in a tall glass with milk swirling through it',
    offset: 'sm:mt-8 lg:mt-36',
  },
]

export default function CoffeeExperience() {
  return (
    <section
      className="relative overflow-hidden bg-espresso section-pad text-cream grain"
      aria-labelledby="experience-heading"
    >
      <div className="container-flow">
        <SectionHeading
          light
          eyebrow="The Coffee Experience"
          title="Brewed with intention."
          description="From the first grind to the final pour, the details matter. Explore the drinks, the craft and the quiet rituals behind the bar."
          titleId="experience-heading"
          action={
            <Button to="/menu?category=slow-bar" variant="outlineLight" size="sm">
              Explore the Slow Bar
            </Button>
          }
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {moments.map((moment, index) => (
            <Reveal key={moment.title} delay={index * 0.08} className={moment.offset}>
              <figure className="group">
                <div className="overflow-hidden">
                  <SmartImage
                    src={moment.image}
                    alt={moment.alt}
                    className="aspect-[3/4] w-full"
                    imgClassName="transition-transform duration-[1400ms] ease-flow group-hover:scale-[1.04]"
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 92vw"
                  />
                </div>
                <figcaption className="mt-4 flex items-start gap-3 border-t border-cream/12 pt-3">
                  <span className="pt-0.5 text-[0.55rem] font-semibold tracking-[0.2em] text-caramel">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="font-display text-lg leading-tight text-cream">{moment.title}</p>
                    <p className="mt-1 text-[0.72rem] leading-relaxed text-cream/45">{moment.copy}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex flex-col gap-8 border-t border-cream/10 pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl font-display text-[clamp(1.4rem,3vw,2.1rem)] italic leading-[1.35] text-cream/85">
            “A good cup of coffee is never just a drink — it is a moment you choose to slow down
            for.”
          </p>
          <div className="flex shrink-0 flex-wrap gap-6 text-[0.6rem] uppercase tracking-[0.22em] text-cream/45">
            <span>Espresso Bar</span>
            <span className="text-caramel">·</span>
            <span>Slow Bar</span>
            <span className="text-caramel">·</span>
            <span>Iced</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
