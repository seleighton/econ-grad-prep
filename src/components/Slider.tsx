import { useId } from 'react'

/** A thumb-friendly range input: full-width, 48px touch target, value shown in the label row. */
export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format = (v) => v.toFixed(2),
  accent = 'amber',
}: {
  label: React.ReactNode
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  format?: (v: number) => string
  accent?: 'amber' | 'teal'
}) {
  const id = useId()
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <label htmlFor={id} className="text-zinc-300">
          {label}
        </label>
        <span className="font-mono tabular-nums text-zinc-100">{format(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`thumb-slider thumb-${accent}`}
        style={{ '--pct': `${pct}%` } as React.CSSProperties}
      />
    </div>
  )
}
