import { PRIMITIVE_STEPS } from './constants'

function PrimitivePaletteSteps() {
  return (
    <>
      <span />
      {PRIMITIVE_STEPS.map((step) => (
        <span key={step} className="text-center text-xs text-on-surface-muted">
          {step}
        </span>
      ))}
    </>
  )
}

export { PrimitivePaletteSteps }
