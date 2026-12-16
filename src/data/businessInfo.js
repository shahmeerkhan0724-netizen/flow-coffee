/**
 * CENTRAL BUSINESS CONFIGURATION
 * -----------------------------------------------------------------------------
 * Everything the site displays about the business lives here. Update opening
 * hours, phone numbers, ratings or the map link in this single file and the
 * entire website follows.
 *
 * Opening hours: the Google listing currently shows a 12:00 AM close. Verify
 * the daily opening time with the business before publishing any changes.
 */

const phoneDisplay = '+92 325 2085555'
const phoneRaw = '+923252085555'
const whatsappRaw = '923252085555'

const mapsLink = 'https://maps.app.goo.gl/BzhXrnQheYuaSkQa9'
const mapQuery = 'Flow Specialty Coffee, The Allegiance, New Blue Area, G-9/2, Islamabad, Pakistan'

export const business = {
  name: 'Flow Specialty Coffee',
  shortName: 'Flow',
  category: 'Specialty Coffee Shop',
  tagline: 'Good Coffee. Beautiful Moments.',
  description:
    'A specialty coffee shop in New Blue Area, Islamabad — handcrafted coffee, freshly prepared food, and a warm, design-led space to slow down in.',
  phone: {
    display: phoneDisplay,
    raw: phoneRaw,
    href: `tel:${phoneRaw}`,
  },
  whatsapp: {
    display: phoneDisplay,
    raw: whatsappRaw,
    href: `https://wa.me/${whatsappRaw}`,
  },
  address: {
    line1: 'M2VG+HH3, The Allegiance',
    line2: 'New Blue Area, G-9/2',
    city: 'Islamabad',
    country: 'Pakistan',
    full: 'M2VG+HH3, The Allegiance, New Blue Area, G-9/2, Islamabad, Pakistan.',
  },
  map: {
    link: mapsLink,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`,
    embed: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&output=embed`,
  },
  priceRange: {
    label: 'Rs. 1,000 – Rs. 2,000 per person',
    short: 'Rs. 1,000 – 2,000',
  },
  ratings: {
    google: {
      source: 'Google',
      value: 4.2,
      count: 308,
      countLabel: '308 reviews',
      url: mapsLink,
    },
    foodpanda: {
      source: 'Foodpanda',
      value: 4.9,
      count: 500,
      countLabel: '500+ ratings',
      url: null,
    },
  },
  services: [
    'Dine-in',
    'Takeaway',
    'Delivery',
    'Outdoor seating',
    'Breakfast',
    'Specialty coffee',
    'Desserts',
    'Sandwiches & salads',
  ],
  atmosphere: [
    'Cosy',
    'Casual',
    'Trendy',
    'Upscale',
    'Laptop friendly',
    'Good for groups',
  ],
  /**
   * One source of truth for opening hours. `close` may be "24:00" for midnight.
   * Times are 24-hour strings in Pakistan Standard Time (Asia/Karachi).
   */
  hours: {
    timezone: 'Asia/Karachi',
    note: 'Kitchen timings may vary. Please call ahead on public holidays.',
    days: [
      { key: 'mon', label: 'Monday', short: 'Mon', open: '09:00', close: '24:00' },
      { key: 'tue', label: 'Tuesday', short: 'Tue', open: '09:00', close: '24:00' },
      { key: 'wed', label: 'Wednesday', short: 'Wed', open: '09:00', close: '24:00' },
      { key: 'thu', label: 'Thursday', short: 'Thu', open: '09:00', close: '24:00' },
      { key: 'fri', label: 'Friday', short: 'Fri', open: '09:00', close: '24:00' },
      { key: 'sat', label: 'Saturday', short: 'Sat', open: '09:00', close: '24:00' },
      { key: 'sun', label: 'Sunday', short: 'Sun', open: '09:00', close: '24:00' },
    ],
  },
  /**
   * Only verified business profiles belong here. No social links are listed
   * until the official accounts are confirmed.
   */
  socialLinks: [],
}

export const whatsappMessages = {
  general: 'Hello Flow Specialty Coffee! I would like to know more about your menu.',
  visit: 'Hello! I would like to enquire about visiting Flow Specialty Coffee.',
  menu: 'Hello Flow Specialty Coffee! I would like to know more about your menu.',
  reservation:
    'Hello Flow Specialty Coffee! I would like to enquire about reserving a table. Is there availability?',
  contact: 'Hello Flow Specialty Coffee! I have a question for your team.',
  directions: 'Hello Flow Specialty Coffee! Could you share directions to the cafe?',
}

export function whatsappLink(message = whatsappMessages.general) {
  return `${business.whatsapp.href}?text=${encodeURIComponent(message)}`
}

export function productWhatsappLink(productName) {
  return whatsappLink(
    `Hello Flow Specialty Coffee! I would like to know more about the ${productName} on your menu.`,
  )
}

function minutesFromTime(value) {
  if (value === '24:00') return 24 * 60
  const [hours, minutes] = value.split(':').map(Number)
  return hours * 60 + minutes
}

export function formatTime(value) {
  if (value === '24:00') return '12:00 AM'
  const [hours, minutes] = value.split(':').map(Number)
  const suffix = hours >= 12 ? 'PM' : 'AM'
  const displayHour = hours % 12 === 0 ? 12 : hours % 12
  return `${displayHour}:${String(minutes).padStart(2, '0')} ${suffix}`
}

export function formatDayHours(day) {
  return `${formatTime(day.open)} – ${formatTime(day.close)}`
}

export function dailyHoursLabel() {
  const { days } = business.hours
  const first = formatDayHours(days[0])
  const uniform = days.every((day) => formatDayHours(day) === first)
  return uniform ? `Daily · ${first}` : 'See daily hours'
}

function karachiNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: business.hours.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date)

  const get = (type) => parts.find((part) => part.type === type)?.value
  const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
  return {
    dayIndex: weekdayMap[get('weekday')] ?? 0,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  }
}

export function getOpenStatus(date = new Date()) {
  const { dayIndex, minutes } = karachiNow(date)
  // business.hours.days is ordered Monday → Sunday
  const mondayFirstIndex = (dayIndex + 6) % 7
  const today = business.hours.days[mondayFirstIndex]

  const open = minutesFromTime(today.open)
  const close = minutesFromTime(today.close)
  const isOpen = close > open ? minutes >= open && minutes < close : minutes >= open || minutes < close

  return {
    isOpen,
    today,
    todayIndex: mondayFirstIndex,
    label: isOpen ? 'Open now' : 'Closed now',
    detail: isOpen
      ? `Closes at ${formatTime(today.close)}`
      : `Opens at ${formatTime(today.open)}`,
  }
}
