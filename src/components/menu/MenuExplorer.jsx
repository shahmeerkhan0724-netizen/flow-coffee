import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { LuSearch, LuX } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa6'
import CategoryFilter from './CategoryFilter'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'
import Button from '../Button'
import {
  categories,
  countByCategory,
  getCategoryById,
  getProductById,
  products,
} from '../../data/menuData'
import { business, whatsappMessages, whatsappLink } from '../../data/businessInfo'

const EASE = [0.22, 1, 0.36, 1]

export default function MenuExplorer() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const reduceMotion = useReducedMotion()

  const categoryParam = searchParams.get('category')
  const activeCategory = categories.some((category) => category.id === categoryParam)
    ? categoryParam
    : 'all'
  const itemParam = searchParams.get('item')
  const selectedProduct = itemParam ? getProductById(itemParam) : null

  function updateParams(updates) {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        Object.entries(updates).forEach(([key, value]) => {
          if (value === null || value === undefined) next.delete(key)
          else next.set(key, value)
        })
        return next
      },
      { replace: true },
    )
  }

  const counts = useMemo(() => {
    const result = { all: products.length }
    categories.forEach((category) => {
      result[category.id] = countByCategory(category.id)
    })
    return result
  }, [])

  const normalizedQuery = query.trim().toLowerCase()

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory
      if (!matchesCategory) return false
      if (!normalizedQuery) return true
      const categoryName = getCategoryById(product.category)?.name ?? ''
      return `${product.name} ${product.description} ${categoryName}`
        .toLowerCase()
        .includes(normalizedQuery)
    })
  }, [activeCategory, normalizedQuery])

  const grouped = activeCategory === 'all' && !normalizedQuery

  const sections = useMemo(() => {
    if (!grouped) return []
    return categories
      .map((category) => ({
        category,
        items: filtered.filter((product) => product.category === category.id),
      }))
      .filter((section) => section.items.length > 0)
  }, [filtered, grouped])

  const activeCategoryData = activeCategory === 'all' ? null : getCategoryById(activeCategory)

  function handleCategoryChange(categoryId) {
    updateParams({ category: categoryId === 'all' ? null : categoryId, item: null })
  }

  function openProduct(product) {
    updateParams({ item: product.id })
  }

  function closeProduct() {
    updateParams({ item: null })
  }

  function resetFilters() {
    setQuery('')
    updateParams({ category: null, item: null })
  }

  const cardVariants = {
    hidden: reduceMotion ? {} : { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  }

  const grid = (items, sectionKey) => (
    <motion.div
      key={sectionKey}
      initial={reduceMotion ? false : 'hidden'}
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.045 } } }}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {items.map((product) => (
        <motion.div key={product.id} variants={cardVariants} className="h-full">
          <ProductCard
            product={product}
            categoryName={getCategoryById(product.category)?.name}
            onOpen={openProduct}
          />
        </motion.div>
      ))}
    </motion.div>
  )

  return (
    <section className="bg-cream pb-20 md:pb-28" aria-labelledby="menu-list-heading">
      <div className="container-flow">
        <div className="flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between md:py-12">
          <div>
            <span className="eyebrow">The Full Menu</span>
            <h2
              id="menu-list-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.05] tracking-[-0.02em]"
            >
              Coffee, food &amp; something sweet.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-espresso/55">
              Browse by category or search for a favourite. Prices are in Pakistani Rupees and the
              typical spend is {business.priceRange.short} per person.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href={whatsappLink(whatsappMessages.menu)}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlineDark"
              size="sm"
            >
              <FaWhatsapp className="h-4 w-4" />
              Menu Enquiry
            </Button>
            <Button to="/contact#visit" variant="dark" size="sm">
              Visit Flow
            </Button>
          </div>
        </div>

        <div className="sticky top-[3.75rem] z-30 -mx-5 border-y border-espresso/10 bg-cream/95 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-xs">
                <label htmlFor="menu-search" className="sr-only">
                  Search the menu
                </label>
                <LuSearch
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/35"
                  aria-hidden="true"
                />
                <input
                  id="menu-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search the menu…"
                  className="w-full rounded-full border border-espresso/15 bg-paper py-3 pl-11 pr-11 text-sm text-espresso placeholder:text-espresso/35 focus:border-caramel focus:outline-none focus:ring-1 focus:ring-caramel/40 [&::-webkit-search-cancel-button]:hidden"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-espresso/45 transition-colors hover:bg-beige/70 hover:text-espresso"
                  >
                    <LuX className="h-3.5 w-3.5" />
                  </button>
                ) : null}
              </div>

              <p
                className="text-[0.6rem] uppercase tracking-[0.2em] text-espresso/40"
                aria-live="polite"
              >
                {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
                {normalizedQuery ? ` for “${query.trim()}”` : ''}
              </p>
            </div>

            <CategoryFilter
              categories={categories}
              active={activeCategory}
              onChange={handleCategoryChange}
              counts={counts}
            />
          </div>
        </div>

        <div className="pt-10">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-dashed border-espresso/20 px-6 py-20 text-center">
              <LuSearch className="h-7 w-7 text-espresso/25" aria-hidden="true" />
              <h3 className="mt-5 text-2xl">Nothing matches that search.</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-espresso/50">
                Try a different word, or browse the full menu by category.
              </p>
              <Button onClick={resetFilters} variant="dark" size="sm" className="mt-6">
                Clear filters
              </Button>
            </div>
          ) : grouped ? (
            <div className="space-y-16">
              {sections.map((section, index) => (
                <div key={section.category.id}>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-espresso/10 pb-4">
                    <div>
                      <span className="text-[0.55rem] uppercase tracking-[0.24em] text-caramel-deep">
                        {String(index + 1).padStart(2, '0')} · {section.items.length}{' '}
                        {section.items.length === 1 ? 'item' : 'items'}
                      </span>
                      <h3 className="mt-2 text-[1.7rem] leading-tight tracking-[-0.01em]">
                        {section.category.name}
                      </h3>
                      <p className="mt-1 text-[0.8rem] text-espresso/45">
                        {section.category.blurb}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCategoryChange(section.category.id)}
                      className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-espresso/45 underline-offset-4 transition-colors hover:text-espresso hover:underline"
                    >
                      View only this category
                    </button>
                  </div>
                  {grid(section.items, section.category.id)}
                </div>
              ))}
            </div>
          ) : (
            <div>
              {activeCategoryData ? (
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-espresso/10 pb-4">
                  <div>
                    <h3 className="text-[1.7rem] leading-tight tracking-[-0.01em]">
                      {activeCategoryData.name}
                    </h3>
                    <p className="mt-1 text-[0.8rem] text-espresso/45">
                      {activeCategoryData.blurb}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('all')}
                    className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-espresso/45 underline-offset-4 transition-colors hover:text-espresso hover:underline"
                  >
                    Show all categories
                  </button>
                </div>
              ) : null}
              {grid(filtered, `results-${activeCategory}`)}
            </div>
          )}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-espresso/10 pt-6 text-[0.65rem] leading-relaxed text-espresso/35 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl">
            Prices are in Pakistani Rupees and may change. Images are representative of our menu.
            Please confirm availability and pricing with the cafe.
          </p>
          <a
            href={whatsappLink(whatsappMessages.menu)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 uppercase tracking-[0.18em] text-espresso/55 transition-colors hover:text-espresso"
          >
            <FaWhatsapp className="h-4 w-4" />
            Ask about the menu
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selectedProduct ? (
          <ProductModal product={selectedProduct} onClose={closeProduct} />
        ) : null}
      </AnimatePresence>
    </section>
  )
}
