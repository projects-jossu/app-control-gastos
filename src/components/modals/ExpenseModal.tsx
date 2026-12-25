import type { FormEvent } from "react"
import type { Category } from "../../types"
import { Icon } from "../Icon"

type ExpenseModalProps = {
  isEditing: boolean
  categories: Category[]
  selectedCategory: string
  setSelectedCategory: (id: string) => void
  title: string
  setTitle: (value: string) => void
  note: string
  setNote: (value: string) => void
  amount: string
  setAmount: (value: string) => void
  expenseDate: string
  setExpenseDate: (value: string) => void
  onClose: () => void
  onSubmit: (event: FormEvent) => void
}

export function ExpenseModal({
  isEditing,
  categories,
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
  onClose,
  onSubmit,
}: ExpenseModalProps) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="expense-modal"
        aria-modal="true"
        role="dialog"
        aria-labelledby="new-expense-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-handle" />
        <div className="modal-header">
          <div>
            <p className="kicker">{isEditing ? "EDITAR MOVIMIENTO" : "NUEVO MOVIMIENTO"}</p>
            <h2 id="new-expense-title">{isEditing ? "Edita tu gasto" : "Registra tu gasto"}</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
          >
            <Icon name="close" size={19} />
          </button>
        </div>
        <form onSubmit={onSubmit}>
          <label>
            Fecha del gasto
            <input
              required
              type="date"
              value={expenseDate}
              onChange={(event) => setExpenseDate(event.target.value)}
            />
          </label>
          <label>
            ¿Cuánto gastaste?
            <div className="amount-input">
              <span>$</span>
              <input
                autoFocus
                inputMode="numeric"
                min="1"
                placeholder="0"
                type="number"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
            </div>
          </label>
          <label>
            Nombre del gasto
            <input
              placeholder="Ej. Almuerzo"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>
          <label>
            Descripción
            <textarea
              placeholder="¿Por qué hiciste este gasto?"
              rows={4}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </label>
          <fieldset>
            <legend>Categoría</legend>
            <div className="category-options">
              {categories.map((category) => (
                <button
                  className={
                    selectedCategory === category.id ? "selected" : ""
                  }
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <span style={{ color: category.color }}>
                    <Icon name={category.icon} size={17} />
                  </span>
                  {category.name}
                </button>
              ))}
            </div>
          </fieldset>
          <button className="submit-button" type="submit">
            {isEditing ? "Guardar cambios" : "Guardar gasto"}
            <Icon name="arrow-right" size={18} />
          </button>
        </form>
      </section>
    </div>
  )
}
