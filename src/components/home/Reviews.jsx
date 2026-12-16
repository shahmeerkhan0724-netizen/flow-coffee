import { LuArrowUpRight } from 'react-icons/lu'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'
import RatingBadge from '../RatingBadge'
import ReviewCard from '../ReviewCard'
import { business } from '../../data/businessInfo'
import { reviews } from '../../data/reviews'

export default function Reviews() {
  const { google, foodpanda } = business.ratings

  return (
    <section className="bg-beige/35 section-pad" aria-labelledby="reviews-heading">
      <div className="container-flow">
        <SectionHeading
          eyebrow="Guest Notes"
          title="Kind words, kept close."
          description="A few notes from guests who have taken the time to share their experience. Ratings are shown separately for each platform."
          titleId="reviews-heading"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Reveal>
              <div className="border border-espresso/10 bg-paper p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-espresso/45">
                    Google
                  </span>
                  <span className="text-[0.55rem] uppercase tracking-[0.18em] text-espresso/30">
                    Public rating
                  </span>
                </div>
                <div className="mt-5 flex items-end gap-4">
                  <span className="font-display text-[3.4rem] leading-[0.85] tracking-[-0.03em]">
                    {google.value}
                  </span>
                  <div className="pb-1">
                    <RatingBadge rating={google.value} />
                    <p className="mt-1 text-[0.68rem] text-espresso/45">{google.countLabel}</p>
                  </div>
                </div>
                <a
                  href={google.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-espresso/60 transition-colors hover:text-espresso"
                >
                  Read reviews on Google
                  <LuArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="border border-espresso/10 bg-espresso p-6 text-cream">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-cream/50">
                    Foodpanda
                  </span>
                  <span className="text-[0.55rem] uppercase tracking-[0.18em] text-cream/30">
                    Delivery rating
                  </span>
                </div>
                <div className="mt-5 flex items-end gap-4">
                  <span className="font-display text-[3.4rem] leading-[0.85] tracking-[-0.03em]">
                    {foodpanda.value}
                  </span>
                  <div className="pb-1">
                    <RatingBadge rating={foodpanda.value} light />
                    <p className="mt-1 text-[0.68rem] text-cream/45">{foodpanda.countLabel}</p>
                  </div>
                </div>
                <p className="mt-6 text-[0.7rem] leading-relaxed text-cream/40">
                  Foodpanda rating as publicly listed. Ordering and delivery are handled by the
                  platform.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-[0.65rem] leading-relaxed text-espresso/40">
                Ratings reflect the public aggregate scores displayed on each platform at the time
                of publication. Selected guest feedback is quoted as shared publicly.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:content-start">
            {reviews.map((review, index) => (
              <Reveal key={review.id} delay={(index % 2) * 0.08} className="h-full">
                <ReviewCard review={review} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
