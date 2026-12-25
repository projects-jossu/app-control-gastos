import type { FinanceApp } from "../../hooks/useFinanceApp"
import { Icon } from "../Icon"
import { PieChart } from "../PieChart"

type SummaryScreenProps = Pick<
  FinanceApp,
  | "visibleMonth"
  | "changeViewMonth"
  | "goToCurrentMonth"
  | "pieSlices"
  | "totalSpent"
  | "monthlyIncome"
  | "available"
  | "monthSummaries"
  | "viewDate"
  | "money"
>

export function SummaryScreen({
  visibleMonth,
  changeViewMonth,
  goToCurrentMonth,
  pieSlices,
  totalSpent,
  monthlyIncome,
  available,
  monthSummaries,
  viewDate,
  money,
}: SummaryScreenProps) {
  const current = new Date()
  const isCurrentMonth =
    viewDate.year === current.getFullYear() &&
    viewDate.month === current.getMonth()

  return (
    <section className="movements-screen summary-screen" aria-label="Resumen mensual">
      <header className="movements-topbar">
        <div>
          <p className="kicker">RESUMEN</p>
          <h1>{visibleMonth.label}</h1>
        </div>
        <div className="summary-top-actions">
          {!isCurrentMonth && (
            <button
              type="button"
              className="text-button summary-today-button"
              onClick={goToCurrentMonth}
            >
              Mes actual
            </button>
          )}
          <div className="calendar-arrows">
            <button
              type="button"
              onClick={() => changeViewMonth(-1)}
              aria-label="Mes anterior"
            >
              <Icon name="arrow-left" size={20} />
            </button>
            <button
              type="button"
              onClick={() => changeViewMonth(1)}
              aria-label="Mes siguiente"
            >
              <Icon name="arrow-right" size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className="movements-content">
        <section className="movements-summary summary-highlight">
          <span>Balance del mes</span>
          <strong>{money.format(available)}</strong>
          <p>
            Gastado {money.format(totalSpent)} · Ingreso{" "}
            {money.format(monthlyIncome)}
          </p>
        </section>

        <div className="history-heading">
          <p className="kicker">DISTRIBUCIÓN</p>
          <h2>Gastos por categoría</h2>
        </div>

        <PieChart slices={pieSlices} />

        <div className="history-heading summary-history-heading">
          <p className="kicker">HISTORIAL</p>
          <h2>Totales por mes</h2>
        </div>

        <div className="summary-month-list">
          {monthSummaries.length > 0 ? (
            monthSummaries.map((item) => (
              <article
                className={`summary-month-row ${item.key === visibleMonth.monthKey ? "active" : ""}`}
                key={item.key}
              >
                <div>
                  <strong>{item.label}</strong>
                  <span>
                    Ingreso {money.format(item.income)} · Gastado{" "}
                    {money.format(item.spent)}
                  </span>
                </div>
                <b>{money.format(item.income - item.spent)}</b>
              </article>
            ))
          ) : (
            <p className="day-detail-empty">Aún no hay meses registrados.</p>
          )}
        </div>
      </div>
    </section>
  )
}
