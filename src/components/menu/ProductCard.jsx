import { LuArrowUpRight } from 'react-icons/lu'
import SmartImage from '../SmartImage'
import { formatPrice } from '../../utils/format'

export default function ProductCard({ product, categoryName, onOpen }) {
  const isNew = product.tags.includes('new')
  const isPopular = product.tags.includes('popular')

  return (
    <button
      type="button"
      onClick={() => onOpen(product)}
      aria-label={`View details for ${product.name}, ${formatPrice(product.price)}`}
      className="group flex h-full w-full flex-row items-stretch border border-espresso/10 bg-paper text-left transition-colors duration-500 hover:border-espresso/25 sm:flex-col"
    >
      <div className="relative w-24 shrink-0 overflow-hidden sm:w-full">
        <SmartImage
          src={product.image}
          alt={`${product.name} at Flow Specialty Coffee`}
          className="h-full min-h-[6.5rem] w-full sm:aspect-[4/3] sm:h-auto sm:min-h-0"
          imgClassName="transition-transform duration-[1100ms] ease-flow group-hover:scale-[1.05]"
          sizes="(min-width: 1280px) 24vw, (min-width: 768px) 31vw, (min-width: 640px) 46vw, 30vw"
        />
        <div className="absolute left-2 top-2 flex flex-wrap gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
          {isPopular ? (
            <span className="rounded-full bg-cream/95 px-2 py-0.5 text-[0.45rem] font-semibold uppercase tracking-[0.12em] text-espresso sm:px-2.5 sm:py-1 sm:text-[0.52rem] sm:tracking-[0.14em]">
              Popular
            </span>
          ) : null}
          {isNew ? (
            <span className="rounded-full bg-caramel px-2 py-0.5 text-[0.45rem] font-semibold uppercase tracking-[0.12em] text-espresso sm:px-2.5 sm:py-1 sm:text-[0.52rem] sm:tracking-[0.14em]">
              New
            </span>
          ) : null}
        </div>
        <span className="absolute bottom-3 right-3 hidden h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-cream text-espresso opacity-0 transition-all duration-500 ease-flow group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
          <LuArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-4 md:p-5">
        <span className="text-[0.5rem] uppercase tracking-[0.2em] text-caramel-deep sm:text-[0.52rem] sm:tracking-[0.22em]">
          {categoryName}
        </span>
        <h3 className="mt-1.5 text-[0.95rem] leading-[1.3] tracking-[-0.01em] sm:mt-2 sm:text-[1.1rem]">
          {product.name}
        </h3>
        <p className="mt-2 hidden line-clamp-2 text-[0.76rem] leading-[1.65] text-espresso/50 sm:block">
          {product.description}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-2.5 sm:pt-4">
          <span className="text-[0.7rem] font-semibold tracking-[0.04em] text-espresso sm:text-[0.72rem]">
            {formatPrice(product.price)}
          </span>
          <span className="hidden text-[0.5rem] uppercase tracking-[0.18em] text-espresso/30 transition-colors group-hover:text-espresso/60 sm:inline">
            View details
          </span>
          <LuArrowUpRight className="h-4 w-4 text-espresso/30 sm:hidden" aria-hidden="true" />
        </div>
      </div>
    </button>
  )
}
