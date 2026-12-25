import type { FinanceApp } from "../../hooks/useFinanceApp"
import { Icon } from "../Icon"

type CalendarScreenProps = Pick<
  FinanceApp,
  | "setShowCalendar"
  | "visibleMonth"
  | "changeViewMonth"
  | "eventsByDay"
  | "selectedDay"
  | "setSelectedDay"
  | "isTodayInView"
  | "viewDate"
  | "selectedDayExpenses"
  | "selectedDayTotal"
  | "upcomingInMonth"
  | "categories"
  | "money"
>

export function CalendarScreen({
  setShowCalendar,
  visibleMonth,
  changeViewMonth,
  eventsByDay,
  selectedDay,
  setSelectedDay,
  isTodayInView,
  viewDate,
  selectedDayExpenses,
  selectedDayTotal,
  upcomingInMonth,
  categories,
  money,
}: CalendarScreenProps) {
  return (
    <section className="calendar-screen" aria-label="Calendario de gastos">
      <header className="calendar-topbar">
        <button
          className="calendar-back"
          onClick={() => setShowCalendar(false)}
          aria-label="Volver al inicio"
        >
          <Icon name="arrow-left" size={24} />
        </button>
        <h1>Calendario</h1>
        <span aria-hidden="true" />
      </header>

      <div className="calendar-content">
        <div className="calendar-month-heading">
          <div>
            <p className="kicker">TUS GASTOS DEL MES</p>
            <h2>{visibleMonth.label}</h2>
          </div>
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

        <div className="weekdays" aria-hidden="true">
          {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>

        <div className="calendar-grid">
          {Array.from({ length: visibleMonth.startsOn }).map((_, index) => (
            <span className="calendar-empty" key={`empty-${index}`} />
          ))}
          {Array.from({ length: visibleMonth.days }, (_, index) => {
            const day = index + 1
            const events = eventsByDay[day] ?? []
            const isToday = isTodayInView(viewDate, day)
            return (
              <button
                type="button"
                className={`calendar-day ${selectedDay === day ? "selected" : ""} ${isToday ? "today" : ""}`}
                key={day}
                onClick={() => setSelectedDay(day)}
                aria-label={`${day} de ${visibleMonth.label}, ${events.length} categorías con gastos`}
                aria-pressed={selectedDay === day}
              >
                <strong>{day}</strong>
                <span className="day-events">
                  {events.slice(0, 4).map((categoryId, eventIndex) => {
                    const category = categories.find(
                      (item) => item.id === categoryId,
                    )
                    if (!category) return null
                    return (
                      <span
                        className="day-event"
                        key={`${categoryId}-${eventIndex}`}
                        style={{ background: category.color }}
                      >
                        <Icon name={category.icon} size={10} />
                      </span>
                    )
                  })}
                </span>
              </button>
            )
          })}
        </div>

        <section className="day-detail">
          <div className="day-detail-heading">
            <div>
              <p className="kicker">DETALLE DEL DÍA</p>
              <h2>
                {selectedDay} de {visibleMonth.label.split(" ")[0].toLowerCase()}
              </h2>
            </div>
            <span>{money.format(selectedDayTotal)}</span>
          </div>
          {selectedDayExpenses.length > 0 ? (
            selectedDayExpenses.map((expense) => {
              const category =
                categories.find((item) => item.id === expense.category) ??
                categories[0]
              return (
                <article className="payment-row" key={expense.id}>
                  <div
                    className="payment-icon"
                    style={{
                      background: category.softColor,
                      color: category.color,
                    }}
                  >
                    <Icon name={category.icon} size={20} />
                  </div>
                  <div>
                    <strong>{expense.title}</strong>
                    <span>{expense.note}</span>
                  </div>
                  <b>-{money.format(expense.amount)}</b>
                </article>
              )
            })
          ) : (
            <p className="day-detail-empty">
              No hay gastos registrados este día.
            </p>
          )}
        </section>

        {upcomingInMonth.length > 0 && (
          <section className="upcoming">
            <div className="upcoming-heading">
              <div>
                <p className="kicker">PRÓXIMOS PAGOS</p>
                <h2>Que nada te tome por sorpresa</h2>
              </div>
              <span>{upcomingInMonth.length}</span>
            </div>
            {upcomingInMonth.map((payment) => {
              const category =
                categories.find((item) => item.id === payment.category) ??
                categories[0]
              const monthShort = visibleMonth.label
                .split(" ")[0]
                .slice(0, 3)
                .toLowerCase()
              return (
                <article className="payment-row" key={payment.name}>
                  <div
                    className="payment-icon"
                    style={{
                      background: category.softColor,
                      color: category.color,
                    }}
                  >
                    <Icon name={category.icon} size={20} />
                  </div>
                  <div>
                    <strong>{payment.name}</strong>
                    <span>
                      {payment.day} {monthShort} · {payment.frequency}
                    </span>
                  </div>
                  <b>-{money.format(payment.amount)}</b>
                </article>
              )
            })}
          </section>
        )}
      </div>
    </section>
  )
}
