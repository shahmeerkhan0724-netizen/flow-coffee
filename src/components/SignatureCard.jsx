import { Link } from 'react-router'
import { LuArrowUpRight } from 'react-icons/lu'
import SmartImage from './SmartImage'
import { formatPrice } from '../utils/format'

export default function SignatureCard({ product, index }) {
  return (
    <Link
      to={`/menu?item=${product.id}`}
      className="group block"
      aria-label={`${product.name}, ${formatPrice(product.price)} — view on the menu`}
    >
      <div className="relative overflow-hidden bg-beige">
        <SmartImage
          src={product.image}
          alt={`${product.name} served at Flow Specialty Coffee`}
          className="aspect-[4/5] w-full"
          imgClassName="transition-transform duration-[1200ms] ease-flow group-hover:scale-[1.05]"
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-espresso">
          {formatPrice(product.price)}
        </span>
        {product.tags.includes('new') ? (
          <span className="absolute right-4 top-4 rounded-full bg-caramel px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-espresso">
            New
          </span>
        ) : null}
        <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-cream text-espresso opacity-0 transition-all duration-500 ease-flow group-hover:translate-y-0 group-hover:opacity-100">
          <LuArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="text-[1.4rem] leading-[1.2] tracking-[-0.01em] transition-colors duration-300 group-hover:text-caramel-deep">
          {product.name}
        </h3>
        <span className="text-[0.58rem] tracking-[0.2em] text-espresso/30">
          0{index + 1}
        </span>
      </div>
      <p className="mt-2 text-[0.85rem] leading-[1.7] text-espresso/55">{product.description}</p>
      <span className="mt-4 inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-caramel-deep">
        View Menu
        <span className="h-px w-6 bg-caramel/60 transition-all duration-500 group-hover:w-10" />
      </span>
    </Link>
  )
}
