export function formatPrice(price) {
  return `Rs. ${Number(price).toLocaleString('en-US')}`
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
