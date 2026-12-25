import type { Expense } from "../types"

const EXPENSES_KEY = "control-gastos:expenses"
const INCOMES_KEY = "control-gastos:month-incomes"
const SAVINGS_KEY = "control-gastos:savings"
const PROFILE_KEY = "control-gastos:profile"

export type StoredProfile = {
  name: string
  photo: string | null
}

const DEMO_EXPENSE_SIGNATURES = new Map<number, { title: string; amount: number }>([
  [1, { title: "Mercado semanal", amount: 248000 }],
  [2, { title: "Plataforma de música", amount: 34900 }],
  [3, { title: "Cena con amigos", amount: 126000 }],
  [4, { title: "Plan de celular", amount: 64900 }],
  [5, { title: "Café y libro", amount: 78200 }],
])

function isLegacyDemoExpense(item: Expense): boolean {
  const demo = DEMO_EXPENSE_SIGNATURES.get(item.id)
  return Boolean(demo && demo.title === item.title && demo.amount === item.amount)
}

export function loadExpenses(): Expense[] {
  try {
    const raw = localStorage.getItem(EXPENSES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Expense[]
    if (!Array.isArray(parsed)) return []
    const cleaned = parsed
      .filter((item) => !isLegacyDemoExpense(item))
      .map((item) => ({
        ...item,
        createdAt: item.createdAt ?? new Date(item.id).toISOString(),
      }))
    if (cleaned.length !== parsed.length) {
      saveExpenses(cleaned)
    }
    return cleaned
  } catch {
    return []
  }
}

export function saveExpenses(expenses: Expense[]) {
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses))
}

export function loadMonthIncomes(): Record<string, number> {
  try {
    const raw = localStorage.getItem(INCOMES_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, number>
    return parsed && typeof parsed === "object" ? parsed : {}
  } catch {
    return {}
  }
}

export function saveMonthIncomes(incomes: Record<string, number>) {
  localStorage.setItem(INCOMES_KEY, JSON.stringify(incomes))
}

export function loadSavings(): number {
  try {
    const raw = localStorage.getItem(SAVINGS_KEY)
    if (!raw) return 0
    const parsed = Number(raw)
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0
  } catch {
    return 0
  }
}

export function saveSavings(amount: number) {
  localStorage.setItem(SAVINGS_KEY, String(Math.max(0, amount)))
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
