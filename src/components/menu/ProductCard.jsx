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
      className="group flex h-full flex-col border border-espresso/10 bg-paper text-left transition-colors duration-500 hover:border-espresso/25"
    >
      <div className="relative overflow-hidden">
        <SmartImage
          src={product.image}
          alt={`${product.name} at Flow Specialty Coffee`}
          className="aspect-[4/3] w-full"
          imgClassName="transition-transform duration-[1100ms] ease-flow group-hover:scale-[1.05]"
          sizes="(min-width: 1280px) 24vw, (min-width: 768px) 31vw, (min-width: 640px) 46vw, 92vw"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {isPopular ? (
            <span className="rounded-full bg-cream/95 px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-espresso">
              Popular
            </span>
          ) : null}
          {isNew ? (
            <span className="rounded-full bg-caramel px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-espresso">
              New
            </span>
          ) : null}
        </div>
        <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-cream text-espresso opacity-0 transition-all duration-500 ease-flow group-hover:translate-y-0 group-hover:opacity-100">
          <LuArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <span className="text-[0.52rem] uppercase tracking-[0.22em] text-caramel-deep">
          {categoryName}
        </span>
        <h3 className="mt-2 text-[1.1rem] leading-[1.3] tracking-[-0.01em]">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-[0.76rem] leading-[1.65] text-espresso/50">
          {product.description}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <span className="text-[0.72rem] font-semibold tracking-[0.04em] text-espresso">
            {formatPrice(product.price)}
          </span>
          <span className="text-[0.5rem] uppercase tracking-[0.18em] text-espresso/30 transition-colors group-hover:text-espresso/60">
            View details
          </span>
        </div>
      </div>
    </button>
  )
}
