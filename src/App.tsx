import { ExpenseDetailModal } from "./components/modals/ExpenseDetailModal"
import { ExpenseModal } from "./components/modals/ExpenseModal"
import { IncomeModal } from "./components/modals/IncomeModal"
import { ProfileModal } from "./components/modals/ProfileModal"
import { SavingsModal } from "./components/modals/SavingsModal"
import { CalendarScreen } from "./components/screens/CalendarScreen"
import { CategoryBrowser } from "./components/screens/CategoryBrowser"
import { HomeScreen } from "./components/screens/HomeScreen"
import { MovementsScreen } from "./components/screens/MovementsScreen"
import { MoreScreen } from "./components/screens/MoreScreen"
import { SummaryScreen } from "./components/screens/SummaryScreen"
import { Icon } from "./components/Icon"
import { useFinanceApp } from "./hooks/useFinanceApp"
import type { IconName } from "./types"

export default function App() {
  const app = useFinanceApp()
  const {
    isAdding,
    isAddingIncome,
    setIsAddingIncome,
    isSavingsModalOpen,
    setIsSavingsModalOpen,
    savingsBalance,
    savingsModalMode,
    setSavingsModalMode,
    savingsAmount,
    setSavingsAmount,
    submitSavingsModal,
    transferAllSavings,
    resetSavings,
    isEditingProfile,
    setIsEditingProfile,
    showCalendar,
    showCategoryBrowser,
    activeTab,
    setActiveTab,
    detailExpense,
    setDetailExpense,
    categories,
    resetOverlays,
    addExpense,
    openAddExpense,
    closeExpenseModal,
    editExpense,
    deleteExpense,
    addIncome,
    resetMonthIncome,
    incomeModalMode,
    setIncomeModalMode,
    incomeAmount,
    setIncomeAmount,
    monthlyIncome,
    money,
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
    visibleMonth: month,
    draftName,
    setDraftName,
    draftPhoto,
    profileInitials,
    selectProfilePhoto,
    saveProfile,
  } = app

  const showHome =
    activeTab === "Inicio" && !showCalendar && !showCategoryBrowser

  const detailCategory = detailExpense
    ? (categories.find((item) => item.id === detailExpense.category) ??
      categories[0])
    : null

  return (
    <main className="app-shell">
      <section className="phone-frame" aria-label="Control de gastos mensual">
        {showHome && <HomeScreen {...app} />}

        {showCalendar && <CalendarScreen {...app} />}

        {showCategoryBrowser && !showCalendar && (
          <CategoryBrowser {...app} />
        )}

        {activeTab === "Movimientos" &&
          !showCalendar &&
          !showCategoryBrowser && <MovementsScreen {...app} />}

        {activeTab === "Resumen" &&
          !showCalendar &&
          !showCategoryBrowser && <SummaryScreen {...app} />}

        {activeTab === "Más" &&
          !showCalendar &&
          !showCategoryBrowser && <MoreScreen {...app} />}

        <button
          className="add-button"
          onClick={openAddExpense}
          aria-label="Agregar gasto"
        >
          <Icon name="plus" size={25} />
        </button>

        <nav className="bottom-nav" aria-label="Navegación principal">
          {(
            [
              { label: "Inicio", icon: "home" },
              { label: "Movimientos", icon: "receipt" },
              { label: "Resumen", icon: "pie" },
              { label: "Más", icon: "more" },
            ] as const
          ).map((item) => (
            <button
              className={activeTab === item.label ? "active" : ""}
              key={item.label}
              onClick={() => {
                setActiveTab(item.label)
                resetOverlays()
              }}
            >
              <Icon name={item.icon as IconName} size={21} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {isAdding && (
          <ExpenseModal
            isEditing={Boolean(editingExpense)}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            title={title}
            setTitle={setTitle}
            note={note}
            setNote={setNote}
            amount={amount}
            setAmount={setAmount}
            expenseDate={expenseDate}
            setExpenseDate={setExpenseDate}
            onClose={closeExpenseModal}
            onSubmit={addExpense}
          />
        )}

        {isAddingIncome && (
          <IncomeModal
            monthLabel={month.label}
            currentIncome={monthlyIncome}
            formattedCurrentIncome={money.format(monthlyIncome)}
            mode={incomeModalMode}
            setMode={setIncomeModalMode}
            incomeAmount={incomeAmount}
            setIncomeAmount={setIncomeAmount}
            onReset={resetMonthIncome}
            onClose={() => setIsAddingIncome(false)}
            onSubmit={addIncome}
          />
        )}

        {isSavingsModalOpen && (
          <SavingsModal
            monthLabel={month.label}
            savingsBalance={savingsBalance}
            formattedSavings={money.format(savingsBalance)}
            mode={savingsModalMode}
            setMode={setSavingsModalMode}
            amount={savingsAmount}
            setAmount={setSavingsAmount}
            onTransferAll={transferAllSavings}
            onReset={resetSavings}
            onClose={() => setIsSavingsModalOpen(false)}
            onSubmit={submitSavingsModal}
          />
        )}

        {isEditingProfile && (
          <ProfileModal
            draftName={draftName}
            setDraftName={setDraftName}
            draftPhoto={draftPhoto}
            profileInitials={profileInitials}
            onSelectPhoto={selectProfilePhoto}
            onClose={() => setIsEditingProfile(false)}
            onSubmit={saveProfile}
          />
        )}

        {detailExpense && detailCategory && (
          <ExpenseDetailModal
            expense={detailExpense}
            category={detailCategory}
            onClose={() => setDetailExpense(null)}
            onEdit={editExpense}
            onDelete={(expenseId) => {
              if (window.confirm("¿Quieres eliminar este gasto? Esta acción no se puede deshacer.")) {
                deleteExpense(expenseId)
              }
            }}
          />
        )}
      </section>
    </main>
  )
}
