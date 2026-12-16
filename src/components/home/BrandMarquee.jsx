const items = [
  'Specialty Coffee',
  'All-Day Breakfast',
  'Freshly Baked',
  'Handcrafted Drinks',
  'Outdoor Seating',
  'G-9/2 · Islamabad',
]

export default function BrandMarquee() {
  return (
    <div className="marquee overflow-hidden border-y border-espresso/10 bg-beige/45">
      <div className="marquee-track flex w-max items-center py-4">
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-8 whitespace-nowrap px-4 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-espresso/55"
          >
            {item}
            <span className="h-1 w-1 rounded-full bg-caramel" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}
