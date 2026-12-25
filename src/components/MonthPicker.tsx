import { Icon } from "./Icon"

type MonthPickerProps = {
  label: string
  onPrevious: () => void
  onNext: () => void
  onOpenCalendar?: () => void
}

export function MonthPicker({
  label,
  onPrevious,
  onNext,
  onOpenCalendar,
}: MonthPickerProps) {
  return (
    <div className="month-picker">
      <button type="button" aria-label="Mes anterior" onClick={onPrevious}>
        <Icon name="arrow-left" size={18} />
      </button>
      <button
        type="button"
        className="month-trigger"
        onClick={onOpenCalendar}
        aria-label="Abrir calendario mensual"
      >
        <Icon name="calendar" size={17} />
        <span>{label}</span>
      </button>
      <button type="button" aria-label="Mes siguiente" onClick={onNext}>
        <Icon name="arrow-right" size={18} />
      </button>
    </div>
  )
}
