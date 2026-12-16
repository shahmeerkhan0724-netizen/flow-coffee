import { business, formatDayHours, getOpenStatus } from '../data/businessInfo'

export default function HoursTable() {
  const status = getOpenStatus()

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-espresso/45">
          Opening Hours
        </h3>
        <span className="inline-flex items-center gap-2 rounded-full border border-espresso/15 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-espresso/60">
          <span
            className={`h-1.5 w-1.5 rounded-full ${status.isOpen ? 'bg-[#6f8f5a]' : 'bg-caramel-deep'}`}
            aria-hidden="true"
          />
          {status.label}
          <span className="font-normal text-espresso/35">· {status.detail}</span>
        </span>
      </div>

      <table className="mt-4 w-full border-collapse text-sm">
        <caption className="sr-only">
          Flow Specialty Coffee opening hours for each day of the week
        </caption>
        <tbody>
          {business.hours.days.map((day, index) => {
            const isToday = index === status.todayIndex
            return (
              <tr
                key={day.key}
                className={`border-b border-espresso/8 last:border-0 ${
                  isToday ? 'text-espresso' : 'text-espresso/50'
                }`}
              >
                <th scope="row" className="py-2.5 text-left font-medium">
                  <span className="flex items-center gap-2">
                    {day.label}
                    {isToday ? (
                      <span className="rounded-full bg-caramel/20 px-2 py-0.5 text-[0.48rem] font-semibold uppercase tracking-[0.14em] text-caramel-deep">
                        Today
                      </span>
                    ) : null}
                  </span>
                </th>
                <td className="py-2.5 text-right tabular-nums">{formatDayHours(day)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <p className="mt-3 text-[0.65rem] leading-relaxed text-espresso/35">{business.hours.note}</p>
    </div>
  )
}
