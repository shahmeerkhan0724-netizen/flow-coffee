import { LuStar } from 'react-icons/lu'
import { cn } from '../utils/format'

export default function RatingBadge({ rating, light = false, size = 'sm' }) {
  const rounded = Math.round(rating)
  const starClass = size === 'lg' ? 'h-4 w-4' : 'h-3 w-3'

  return (
    <span
      className="inline-flex items-center gap-1.5"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <LuStar
            key={index}
            className={cn(starClass, index < rounded ? 'text-caramel' : light ? 'text-cream/25' : 'text-espresso/20')}
            fill={index < rounded ? 'currentColor' : 'none'}
            strokeWidth={1.4}
          />
        ))}
      </span>
      <span
        className={cn(
          'font-semibold tabular-nums',
          size === 'lg' ? 'text-base' : 'text-xs',
          light ? 'text-cream' : 'text-espresso',
        )}
      >
        {rating.toFixed(1)}
      </span>
    </span>
  )
}
