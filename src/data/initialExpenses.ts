import type { Expense } from "../types"
import { dateKeyFromParts, getNow } from "../utils/dates"

function daysAgo(days: number) {
  const date = getNow()
  date.setDate(date.getDate() - days)
  return date
}

function expense(
  id: number,
  partial: Omit<Expense, "id" | "date" | "createdAt"> & {
    daysAgo: number
    hour: number
    minute: number
  },
): Expense {
  const when = daysAgo(partial.daysAgo)
  when.setHours(partial.hour, partial.minute, 0, 0)
  return {
    id,
    category: partial.category,
    title: partial.title,
    note: partial.note,
    amount: partial.amount,
    date: dateKeyFromParts(
      when.getFullYear(),
      when.getMonth(),
      when.getDate(),
    ),
    createdAt: when.toISOString(),
  }
}

export function buildInitialExpenses(): Expense[] {
  return [
    expense(1, {
      category: "alimentacion",
      title: "Mercado semanal",
      note: "Frutas, verduras y básicos",
      amount: 248000,
      daysAgo: 0,
      hour: 10,
      minute: 32,
    }),
    expense(2, {
      category: "suscripciones",
      title: "Plataforma de música",
      note: "Plan familiar mensual",
      amount: 34900,
      daysAgo: 1,
      hour: 8,
      minute: 15,
    }),
    expense(3, {
      category: "salidas",
      title: "Cena con amigos",
      note: "Cumpleaños de Dani",
      amount: 126000,
      daysAgo: 10,
      hour: 21,
      minute: 40,
    }),
    expense(4, {
      category: "celular",
      title: "Plan de celular",
      note: "Factura del mes",
      amount: 64900,
      daysAgo: 12,
      hour: 7,
      minute: 20,
    }),
    expense(5, {
      category: "gustos",
      title: "Café y libro",
      note: "Tarde de lectura en la librería del centro",
      amount: 78200,
      daysAgo: 14,
      hour: 16,
      minute: 25,
    }),
  ]
}
