export type IconName =
  | "arrow-left"
  | "arrow-right"
  | "calendar"
  | "camera"
  | "cart"
  | "check"
  | "chevron"
  | "close"
  | "coffee"
  | "edit"
  | "home"
  | "more"
  | "phone"
  | "pie"
  | "piggy"
  | "plus"
  | "receipt"
  | "search"
  | "sparkles"
  | "subscriptions"
  | "transfer"
  | "trash"
  | "wallet"

export type Category = {
  id: string
  name: string
  icon: IconName
  color: string
  softColor: string
  budget: number
}

export type Expense = {
  id: number
  category: string
  title: string
  note: string
  amount: number
  /** Día del gasto (YYYY-MM-DD) */
  date: string
  /** Momento exacto del registro (ISO 8601) */
  createdAt: string
}

export type ViewDate = {
  year: number
  month: number
}

export type MonthSummary = {
  key: string
  label: string
  spent: number
  income: number
}

export type PieSlice = {
  id: string
  label: string
  value: number
  color: string
}
