import type { FinanceApp } from "../../hooks/useFinanceApp"
import { Icon } from "../Icon"
import { MovementRow } from "../MovementRow"

type CategoryBrowserProps = Pick<
  FinanceApp,
  | "activeBrowsedCategory"
  | "browsedCategory"
  | "setBrowsedCategory"
  | "setShowCategoryBrowser"
  | "monthExpenses"
  | "categoryTotals"
  | "browsedExpenses"
  | "categories"
  | "formatExpenseDate"
  | "setDetailExpense"
  | "money"
>

export function CategoryBrowser({
  activeBrowsedCategory,
  browsedCategory,
  setBrowsedCategory,
  setShowCategoryBrowser,
  monthExpenses,
  categoryTotals,
  browsedExpenses,
  categories,
  formatExpenseDate,
  setDetailExpense,
  money,
}: CategoryBrowserProps) {
  return (
    <section
      className="category-browser"
      aria-label={
        activeBrowsedCategory
          ? `Historial de ${activeBrowsedCategory.name}`
          : "Categorías de gastos"
      }
    >
      <header className="browser-topbar">
        <button
          className="calendar-back"
          onClick={() => {
            if (browsedCategory) {
              setBrowsedCategory(null)
            } else {
              setShowCategoryBrowser(false)
            }
          }}
          aria-label={
            browsedCategory ? "Volver a categorías" : "Volver al inicio"
          }
        >
          <Icon name="arrow-left" size={24} />
        </button>
        <div>
          <p className="kicker">
            {activeBrowsedCategory ? "HISTORIAL" : "DISTRIBUCIÓN"}
          </p>
          <h1>
            {activeBrowsedCategory?.name ?? "¿En qué se va tu dinero?"}
          </h1>
        </div>
      </header>

      <div className="browser-content">
        {!activeBrowsedCategory ? (
          <>
            <p className="browser-intro">
              Elige una categoría para consultar todos sus movimientos.
            </p>
            <div className="browser-category-list">
              {categories.map((category) => {
                const count = monthExpenses.filter(
                  (expense) => expense.category === category.id,
                ).length
                return (
                  <button
                    key={category.id}
                    onClick={() => setBrowsedCategory(category.id)}
                  >
                    <span
                      className="browser-category-icon"
                      style={{
                        background: category.softColor,
                        color: category.color,
                      }}
                    >
                      <Icon name={category.icon} size={22} />
                    </span>
                    <span className="browser-category-copy">
                      <strong>{category.name}</strong>
                      <small>
                        {count}{" "}
                        {count === 1 ? "movimiento" : "movimientos"}
                      </small>
                    </span>
                    <span className="browser-category-total">
                      <strong>
                        {money.format(categoryTotals[category.id] ?? 0)}
                      </strong>
                      <Icon name="chevron" size={17} />
                    </span>
                  </button>
                )
              })}
            </div>
          </>
        ) : (
          <>
            <section className="category-history-summary">
              <div
                className="browser-category-icon"
                style={{
                  background: activeBrowsedCategory.softColor,
                  color: activeBrowsedCategory.color,
                }}
              >
                <Icon name={activeBrowsedCategory.icon} size={23} />
              </div>
              <div>
                <span>Total gastado</span>
                <strong>
                  {money.format(categoryTotals[activeBrowsedCategory.id] ?? 0)}
                </strong>
                <small>
                  {browsedExpenses.length}{" "}
                  {browsedExpenses.length === 1
                    ? "movimiento"
                    : "movimientos"}
                </small>
              </div>
            </section>

            <div className="history-heading">
              <p className="kicker">ESTE MES</p>
              <h2>Historial de gastos</h2>
            </div>

            <div className="full-movement-list browser-history">
              {browsedExpenses.length > 0 ? (
                browsedExpenses.map((expense) => (
                  <MovementRow
                    key={expense.id}
                    expense={expense}
                    category={activeBrowsedCategory}
                    formatExpenseDate={formatExpenseDate}
                    onSelect={setDetailExpense}
                  />
                ))
              ) : (
                <div className="empty-movements">
                  <Icon name="receipt" size={30} />
                  <strong>No hay movimientos</strong>
                  <p>Aún no registraste gastos en esta categoría.</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
