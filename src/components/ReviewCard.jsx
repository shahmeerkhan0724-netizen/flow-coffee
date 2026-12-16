import { LuQuote } from 'react-icons/lu'
import { cn } from '../utils/format'

export default function ReviewCard({ review, light = false }) {
  return (
    <article
      className={cn(
        'flex h-full flex-col border p-7 md:p-8',
        light ? 'border-cream/12 bg-cream/[0.03]' : 'border-espresso/10 bg-paper',
      )}
    >
      <LuQuote
        className={cn('h-7 w-7', light ? 'text-caramel' : 'text-caramel/70')}
        strokeWidth={1.2}
        aria-hidden="true"
      />
      <blockquote
        className={cn(
          'mt-5 flex-1 font-display text-[1.15rem] leading-[1.55] tracking-[-0.005em]',
          light ? 'text-cream/85' : 'text-espresso/85',
        )}
      >
        “{review.quote}”
      </blockquote>
      <footer
        className={cn(
          'mt-7 flex items-center justify-between gap-4 border-t pt-4',
          light ? 'border-cream/10' : 'border-espresso/10',
        )}
      >
        <span
          className={cn(
            'text-[0.58rem] font-semibold uppercase tracking-[0.22em]',
            light ? 'text-cream/45' : 'text-espresso/40',
          )}
        >
          {review.source} review
        </span>
        <span
          className={cn(
            'flex h-7 w-7 items-center justify-center rounded-full border font-display text-[0.8rem]',
            light ? 'border-cream/20 text-cream/60' : 'border-espresso/15 text-espresso/50',
          )}
          aria-hidden="true"
        >
          {review.source.charAt(0)}
        </span>
      </footer>
    </article>
  )
}
