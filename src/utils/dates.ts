import type { ViewDate } from "../types"

export function getNow() {
  return new Date()
}

export function currentViewDate(): ViewDate {
  const now = getNow()
  return { year: now.getFullYear(), month: now.getMonth() }
}

export function dateKeyFromParts(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

export function monthKeyFromView(view: ViewDate) {
  return `${view.year}-${String(view.month + 1).padStart(2, "0")}`
}

export function viewFromMonthKey(key: string): ViewDate {
  const [year, month] = key.split("-").map(Number)
  return { year, month: month - 1 }
}

export function parseDateKey(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number)
  return { year, month: month - 1, day }
}

export function isSameMonth(dateKey: string, view: ViewDate) {
  const parsed = parseDateKey(dateKey)
  return parsed.year === view.year && parsed.month === view.month
}

export function getMonthGrid(view: ViewDate) {
  const firstDay = new Date(view.year, view.month, 1)
  const days = new Date(view.year, view.month + 1, 0).getDate()
  const rawLabel = new Intl.DateTimeFormat("es-CO", {
    month: "long",
    year: "numeric",
  }).format(firstDay)
  return {
    label: rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1),
    days,
    startsOn: firstDay.getDay(),
    monthKey: monthKeyFromView(view),
  }
}

export function formatExpenseDate(dateKey: string) {
  const parsed = parseDateKey(dateKey)
  const date = new Date(parsed.year, parsed.month, parsed.day)
  const today = getNow()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const sameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()

  if (sameDay(date, today)) return "Hoy"
  if (sameDay(date, yesterday)) return "Ayer"

  const monthShort = new Intl.DateTimeFormat("es-CO", {
    month: "short",
  }).format(date)
  return `${parsed.day} ${monthShort.replace(".", "")}`
}

export function formatDateTime(iso: string) {
  const date = new Date(iso)
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(date)
}

export function clampDayInMonth(view: ViewDate, day: number) {
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()
  return Math.min(Math.max(day, 1), daysInMonth)
}

export function isTodayInView(view: ViewDate, day: number) {
  const now = getNow()
  return (
    view.year === now.getFullYear() &&
    view.month === now.getMonth() &&
    day === now.getDate()
  )
}

export function todayDateKey() {
  const now = getNow()
  return dateKeyFromParts(now.getFullYear(), now.getMonth(), now.getDate())
}
