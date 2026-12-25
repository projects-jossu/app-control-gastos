import type { Expense } from "../types"
import type { Category } from "../types"
import { Icon } from "./Icon"
import { money } from "../utils/money"

type MovementRowProps = {
  expense: Expense
  category: Category
  formatExpenseDate: (dateKey: string) => string
  showCategoryName?: boolean
  onSelect: (expense: Expense) => void
}

export function MovementRow({
  expense,
  category,
  formatExpenseDate,
  showCategoryName = false,
  onSelect,
}: MovementRowProps) {
  return (
    <button
      type="button"
      className="full-movement-row movement-row-button"
      onClick={() => onSelect(expense)}
    >
      <div
        className="full-movement-icon"
        style={{
          background: category.softColor,
          color: category.color,
        }}
      >
        <Icon name={category.icon} size={20} />
      </div>
      <div className="full-movement-copy">
        <strong>{expense.title}</strong>
        <p>{expense.note}</p>
        <span>{formatExpenseDate(expense.date)}</span>
      </div>
      <div className="movement-amount">
        <strong>-{money.format(expense.amount)}</strong>
        {showCategoryName && <span>{category.name}</span>}
      </div>
    </button>
  )
}
