import type { FormEvent } from "react"
import { Icon } from "../Icon"

type IncomeModalProps = {
  monthLabel: string
  currentIncome: number
  formattedCurrentIncome: string
  mode: "add" | "set"
  setMode: (mode: "add" | "set") => void
  incomeAmount: string
  setIncomeAmount: (value: string) => void
  onReset: () => void
  onClose: () => void
  onSubmit: (event: FormEvent) => void
}

export function IncomeModal({
  monthLabel,
  currentIncome,
  formattedCurrentIncome,
  mode,
  setMode,
  incomeAmount,
  setIncomeAmount,
  onReset,
  onClose,
  onSubmit,
}: IncomeModalProps) {
  const isAddMode = mode === "add"

  const handleModeChange = (nextMode: "add" | "set") => {
    if (nextMode === mode) return
    setMode(nextMode)
    setIncomeAmount(nextMode === "set" ? String(currentIncome) : "")
  }

  const handleResetClick = () => {
    if (
      window.confirm(
        `¿Quieres reiniciar el ingreso de ${monthLabel.toLowerCase()} a $0? Tus gastos registrados se conservarán.`,
      )
    ) {
      onReset()
    }
  }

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
            <p className="kicker">
              {isAddMode ? "NUEVO INGRESO" : "AJUSTAR SALDO"}
            </p>
            <h2 id="add-income-title">
              {isAddMode ? "Agrega dinero" : "Modifica el ingreso"}
            </h2>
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

        <div className="income-mode-tabs" role="tablist" aria-label="Modo de saldo">
          <button
            type="button"
            role="tab"
            aria-selected={isAddMode}
            className={isAddMode ? "active" : ""}
            onClick={() => handleModeChange("add")}
          >
            Agregar
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isAddMode}
            className={!isAddMode ? "active" : ""}
            onClick={() => handleModeChange("set")}
          >
            Reemplazar / Reiniciar
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="income-message">
            <span className="income-message-icon">
              <Icon name={isAddMode ? "wallet" : "edit"} size={21} />
            </span>
            <div>
              <strong>
                Ingreso actual: {formattedCurrentIncome}
              </strong>
              <p>
                {isAddMode
                  ? `El monto se sumará al ingreso de ${monthLabel.toLowerCase()}.`
                  : `El ingreso de ${monthLabel.toLowerCase()} se reemplazará por el valor que escribas.`}
              </p>
            </div>
          </div>

          <label>
            {isAddMode
              ? "¿Cuánto dinero quieres agregar?"
              : "¿Cuál es el nuevo ingreso total del mes?"}
            <div className="amount-input">
              <span>$</span>
              <input
                autoFocus
                inputMode="numeric"
                min={isAddMode ? "1" : "0"}
                placeholder="0"
                type="number"
                value={incomeAmount}
                onChange={(event) => setIncomeAmount(event.target.value)}
              />
            </div>
          </label>

          <button className="submit-button income-submit" type="submit">
            {isAddMode ? "Sumar al disponible" : "Guardar nuevo ingreso"}
            <Icon name={isAddMode ? "plus" : "check"} size={18} />
          </button>

          {!isAddMode && (
            <button
              className="reset-income-button"
              type="button"
              onClick={handleResetClick}
              disabled={currentIncome === 0}
            >
              <Icon name="trash" size={16} />
              Reiniciar ingreso a $0
            </button>
          )}
        </form>
      </section>
    </div>
  )
}
