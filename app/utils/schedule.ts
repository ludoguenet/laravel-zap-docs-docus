export interface Period {
  start: number // minutes from midnight
  end: number
}

export interface BookableSlot extends Period {
  available: boolean
}

export const toTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

/** Same algorithm as HasSchedules::getBookableSlots(): step by duration + buffer, then test for overlaps. */
export function bookableSlots(availability: Period[], busy: Period[], duration: number, buffer: number): BookableSlot[] {
  return availability.flatMap((period) => {
    const slots: BookableSlot[] = []
    for (let start = period.start; start + duration <= period.end; start += duration + buffer) {
      const end = start + duration
      slots.push({ start, end, available: !busy.some(b => start < b.end && end > b.start) })
    }
    return slots
  })
}

export type Rule = 'daily' | 'weekly' | 'weeklyOdd' | 'weeklyEven' | 'everyWeeks' | 'monthly' | 'ordinal'

export interface RuleOptions {
  rule: Rule
  weekdays?: number[] // 0 = Sunday, as in Carbon
  every?: number // weeks, or months for 'monthly'
  daysOfMonth?: number[]
  startMonth?: number
  ordinal?: number // 1–4, 5 = last
  anchor?: string // Y-m-d, first occurrence week
}

const DAY = 86_400_000

const mondayOf = (date: Date) => new Date(date.getTime() - ((date.getUTCDay() + 6) % 7) * DAY)

function isoWeek(date: Date) {
  const thursday = new Date(mondayOf(date).getTime() + 3 * DAY)
  const firstThursday = new Date(mondayOf(new Date(Date.UTC(thursday.getUTCFullYear(), 0, 4))).getTime() + 3 * DAY)
  return 1 + Math.round((thursday.getTime() - firstThursday.getTime()) / (7 * DAY))
}

/** Dates are UTC midnight so results never depend on the visitor's time zone. */
export function occursOn(date: Date, o: RuleOptions): boolean {
  const onWeekday = (o.weekdays ?? []).includes(date.getUTCDay())
  const day = date.getUTCDate()

  switch (o.rule) {
    case 'daily':
      return true
    case 'weekly':
      return onWeekday
    case 'weeklyOdd':
      return onWeekday && isoWeek(date) % 2 === 1
    case 'weeklyEven':
      return onWeekday && isoWeek(date) % 2 === 0
    case 'everyWeeks': {
      const anchor = new Date(`${o.anchor}T00:00:00Z`)
      const weeks = Math.round((mondayOf(date).getTime() - mondayOf(anchor).getTime()) / (7 * DAY))
      return onWeekday && date >= anchor && weeks % (o.every ?? 2) === 0
    }
    case 'monthly': {
      const months = date.getUTCMonth() + 1 - (o.startMonth ?? 1)
      return months >= 0 && months % (o.every ?? 1) === 0 && (o.daysOfMonth ?? []).includes(day)
    }
    case 'ordinal': {
      const inMonth = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate()
      return onWeekday && (o.ordinal === 5 ? day + 7 > inMonth : Math.ceil(day / 7) === o.ordinal)
    }
  }
}
