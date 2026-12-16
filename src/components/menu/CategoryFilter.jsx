import { cn } from '../../utils/format'

export default function CategoryFilter({ categories, active, onChange, counts }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0" role="group" aria-label="Filter menu by category">
      <button
        type="button"
        onClick={() => onChange('all')}
        aria-pressed={active === 'all'}
        className={cn('chip', active === 'all' && 'chip-active')}
      >
        All
        <span className={cn('text-[0.55rem]', active === 'all' ? 'text-cream/50' : 'text-espresso/30')}>
          {counts.all}
        </span>
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onChange(category.id)}
          aria-pressed={active === category.id}
          className={cn('chip', active === category.id && 'chip-active')}
        >
          {category.name}
          <span
            className={cn(
              'text-[0.55rem]',
              active === category.id ? 'text-cream/50' : 'text-espresso/30',
            )}
          >
            {counts[category.id]}
          </span>
        </button>
      ))}
    </div>
  )
}
