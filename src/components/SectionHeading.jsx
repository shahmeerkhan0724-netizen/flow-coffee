import { cn } from '../utils/format'
import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  action,
  className,
  titleClassName,
  titleId,
}) {
  const centered = align === 'center'

  return (
    <Reveal
      className={cn(
        'flex flex-col gap-6',
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-2xl', centered && 'mx-auto flex flex-col items-center')}>
        {eyebrow ? (
          <span className={cn('eyebrow', light && 'eyebrow-light')}>{eyebrow}</span>
        ) : null}
        <h2
          id={titleId}
          className={cn(
            'mt-5 text-[clamp(2.1rem,4.6vw,3.75rem)] leading-[1.03] tracking-[-0.015em]',
            light ? 'text-cream' : 'text-espresso',
            titleClassName,
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              'mt-5 text-[0.98rem] leading-[1.8]',
              light ? 'text-cream/65' : 'text-espresso/65',
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </Reveal>
  )
}
