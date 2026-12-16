import {
  LuArmchair,
  LuCoffee,
  LuHeartHandshake,
  LuLaptop,
  LuSparkles,
  LuUtensilsCrossed,
} from 'react-icons/lu'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'

const features = [
  {
    title: 'Specialty Coffee',
    copy: 'A focused menu of espresso and filter coffee, made with care.',
    icon: LuCoffee,
  },
  {
    title: 'Freshly Prepared Food',
    copy: 'Breakfast, sandwiches and salads prepared to order.',
    icon: LuUtensilsCrossed,
  },
  {
    title: 'Beautiful Ambience',
    copy: 'A warm, design-led room that feels considered from every angle.',
    icon: LuSparkles,
  },
  {
    title: 'Friendly Service',
    copy: 'Attentive, easy-going service that makes you want to stay.',
    icon: LuHeartHandshake,
  },
  {
    title: 'Cosy Seating',
    copy: 'Soft corners inside and open-air tables outside.',
    icon: LuArmchair,
  },
  {
    title: 'A Place to Work & Relax',
    copy: 'Good light, a calm pace and room to settle in with a laptop.',
    icon: LuLaptop,
  },
]

export default function WhyFlow() {
  return (
    <section className="bg-cream section-pad" aria-labelledby="why-heading">
      <div className="container-flow">
        <SectionHeading
          eyebrow="The Flow Difference"
          title="Why Choose Flow?"
          description="A specialty coffee shop should feel effortless. These are the details we think make the difference."
          titleId="why-heading"
          align="center"
        />

        <div className="mt-14 grid border-l border-t border-espresso/10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Reveal key={feature.title} delay={(index % 3) * 0.07}>
                <article className="group relative h-full border-b border-r border-espresso/10 bg-cream p-7 transition-colors duration-500 hover:bg-espresso hover:text-cream md:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <Icon className="h-6 w-6 text-caramel" strokeWidth={1.3} aria-hidden="true" />
                    <span className="text-[0.55rem] tracking-[0.2em] text-espresso/30 transition-colors duration-500 group-hover:text-cream/30">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-10 text-[1.35rem] leading-tight tracking-[-0.01em]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-[0.83rem] leading-[1.75] text-espresso/55 transition-colors duration-500 group-hover:text-cream/55">
                    {feature.copy}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
