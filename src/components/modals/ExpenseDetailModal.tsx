import type { Expense } from "../../types"
import type { Category } from "../../types"
import { formatDateTime, formatExpenseDate } from "../../utils/dates"
import { money } from "../../utils/money"
import { Icon } from "../Icon"

type ExpenseDetailModalProps = {
  expense: Expense
  category: Category
  onClose: () => void
  onEdit: (expense: Expense) => void
  onDelete: (expenseId: number) => void
}

export function ExpenseDetailModal({
  expense,
  category,
  onClose,
  onEdit,
  onDelete,
}: ExpenseDetailModalProps) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="expense-modal expense-detail-modal"
        aria-modal="true"
        role="dialog"
        aria-labelledby="expense-detail-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-handle" />
        <div className="modal-header">
          <div>
            <p className="kicker">DETALLE DEL MOVIMIENTO</p>
            <h2 id="expense-detail-title">{expense.title}</h2>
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

        <div className="expense-detail-body">
          <div
            className="expense-detail-category"
            style={{
              background: category.softColor,
              color: category.color,
            }}
          >
            <Icon name={category.icon} size={22} />
            <span>{category.name}</span>
          </div>

          <div className="expense-detail-amount">
            <span>Monto</span>
            <strong>-{money.format(expense.amount)}</strong>
          </div>

          <div className="expense-detail-field">
            <span>Descripción</span>
            <p>{expense.note}</p>
          </div>

          <div className="expense-detail-meta">
            <div>
              <span>Fecha del gasto</span>
              <strong>{formatExpenseDate(expense.date)}</strong>
            </div>
            <div>
              <span>Registrado el</span>
              <strong>{formatDateTime(expense.createdAt)}</strong>
            </div>
          </div>
        </div>
        <div className="expense-detail-actions">
          <button
            className="expense-detail-action"
            type="button"
            onClick={() => onEdit(expense)}
          >
            <Icon name="edit" size={17} />
            Editar
          </button>
          <button
            className="expense-detail-action delete"
            type="button"
            onClick={() => onDelete(expense.id)}
          >
            <Icon name="trash" size={17} />
            Eliminar
          </button>
        </div>
      </section>
    </div>
  )
}
