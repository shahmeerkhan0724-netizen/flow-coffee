import { useEffect } from 'react'

const SITE_NAME = 'Flow Specialty Coffee'
const DEFAULT_DESCRIPTION =
  'Specialty coffee, handcrafted drinks, breakfast, sandwiches and desserts in G-9/2, New Blue Area, Islamabad.'

function upsertMeta(attribute, key, content) {
  if (!content) return
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let tag = document.head.querySelector(`link[rel="${rel}"]`)
  if (!tag) {
    tag = document.createElement('link')
    tag.setAttribute('rel', rel)
    document.head.appendChild(tag)
  }
  tag.setAttribute('href', href)
}

/**
 * Keeps page titles, descriptions, Open Graph tags and the canonical URL in
 * sync with the active route.
 */
export default function useSeo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '',
  image = '/images/og-flow.webp',
  type = 'website',
}) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Specialty Coffee in Islamabad`
    const origin = window.location.origin
    const url = `${origin}${path}`
    const absoluteImage = image.startsWith('http') ? image : `${origin}${image}`

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', absoluteImage)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', absoluteImage)
    upsertLink('canonical', url)
  }, [title, description, path, image, type])
}
