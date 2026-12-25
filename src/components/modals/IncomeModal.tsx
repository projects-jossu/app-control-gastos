import type { FormEvent } from "react"
import { Icon } from "../Icon"

type IncomeModalProps = {
  monthLabel: string
  incomeAmount: string
  setIncomeAmount: (value: string) => void
  onClose: () => void
  onSubmit: (event: FormEvent) => void
}

export function IncomeModal({
  monthLabel,
  incomeAmount,
  setIncomeAmount,
  onClose,
  onSubmit,
}: IncomeModalProps) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="expense-modal income-modal"
        aria-modal="true"
        role="dialog"
        aria-labelledby="add-income-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-handle" />
        <div className="modal-header">
          <div>
            <p className="kicker">NUEVO INGRESO</p>
            <h2 id="add-income-title">Agrega dinero</h2>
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
          <div className="income-message">
            <span className="income-message-icon">
              <Icon name="wallet" size={22} />
            </span>
            <div>
              <strong>Ingreso del mes</strong>
              <p>
                Este monto se sumará al disponible de {monthLabel.toLowerCase()}
                . Cada mes comienza con su propio ingreso.
              </p>
            </div>
          </div>

          <label>
            ¿Cuánto dinero quieres agregar?
            <div className="amount-input">
              <span>$</span>
              <input
                autoFocus
                inputMode="numeric"
                min="1"
                placeholder="0"
                type="number"
                value={incomeAmount}
                onChange={(event) => setIncomeAmount(event.target.value)}
              />
            </div>
          </label>

          <button className="submit-button income-submit" type="submit">
            Sumar al disponible
            <Icon name="plus" size={18} />
          </button>
        </form>
      </section>
    </div>
  )
}
