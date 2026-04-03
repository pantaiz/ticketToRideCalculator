type Props = {
  value: number
  min: number
  max: number
  onChange: (next: number) => void
  ariaLabel: string
  /** Второй ряд: крупные шаги (удобно для больших чисел, напр. очки со счётчика) */
  quickStep?: number
}

export function Stepper({
  value,
  min,
  max,
  onChange,
  ariaLabel,
  quickStep,
}: Props) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n))
  const dec1 = () => onChange(clamp(value - 1))
  const inc1 = () => onChange(clamp(value + 1))
  const canDec = value > min
  const canInc = value < max

  const qs = quickStep != null && quickStep > 0 ? quickStep : 0
  const afterQuickDec = qs > 0 ? clamp(value - qs) : value
  const afterQuickInc = qs > 0 ? clamp(value + qs) : value
  const canQuickDec = qs > 0 && afterQuickDec !== value
  const canQuickInc = qs > 0 && afterQuickInc !== value

  const quickDec =
    qs > 0 ? () => onChange(afterQuickDec) : null
  const quickInc =
    qs > 0 ? () => onChange(afterQuickInc) : null

  return (
    <div className="stepper" role="group" aria-label={ariaLabel}>
      <div className="stepper__row">
        <button
          type="button"
          className="stepper__btn"
          onClick={dec1}
          disabled={!canDec}
          aria-label={`Уменьшить: ${ariaLabel}`}
        >
          −
        </button>
        <div className="stepper__value" aria-live="polite">
          {value}
        </div>
        <button
          type="button"
          className="stepper__btn"
          onClick={inc1}
          disabled={!canInc}
          aria-label={`Увеличить: ${ariaLabel}`}
        >
          +
        </button>
      </div>
      {quickDec && quickInc && (
        <div className="stepper__row stepper__row--quick">
          <button
            type="button"
            className="stepper__btn stepper__btn--quick"
            onClick={quickDec}
            disabled={!canQuickDec}
            aria-label={`Минус ${quickStep}: ${ariaLabel}`}
          >
            −{quickStep}
          </button>
          <button
            type="button"
            className="stepper__btn stepper__btn--quick"
            onClick={quickInc}
            disabled={!canQuickInc}
            aria-label={`Плюс ${quickStep}: ${ariaLabel}`}
          >
            +{quickStep}
          </button>
        </div>
      )}
    </div>
  )
}
