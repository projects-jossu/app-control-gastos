import type { FinanceApp } from "../../hooks/useFinanceApp"
import { Icon } from "../Icon"
import { MovementRow } from "../MovementRow"

type MovementsScreenProps = Pick<
  FinanceApp,
  | "visibleMonth"
  | "setBrowsedCategory"
  | "setShowCategoryBrowser"
  | "filteredTotal"
  | "filteredExpenses"
  | "activeFilter"
  | "isFilterOpen"
  | "setIsFilterOpen"
  | "movementFilter"
  | "setMovementFilter"
  | "monthExpenses"
  | "categories"
  | "formatExpenseDate"
  | "setDetailExpense"
  | "money"
>

export function MovementsScreen({
  visibleMonth,
  setBrowsedCategory,
  setShowCategoryBrowser,
  filteredTotal,
  filteredExpenses,
  activeFilter,
  isFilterOpen,
  setIsFilterOpen,
  movementFilter,
  setMovementFilter,
  monthExpenses,
  categories,
  formatExpenseDate,
  setDetailExpense,
  money,
}: MovementsScreenProps) {
  return (
    <section className="movements-screen" aria-label="Todos los movimientos">
      <header className="movements-topbar">
        <div>
          <p className="kicker">{visibleMonth.label.toUpperCase()}</p>
          <h1>Movimientos</h1>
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
      </header>

      <div className="movements-content">
        <section className="movements-summary">
          <span>Total gastado</span>
          <strong>{money.format(filteredTotal)}</strong>
          <p>
            {filteredExpenses.length}{" "}
            {filteredExpenses.length === 1 ? "movimiento" : "movimientos"}
            {activeFilter ? ` en ${activeFilter.name}` : " este mes"}
          </p>
        </section>

        <div className="filter-area">
          <div className="filter-label-row">
            <div>
              <p className="kicker">HISTORIAL</p>
              <h2>Tus gastos</h2>
            </div>
            <button
              className={`filter-button ${isFilterOpen ? "open" : ""}`}
              onClick={() => setIsFilterOpen((current) => !current)}
              aria-expanded={isFilterOpen}
            >
              {activeFilter ? (
                <span style={{ color: activeFilter.color }}>
                  <Icon name={activeFilter.icon} size={16} />
                </span>
              ) : (
                <Icon name="pie" size={16} />
              )}
              <span>{activeFilter?.name ?? "Todas"}</span>
              <Icon name="chevron" size={15} />
            </button>
          </div>

          {isFilterOpen && (
            <div className="filter-menu">
              <button
                className={movementFilter === "todas" ? "selected" : ""}
                onClick={() => {
                  setMovementFilter("todas")
                  setIsFilterOpen(false)
                }}
              >
                <span className="filter-all-icon">
                  <Icon name="pie" size={17} />
                </span>
                <span>
                  <strong>Todas las categorías</strong>
                  <small>{monthExpenses.length} movimientos</small>
                </span>
                {movementFilter === "todas" && (
                  <span className="filter-check">
                    <Icon name="check" size={13} />
                  </span>
                )}
              </button>
              {categories.map((category) => {
                const count = monthExpenses.filter(
                  (expense) => expense.category === category.id,
                ).length
                return (
                  <button
                    className={
                      movementFilter === category.id ? "selected" : ""
                    }
                    key={category.id}
                    onClick={() => {
                      setMovementFilter(category.id)
                      setIsFilterOpen(false)
                    }}
                  >
                    <span
                      className="filter-category-icon"
                      style={{
                        background: category.softColor,
                        color: category.color,
                      }}
                    >
                      <Icon name={category.icon} size={17} />
                    </span>
                    <span>
                      <strong>{category.name}</strong>
                      <small>
                        {count} {count === 1 ? "movimiento" : "movimientos"}
                      </small>
                    </span>
                    {movementFilter === category.id && (
                      <span className="filter-check">
                        <Icon name="check" size={13} />
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <div className="full-movement-list">
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map((expense) => {
              const category =
                categories.find((item) => item.id === expense.category) ??
                categories[0]
              return (
                <MovementRow
                  key={expense.id}
                  expense={expense}
                  category={category}
                  formatExpenseDate={formatExpenseDate}
                  showCategoryName
                  onSelect={setDetailExpense}
                />
              )
            })
          ) : (
            <div className="empty-movements">
              <Icon name="receipt" size={30} />
              <strong>No hay movimientos</strong>
              <p>Aún no registraste gastos en esta categoría.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
