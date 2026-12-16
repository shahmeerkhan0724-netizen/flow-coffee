import { Link } from 'react-router'
import { LuArrowUpRight } from 'react-icons/lu'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'
import SmartImage from '../SmartImage'
import Button from '../Button'
import { foodAndDessertIds, getCategoryById, getProductsByIds } from '../../data/menuData'
import { formatPrice } from '../../utils/format'

export default function FoodDesserts() {
  const items = getProductsByIds(foodAndDessertIds)

  return (
    <section className="bg-paper section-pad" aria-labelledby="food-heading">
      <div className="container-flow">
        <SectionHeading
          eyebrow="Food & Desserts"
          title="Made to be savoured."
          description="Breakfast, generous sandwiches and a dessert case that is hard to walk past. Everything is prepared to be enjoyed slowly."
          titleId="food-heading"
          action={
            <Button to="/menu?category=desserts" variant="outlineDark" size="sm">
              See All Desserts
            </Button>
          }
        />

        <div className="mt-12 grid gap-x-12 md:grid-cols-2">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={(index % 2) * 0.08}>
              <Link
                to={`/menu?item=${item.id}`}
                className="group flex h-full items-start gap-5 border-b border-espresso/10 py-6"
              >
                <SmartImage
                  src={item.image}
                  alt={`${item.name} at Flow Specialty Coffee`}
                  className="h-28 w-28 shrink-0 sm:h-36 sm:w-36"
                  imgClassName="transition-transform duration-[1100ms] ease-flow group-hover:scale-[1.06]"
                  sizes="144px"
                />
                <div className="flex min-w-0 flex-1 flex-col py-1">
                  <span className="text-[0.55rem] uppercase tracking-[0.24em] text-caramel-deep">
                    {getCategoryById(item.category)?.name}
                  </span>
                  <h3 className="mt-2 text-[1.25rem] leading-[1.25] tracking-[-0.01em] transition-colors duration-300 group-hover:text-caramel-deep">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-[0.8rem] leading-[1.7] text-espresso/55">
                    {item.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-4">
                    <span className="text-[0.72rem] font-semibold tracking-[0.06em] text-espresso">
                      {formatPrice(item.price)}
                    </span>
                    <LuArrowUpRight className="h-4 w-4 text-espresso/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-caramel" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-espresso/35">
            Dine-in · Takeaway · Delivery
          </p>
          <Link
            to="/menu?category=sandwiches"
            className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-espresso/60 underline-offset-8 transition-colors hover:text-espresso hover:underline"
          >
            Browse sandwiches &amp; salads
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
