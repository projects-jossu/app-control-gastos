import type { Expense } from "../types"
import { buildInitialExpenses } from "../data/initialExpenses"
import { monthKeyFromView, currentViewDate } from "./dates"

const EXPENSES_KEY = "control-gastos:expenses"
const INCOMES_KEY = "control-gastos:month-incomes"
const PROFILE_KEY = "control-gastos:profile"

export type StoredProfile = {
  name: string
  photo: string | null
}

export function loadExpenses(): Expense[] {
  try {
    const raw = localStorage.getItem(EXPENSES_KEY)
    if (!raw) return buildInitialExpenses()
    const parsed = JSON.parse(raw) as Expense[]
    if (!Array.isArray(parsed)) return buildInitialExpenses()
    return parsed.map((item) => ({
      ...item,
      createdAt: item.createdAt ?? new Date(item.id).toISOString(),
    }))
  } catch {
    return buildInitialExpenses()
  }
}

export function saveExpenses(expenses: Expense[]) {
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses))
}

export function loadMonthIncomes(): Record<string, number> {
  try {
    const raw = localStorage.getItem(INCOMES_KEY)
    if (!raw) {
      const key = monthKeyFromView(currentViewDate())
      return { [key]: 2400000 }
    }
    const parsed = JSON.parse(raw) as Record<string, number>
    return parsed && typeof parsed === "object" ? parsed : {}
  } catch {
    return {}
  }
}

export function saveMonthIncomes(incomes: Record<string, number>) {
  localStorage.setItem(INCOMES_KEY, JSON.stringify(incomes))
}

export function loadProfile(): StoredProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return { name: "Camila", photo: null }
    const parsed = JSON.parse(raw) as Partial<StoredProfile>
    return {
      name:
        typeof parsed.name === "string" && parsed.name.trim()
          ? parsed.name.trim()
          : "Camila",
      photo: typeof parsed.photo === "string" ? parsed.photo : null,
    }
  } catch {
    return { name: "Camila", photo: null }
  }
}

export function saveProfile(profile: StoredProfile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
  } catch {
    // Si la foto supera la cuota de localStorage, guardamos al menos el nombre.
    try {
      localStorage.setItem(
        PROFILE_KEY,
        JSON.stringify({ name: profile.name, photo: null }),
      )
    } catch {
      // Ignorar si el almacenamiento está bloqueado.
    }
  }
}
