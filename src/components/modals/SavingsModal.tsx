import type { FormEvent } from "react"
import { Icon } from "../Icon"

type SavingsModalMode = "add" | "set" | "transfer"

type SavingsModalProps = {
  monthLabel: string
  savingsBalance: number
  formattedSavings: string
  mode: SavingsModalMode
  setMode: (mode: SavingsModalMode) => void
  amount: string
  setAmount: (value: string) => void
  onTransferAll: () => void
  onReset: () => void
  onClose: () => void
  onSubmit: (event: FormEvent) => void
}

export function SavingsModal({
  monthLabel,
  savingsBalance,
  formattedSavings,
  mode,
  setMode,
  amount,
  setAmount,
  onTransferAll,
  onReset,
  onClose,
  onSubmit,
}: SavingsModalProps) {
  const isAdd = mode === "add"
  const isSet = mode === "set"
  const isTransfer = mode === "transfer"

  const numericAmount = Number(amount)
  const transferTooHigh = isTransfer && amount.trim() !== "" && numericAmount > savingsBalance
  const transferDisabled = isTransfer && (savingsBalance <= 0 || numericAmount <= 0 || numericAmount > savingsBalance || amount.trim() === "")

  const handleModeChange = (nextMode: SavingsModalMode) => {
    if (nextMode === mode) return
    setMode(nextMode)
    setAmount(nextMode === "set" ? String(savingsBalance) : "")
  }

  const handleResetClick = () => {
    if (
      window.confirm(
        "¿Quieres reiniciar tu alcancía a $0? Tus gastos e ingresos del mes no se verán afectados.",
      )
    ) {
      onReset()
    }
  }

  const kicker = isAdd
    ? "ALCANCÍA"
    : isSet
      ? "AJUSTAR ALCANCÍA"
      : "TRANSFERIR A DISPONIBLE"

  const title = isAdd
    ? "Guarda en tu alcancía"
    : isSet
      ? "Modifica tu ahorro"
      : "Pasar dinero al mes"

  const message = isAdd
    ? "El monto se sumará a tu ahorro acumulado. No se pierde al cambiar de mes."
    : isSet
      ? "El saldo de tu alcancía se reemplazará por el monto que escribas."
      : `Se descontará de tu alcancía y se sumará al ingreso disponible de ${monthLabel.toLowerCase()}.`

  const inputLabel = isAdd
    ? "¿Cuánto dinero quieres guardar?"
    : isSet
      ? "¿Cuál es el nuevo total de tu alcancía?"
      : "¿Cuánto quieres pasar al saldo disponible?"

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="expense-modal savings-modal"
        aria-modal="true"
        role="dialog"
        aria-labelledby="savings-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-handle" />
        <div className="modal-header">
          <div>
            <p className="kicker">{kicker}</p>
            <h2 id="savings-modal-title">{title}</h2>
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

        <div className="savings-mode-tabs" role="tablist" aria-label="Acción de alcancía">
          <button
            type="button"
            role="tab"
            aria-selected={isAdd}
            className={isAdd ? "active" : ""}
            onClick={() => handleModeChange("add")}
          >
            Guardar
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isSet}
            className={isSet ? "active" : ""}
            onClick={() => handleModeChange("set")}
          >
            Ajustar
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isTransfer}
            className={isTransfer ? "active" : ""}
            onClick={() => handleModeChange("transfer")}
          >
            Transferir
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="savings-message">
            <span className="savings-message-icon">
              <Icon
                name={isAdd ? "piggy" : isSet ? "edit" : "transfer"}
                size={21}
              />
            </span>
            <div>
              <strong>Ahorro actual: {formattedSavings}</strong>
              <p>{message}</p>
            </div>
          </div>

          <label>
            {inputLabel}
            <div className="amount-input savings-amount-input">
              <span>$</span>
              <input
                autoFocus
                inputMode="numeric"
                min={isSet ? "0" : "1"}
                max={isTransfer ? savingsBalance : undefined}
                placeholder="0"
                type="number"
                value={amount}
                disabled={isTransfer && savingsBalance <= 0}
                onChange={(event) => setAmount(event.target.value)}
              />
            </div>
          </label>

          {transferTooHigh && (
            <p className="savings-error">
              No puedes transferir más de lo que tienes ahorrado ({formattedSavings}).
            </p>
          )}

          {isTransfer && savingsBalance <= 0 && (
            <p className="savings-error">
              Tu alcancía está en $0. Guarda dinero primero para poder transferirlo.
            </p>
          )}

          <button
            className="submit-button savings-submit"
            type="submit"
            disabled={transferDisabled}
          >
            {isAdd
              ? "Guardar en alcancía"
              : isSet
                ? "Guardar nuevo ahorro"
                : "Transferir a disponible"}
            <Icon
              name={isAdd ? "plus" : isSet ? "check" : "transfer"}
              size={18}
            />
          </button>

          {isTransfer && savingsBalance > 0 && (
            <button
              className="transfer-all-button"
              type="button"
              onClick={onTransferAll}
            >
              <Icon name="transfer" size={16} />
              Pasar todo ({formattedSavings})
            </button>
          )}

          {isSet && (
            <button
              className="reset-income-button"
              type="button"
              onClick={handleResetClick}
              disabled={savingsBalance === 0}
            >
              <Icon name="trash" size={16} />
              Reiniciar alcancía a $0
            </button>
          )}
        </form>
      </section>
    </div>
  )
}
