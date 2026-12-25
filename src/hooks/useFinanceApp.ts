import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react"
import { categories, recurringPayments } from "../data/categories"
import type { Expense, MonthSummary, PieSlice, ViewDate } from "../types"
import {
  currentViewDate,
  dateKeyFromParts,
  formatExpenseDate,
  getMonthGrid,
  getNow,
  isSameMonth,
  isTodayInView,
  parseDateKey,
  todayDateKey,
  viewFromMonthKey,
} from "../utils/dates"
import { money } from "../utils/money"
import {
  loadExpenses,
  loadMonthIncomes,
  loadProfile,
  loadSavings,
  saveExpenses,
  saveMonthIncomes,
  saveProfile as persistProfile,
  saveSavings,
} from "../utils/storage"

export function useFinanceApp() {
  const [expenses, setExpenses] = useState<Expense[]>(() => loadExpenses())
  const [monthIncomes, setMonthIncomes] = useState<Record<string, number>>(
    () => loadMonthIncomes(),
  )
  const [savingsBalance, setSavingsBalance] = useState<number>(() =>
    loadSavings(),
  )
  const [isSavingsModalOpen, setIsSavingsModalOpen] = useState(false)
  const [savingsModalMode, setSavingsModalMode] = useState<
    "add" | "set" | "transfer"
  >("add")
  const [savingsAmount, setSavingsAmount] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [isAddingIncome, setIsAddingIncome] = useState(false)
  const [incomeModalMode, setIncomeModalMode] = useState<"add" | "set">("add")
  const [incomeAmount, setIncomeAmount] = useState("")
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const initialProfile = useMemo(() => loadProfile(), [])
  const [profileName, setProfileName] = useState(initialProfile.name)
  const [profilePhoto, setProfilePhoto] = useState<string | null>(
    initialProfile.photo,
  )
  const [draftName, setDraftName] = useState(initialProfile.name)
  const [draftPhoto, setDraftPhoto] = useState<string | null>(
    initialProfile.photo,
  )
  const [showCalendar, setShowCalendar] = useState(false)
  const [showCategoryBrowser, setShowCategoryBrowser] = useState(false)
  const [browsedCategory, setBrowsedCategory] = useState<string | null>(null)
  const [viewDate, setViewDate] = useState<ViewDate>(() => currentViewDate())
  const [selectedDay, setSelectedDay] = useState(() => getNow().getDate())
  const [activeTab, setActiveTab] = useState("Inicio")
  const [movementFilter, setMovementFilter] = useState("todas")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("alimentacion")
  const [title, setTitle] = useState("")
  const [note, setNote] = useState("")
  const [amount, setAmount] = useState("")
  const [expenseDate, setExpenseDate] = useState(() => todayDateKey())
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [detailExpense, setDetailExpense] = useState<Expense | null>(null)

  useEffect(() => {
    saveExpenses(expenses)
  }, [expenses])

  useEffect(() => {
    saveMonthIncomes(monthIncomes)
  }, [monthIncomes])

  useEffect(() => {
    saveSavings(savingsBalance)
  }, [savingsBalance])

  useEffect(() => {
    persistProfile({ name: profileName, photo: profilePhoto })
  }, [profileName, profilePhoto])

  const visibleMonth = useMemo(() => getMonthGrid(viewDate), [viewDate])
  const monthKey = visibleMonth.monthKey
  const monthlyIncome = monthIncomes[monthKey] ?? 0

  const monthExpenses = useMemo(
    () => expenses.filter((expense) => isSameMonth(expense.date, viewDate)),
    [expenses, viewDate],
  )

  const totalSpent = useMemo(
    () => monthExpenses.reduce((sum, expense) => sum + expense.amount, 0),
    [monthExpenses],
  )

  const available = monthlyIncome - totalSpent
  const progress =
    monthlyIncome > 0 ? Math.min((totalSpent / monthlyIncome) * 100, 100) : 0

  const eventsByDay = useMemo(() => {
    const map: Record<number, string[]> = {}
    for (const expense of monthExpenses) {
      const { day } = parseDateKey(expense.date)
      if (!map[day]) map[day] = []
      if (!map[day].includes(expense.category)) map[day].push(expense.category)
    }
    return map
  }, [monthExpenses])

  const selectedDayExpenses = useMemo(() => {
    const key = dateKeyFromParts(viewDate.year, viewDate.month, selectedDay)
    return monthExpenses.filter((expense) => expense.date === key)
  }, [monthExpenses, viewDate, selectedDay])

  const selectedDayTotal = useMemo(
    () => selectedDayExpenses.reduce((sum, expense) => sum + expense.amount, 0),
    [selectedDayExpenses],
  )

  const upcomingInMonth = useMemo(
    () =>
      recurringPayments.filter(
        (payment) =>
          payment.day > selectedDay && payment.day <= visibleMonth.days,
      ),
    [selectedDay, visibleMonth.days],
  )

  const filteredExpenses = useMemo(
    () =>
      movementFilter === "todas"
        ? monthExpenses
        : monthExpenses.filter((expense) => expense.category === movementFilter),
    [monthExpenses, movementFilter],
  )

  const filteredTotal = useMemo(
    () => filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0),
    [filteredExpenses],
  )

  const activeFilter = categories.find(
    (category) => category.id === movementFilter,
  )

  const activeBrowsedCategory = categories.find(
    (category) => category.id === browsedCategory,
  )

  const browsedExpenses = browsedCategory
    ? monthExpenses.filter((expense) => expense.category === browsedCategory)
    : []

  const categoryTotals = useMemo(
    () =>
      categories.reduce<Record<string, number>>((totals, category) => {
        totals[category.id] = monthExpenses
          .filter((expense) => expense.category === category.id)
          .reduce((sum, expense) => sum + expense.amount, 0)
        return totals
      }, {}),
    [monthExpenses],
  )

  const pieSlices = useMemo<PieSlice[]>(
    () =>
      categories.map((category) => ({
        id: category.id,
        label: category.name,
        value: categoryTotals[category.id] ?? 0,
        color: category.color,
      })),
    [categoryTotals],
  )

  const monthSummaries = useMemo<MonthSummary[]>(() => {
    const keys = new Set<string>()
    for (const expense of expenses) keys.add(expense.date.slice(0, 7))
    for (const key of Object.keys(monthIncomes)) keys.add(key)

    return Array.from(keys)
      .sort((a, b) => b.localeCompare(a))
      .map((key) => {
        const view = viewFromMonthKey(key)
        const spent = expenses
          .filter((expense) => isSameMonth(expense.date, view))
          .reduce((sum, expense) => sum + expense.amount, 0)
        return {
          key,
          label: getMonthGrid(view).label,
          spent,
          income: monthIncomes[key] ?? 0,
        }
      })
  }, [expenses, monthIncomes])

  const addExpense = (event: FormEvent) => {
    event.preventDefault()
    const numericAmount = Number(amount)
    if (!title.trim() || !numericAmount || numericAmount <= 0 || !expenseDate) return

    const now = getNow()
    if (editingExpense) {
      setExpenses((current) =>
        current.map((expense) =>
          expense.id === editingExpense.id
            ? {
                ...expense,
                category: selectedCategory,
                title: title.trim(),
                note: note.trim() || "Sin descripción",
                amount: numericAmount,
                date: expenseDate,
              }
            : expense,
        ),
      )
    } else {
      setExpenses((current) => [
        {
          id: Date.now(),
          category: selectedCategory,
          title: title.trim(),
          note: note.trim() || "Sin descripción",
          amount: numericAmount,
          date: expenseDate,
          createdAt: now.toISOString(),
        },
        ...current,
      ])
    }
    setTitle("")
    setNote("")
    setAmount("")
    setExpenseDate(todayDateKey())
    setEditingExpense(null)
    setIsAdding(false)
  }

  const openAddExpense = () => {
    setEditingExpense(null)
    setTitle("")
    setNote("")
    setAmount("")
    setExpenseDate(todayDateKey())
    setIsAdding(true)
  }

  const closeExpenseModal = () => {
    setIsAdding(false)
    setEditingExpense(null)
  }

  const editExpense = (expense: Expense) => {
    setEditingExpense(expense)
    setSelectedCategory(expense.category)
    setTitle(expense.title)
    setNote(expense.note)
    setAmount(String(expense.amount))
    setExpenseDate(expense.date)
    setDetailExpense(null)
    setIsAdding(true)
  }

  const deleteExpense = (expenseId: number) => {
    setExpenses((current) => current.filter((expense) => expense.id !== expenseId))
    setDetailExpense(null)
  }

  const openAddIncome = () => {
    setIncomeModalMode("add")
    setIncomeAmount("")
    setIsAddingIncome(true)
  }

  const openEditIncome = () => {
    setIncomeModalMode("set")
    setIncomeAmount(String(monthlyIncome))
    setIsAddingIncome(true)
  }

  const addIncome = (event: FormEvent) => {
    event.preventDefault()
    if (incomeAmount.trim() === "") return
    const numericAmount = Number(incomeAmount)
    if (!Number.isFinite(numericAmount)) return

    if (incomeModalMode === "add") {
      if (numericAmount <= 0) return
      setMonthIncomes((current) => ({
        ...current,
        [monthKey]: (current[monthKey] ?? 0) + numericAmount,
      }))
    } else {
      if (numericAmount < 0) return
      setMonthIncomes((current) => ({
        ...current,
        [monthKey]: numericAmount,
      }))
    }
    setIncomeAmount("")
    setIsAddingIncome(false)
  }

  const resetMonthIncome = () => {
    setMonthIncomes((current) => ({
      ...current,
      [monthKey]: 0,
    }))
    setIncomeAmount("")
    setIsAddingIncome(false)
  }

  const openAddSavings = () => {
    setSavingsModalMode("add")
    setSavingsAmount("")
    setIsSavingsModalOpen(true)
  }

  const openEditSavings = () => {
    setSavingsModalMode("set")
    setSavingsAmount(String(savingsBalance))
    setIsSavingsModalOpen(true)
  }

  const openTransferSavings = () => {
    setSavingsModalMode("transfer")
    setSavingsAmount("")
    setIsSavingsModalOpen(true)
  }

  const submitSavingsModal = (event: FormEvent) => {
    event.preventDefault()
    if (savingsAmount.trim() === "") return
    const numericAmount = Number(savingsAmount)
    if (!Number.isFinite(numericAmount)) return

    if (savingsModalMode === "add") {
      if (numericAmount <= 0) return
      setSavingsBalance((current) => current + numericAmount)
    } else if (savingsModalMode === "set") {
      if (numericAmount < 0) return
      setSavingsBalance(numericAmount)
    } else {
      if (numericAmount <= 0 || numericAmount > savingsBalance) return
      setSavingsBalance((current) => Math.max(0, current - numericAmount))
      setMonthIncomes((current) => ({
        ...current,
        [monthKey]: (current[monthKey] ?? 0) + numericAmount,
      }))
    }
    setSavingsAmount("")
    setIsSavingsModalOpen(false)
  }

  const transferAllSavings = () => {
    if (savingsBalance <= 0) return
    const amountToMove = savingsBalance
    setSavingsBalance(0)
    setMonthIncomes((current) => ({
      ...current,
      [monthKey]: (current[monthKey] ?? 0) + amountToMove,
    }))
    setSavingsAmount("")
    setIsSavingsModalOpen(false)
  }

  const resetSavings = () => {
    setSavingsBalance(0)
    setSavingsAmount("")
    setIsSavingsModalOpen(false)
  }

  const clearAllFinanceData = () => {
    setExpenses([])
    setMonthIncomes({})
    setSavingsBalance(0)
    setDetailExpense(null)
    setEditingExpense(null)
    setIsAdding(false)
    setIsAddingIncome(false)
    setIsSavingsModalOpen(false)
  }

  const changeViewMonth = (direction: number) => {
    setViewDate((current) => {
      const next = new Date(current.year, current.month + direction, 1)
      return { year: next.getFullYear(), month: next.getMonth() }
    })
    setSelectedDay(1)
  }

  const goToCurrentMonth = () => {
    const now = currentViewDate()
    setViewDate(now)
    setSelectedDay(getNow().getDate())
  }

  const openCalendar = () => {
    if (
      viewDate.year === getNow().getFullYear() &&
      viewDate.month === getNow().getMonth()
    ) {
      setSelectedDay(getNow().getDate())
    }
    setShowCalendar(true)
  }

  const profileInitials =
    profileName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "TÚ"

  const openProfile = () => {
    setDraftName(profileName)
    setDraftPhoto(profilePhoto)
    setIsEditingProfile(true)
  }

  const selectProfilePhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") setDraftPhoto(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const saveProfile = (event: FormEvent) => {
    event.preventDefault()
    const nextName = draftName.trim()
    if (!nextName) return

    setProfileName(nextName)
    setProfilePhoto(draftPhoto)
    setIsEditingProfile(false)
  }

  const resetOverlays = () => {
    setShowCalendar(false)
    setShowCategoryBrowser(false)
    setBrowsedCategory(null)
    setIsFilterOpen(false)
    setDetailExpense(null)
  }

  return {
    expenses,
    monthIncomes,
    savingsBalance,
    isSavingsModalOpen,
    setIsSavingsModalOpen,
    savingsModalMode,
    setSavingsModalMode,
    savingsAmount,
    setSavingsAmount,
    isAdding,
    setIsAdding,
    isAddingIncome,
    setIsAddingIncome,
    incomeModalMode,
    setIncomeModalMode,
    incomeAmount,
    setIncomeAmount,
    isEditingProfile,
    setIsEditingProfile,
    profileName,
    profilePhoto,
    draftName,
    setDraftName,
    draftPhoto,
    showCalendar,
    setShowCalendar,
    showCategoryBrowser,
    setShowCategoryBrowser,
    browsedCategory,
    setBrowsedCategory,
    viewDate,
    selectedDay,
    setSelectedDay,
    activeTab,
    setActiveTab,
    movementFilter,
    setMovementFilter,
    isFilterOpen,
    setIsFilterOpen,
    selectedCategory,
    setSelectedCategory,
    title,
    setTitle,
    note,
    setNote,
    amount,
    setAmount,
    expenseDate,
    setExpenseDate,
    editingExpense,
    detailExpense,
    setDetailExpense,
    visibleMonth,
    monthKey,
    monthlyIncome,
    monthExpenses,
    totalSpent,
    available,
    progress,
    eventsByDay,
    selectedDayExpenses,
    selectedDayTotal,
    upcomingInMonth,
    filteredExpenses,
    filteredTotal,
    activeFilter,
    activeBrowsedCategory,
    browsedExpenses,
    categoryTotals,
    pieSlices,
    monthSummaries,
    addExpense,
    openAddExpense,
    closeExpenseModal,
    editExpense,
    deleteExpense,
    openAddIncome,
    openEditIncome,
    addIncome,
    resetMonthIncome,
    openAddSavings,
    openEditSavings,
    openTransferSavings,
    submitSavingsModal,
    transferAllSavings,
    resetSavings,
    clearAllFinanceData,
    changeViewMonth,
    goToCurrentMonth,
    openCalendar,
    profileInitials,
    openProfile,
    selectProfilePhoto,
    saveProfile,
    resetOverlays,
    isTodayInView,
    formatExpenseDate,
    money,
    categories,
  }
}

export type FinanceApp = ReturnType<typeof useFinanceApp>
