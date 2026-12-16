import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * Resets scroll on navigation and resolves deep links to in-page anchors.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const target = document.getElementById(id)
      if (target) {
        const timer = window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 80)
        return () => window.clearTimeout(timer)
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash])

  return null
}
