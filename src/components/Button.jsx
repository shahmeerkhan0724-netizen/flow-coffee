import { Link } from 'react-router'
import { cn } from '../utils/format'

const variants = {
  light: 'btn-light',
  dark: 'btn-dark',
  caramel: 'btn-caramel',
  outlineLight: 'btn-outline-light',
  outlineDark: 'btn-outline-dark',
  ghost: 'text-espresso hover:text-caramel-deep',
}

/**
 * Shared button. Renders a router link when `to` is supplied, an anchor when
 * `href` is supplied, and a native button otherwise.
 */
export default function Button({
  to,
  href,
  variant = 'dark',
  size,
  className,
  children,
  ...props
}) {
  const classes = cn('btn', variants[variant] ?? variants.dark, size === 'sm' && 'btn-sm', className)

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
