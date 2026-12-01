import { PRIMITIVE_STEPS } from './constants'

function PrimitivePaletteScale({ family }: { family: string }) {
  return (
    <>
      <span className="self-center text-xs text-on-surface-variant">{family}</span>
      {PRIMITIVE_STEPS.map((step) => (
        <div
          key={step}
          aria-hidden="true"
          title={`--${family}-${step}`}
          style={{ backgroundColor: `var(--${family}-${step})` }}
          className="aspect-square rounded-sm border border-border"
        />
      ))}
    </>
  )
}

export { PrimitivePaletteScale }
