import type { FinanceApp } from "../../hooks/useFinanceApp"
import { Icon } from "../Icon"

type HomeScreenProps = Pick<
  FinanceApp,
  | "profileName"
  | "profilePhoto"
  | "profileInitials"
  | "openProfile"
  | "visibleMonth"
  | "changeViewMonth"
  | "openCalendar"
  | "available"
  | "progress"
  | "totalSpent"
  | "monthlyIncome"
  | "money"
  | "openAddIncome"
  | "openEditIncome"
  | "savingsBalance"
  | "openAddSavings"
  | "openEditSavings"
  | "openTransferSavings"
  | "categories"
  | "categoryTotals"
  | "monthExpenses"
  | "formatExpenseDate"
  | "setBrowsedCategory"
  | "setShowCategoryBrowser"
  | "setActiveTab"
>

export function HomeScreen({
  profileName,
  profilePhoto,
  profileInitials,
  openProfile,
  visibleMonth,
  changeViewMonth,
  openCalendar,
  available,
  progress,
  totalSpent,
  monthlyIncome,
  money,
  openAddIncome,
  openEditIncome,
  savingsBalance,
  openAddSavings,
  openEditSavings,
  openTransferSavings,
  categories,
  categoryTotals,
  monthExpenses,
  formatExpenseDate,
  setBrowsedCategory,
  setShowCategoryBrowser,
  setActiveTab,
}: HomeScreenProps) {
  return (
    <>
      <header className="topbar">
        <div>
          <p className="eyebrow">MI DINERO</p>
          <p className="welcome">Hola, {profileName}</p>
        </div>
        <button
          className="avatar"
          aria-label="Editar perfil"
          onClick={openProfile}
        >
          {profilePhoto ? <img src={profilePhoto} alt="" /> : profileInitials}
        </button>
      </header>

      <div className="month-picker">
        <button
          type="button"
          aria-label="Mes anterior"
          onClick={() => changeViewMonth(-1)}
        >
          <Icon name="arrow-left" size={18} />
        </button>
        <button
          type="button"
          className="month-trigger"
          onClick={openCalendar}
          aria-label="Abrir calendario mensual"
        >
          <Icon name="calendar" size={17} />
          <span>{visibleMonth.label}</span>
        </button>
        <button
          type="button"
          aria-label="Mes siguiente"
          onClick={() => changeViewMonth(1)}
        >
          <Icon name="arrow-right" size={18} />
        </button>
      </div>

      <section className="balance-card">
        <div className="balance-top">
          <div>
            <span>Disponible para ahorrar</span>
            <strong>{money.format(available)}</strong>
          </div>
          <div className="wallet-orbit">
            <Icon name="wallet" size={23} />
          </div>
        </div>
        <div className="progress-track">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="balance-meta">
          <span>
            Gastado <b>{money.format(totalSpent)}</b>
          </span>
          <span>
            Ingreso <b>{money.format(monthlyIncome)}</b>
          </span>
        </div>
        <div className="balance-actions">
          <button
            className="add-income-button"
            onClick={openAddIncome}
          >
            <Icon name="plus" size={17} />
            Agregar dinero
          </button>
          <button
            className="edit-income-button"
            onClick={openEditIncome}
          >
            <Icon name="edit" size={16} />
            Ajustar saldo
          </button>
        </div>
      </section>

      <section className="savings-card" aria-label="Alcancía de ahorro">
        <div className="balance-top">
          <div>
            <span>Alcancía de ahorro</span>
            <strong>{money.format(savingsBalance)}</strong>
          </div>
          <div className="savings-orbit">
            <Icon name="piggy" size={23} />
          </div>
        </div>
        <div className="savings-meta">
          <span>
            Ahorro acumulado <b>sin vencimiento</b>
          </span>
        </div>
        <div className="balance-actions">
          <button
            className="savings-primary-button"
            type="button"
            onClick={openAddSavings}
          >
            <Icon name="plus" size={17} />
            Guardar dinero
          </button>
          <button
            className="edit-income-button"
            type="button"
            onClick={openEditSavings}
          >
            <Icon name="edit" size={16} />
            Ajustar saldo
          </button>
        </div>
        <button
          className="savings-transfer-button"
          type="button"
          onClick={openTransferSavings}
        >
          <Icon name="transfer" size={16} />
          Transferir a saldo disponible
        </button>
      </section>

      <div className="section-heading">
        <div>
          <p className="kicker">DISTRIBUCIÓN</p>
          <h1>¿En qué se va tu dinero?</h1>
        </div>
        <button
          className="icon-button"
          aria-label="Explorar gastos por categoría"
          onClick={() => {
            setBrowsedCategory(null)
            setShowCategoryBrowser(true)
          }}
        >
          <Icon name="search" size={19} />
        </button>
      </div>

      <div className="category-strip" role="list">
        {categories.map((category) => {
          const spent = categoryTotals[category.id] ?? 0
          const percentage = Math.min((spent / category.budget) * 100, 100)
          return (
            <article className="category-card" key={category.id} role="listitem">
              <div
                className="category-icon"
                style={{
                  background: category.softColor,
                  color: category.color,
                }}
              >
                <Icon name={category.icon} size={21} />
              </div>
              <p>{category.name}</p>
              <strong>{money.format(spent)}</strong>
              <div className="mini-progress">
                <span
                  style={{
                    background: category.color,
                    width: `${percentage}%`,
                  }}
                />
              </div>
              <small>{Math.round(percentage)}% del límite</small>
            </article>
          )
        })}
      </div>

      <div className="section-heading movements-heading">
        <div>
          <p className="kicker">ESTE MES</p>
          <h2>Últimos movimientos</h2>
        </div>
        <button className="text-button" onClick={() => setActiveTab("Movimientos")}>
          Ver todos
        </button>
      </div>

      <div className="expense-list">
        {monthExpenses.length > 0 ? (
          monthExpenses.slice(0, 5).map((expense) => {
            const category =
              categories.find((item) => item.id === expense.category) ??
              categories[0]
            return (
              <article className="expense-row" key={expense.id}>
                <div
                  className="expense-icon"
                  style={{
                    background: category.softColor,
                    color: category.color,
                  }}
                >
                  <Icon name={category.icon} size={19} />
                </div>
                <div className="expense-copy">
                  <div>
                    <strong>{expense.title}</strong>
                    <span>-{money.format(expense.amount)}</span>
                  </div>
                  <p>{expense.note}</p>
                  <small>{formatExpenseDate(expense.date)}</small>
                </div>
              </article>
            )
          })
        ) : (
          <div className="empty-movements">
            <Icon name="receipt" size={24} />
            <strong>Aún no tienes gastos este mes</strong>
            <p>Toca el botón + para registrar tu primer gasto.</p>
          </div>
        )}
      </div>
    </>
  )
}
