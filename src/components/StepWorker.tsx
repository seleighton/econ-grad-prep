import { useState } from 'react'
import type { SelfGrade } from '../lib/db'
import type { PlayableStep } from '../lib/steps'
import { MathText } from './MathText'

export const GRADE_META: Record<SelfGrade, { label: string; chip: string; button: string }> = {
  got: { label: 'Got it', chip: 'bg-teal-400/15 text-teal-300', button: 'border-teal-400/50 text-teal-200 active:bg-teal-400/20' },
  hint: { label: 'Needed hint', chip: 'bg-amber-400/15 text-amber-300', button: 'border-amber-400/50 text-amber-200 active:bg-amber-400/20' },
  missed: { label: 'Missed', chip: 'bg-rose-400/15 text-rose-300', button: 'border-rose-400/50 text-rose-200 active:bg-rose-400/20' },
}

export function GradeChip({ grade }: { grade: SelfGrade }) {
  return <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${GRADE_META[grade].chip}`}>{GRADE_META[grade].label}</span>
}

export function RevealedStep({ step }: { step: PlayableStep }) {
  return (
    <div className="space-y-2">
      <MathText src={step.reveal} className="text-[15px] text-zinc-100" />
      {step.because && (
        <div className="text-sm text-zinc-400">
          <div className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-zinc-500">Because</div>
          <MathText src={step.because} />
        </div>
      )}
      {step.insight && (
        <div className="rounded-lg border-l-2 border-sky-400/60 bg-sky-400/5 px-3 py-2 text-sm text-zinc-300">
          <MathText src={step.insight} />
        </div>
      )}
    </div>
  )
}

/**
 * One step, worked on paper: reveal hints one at a time, then the step itself,
 * then self-grade. The grade drives the review queue.
 */
export function StepWorker({ step, index, total, onGrade }: { step: PlayableStep; index: number; total: number; onGrade: (g: SelfGrade) => void }) {
  const [hintsShown, setHintsShown] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const hintsLeft = step.hints.length - hintsShown
  const suggested: SelfGrade = hintsShown > 0 ? 'hint' : 'got'

  return (
    <div className="rounded-xl border border-amber-400/40 bg-zinc-950 p-4">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-amber-300">
        Step {index + 1} of {total}
      </div>
      <MathText src={step.goal} className="text-[15px] font-medium text-zinc-100" />

      {hintsShown > 0 && (
        <ol className="mt-3 space-y-2">
          {step.hints.slice(0, hintsShown).map((h, i) => (
            <li key={i} className="rounded-lg bg-zinc-900 px-3 py-2 text-sm text-zinc-300">
              <div className="mb-0.5 text-xs font-semibold text-amber-300">Hint {i + 1}</div>
              <MathText src={h} />
            </li>
          ))}
        </ol>
      )}

      {!revealed ? (
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            disabled={hintsLeft === 0}
            onClick={() => setHintsShown((n) => n + 1)}
            className="min-h-12 flex-1 rounded-xl border border-zinc-700 px-3 text-sm font-medium text-zinc-200 active:bg-zinc-800 disabled:opacity-40"
          >
            {hintsLeft > 0 ? `Hint (${hintsLeft} left)` : 'No more hints'}
          </button>
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="min-h-12 flex-1 rounded-xl bg-amber-400 px-3 text-sm font-semibold text-black active:bg-amber-300"
          >
            Show step
          </button>
        </div>
      ) : (
        <>
          <div className="mt-4 border-t border-zinc-800 pt-4">
            <RevealedStep step={step} />
          </div>
          <div className="mt-4">
            <div className="mb-2 text-xs text-zinc-500">How did your paper attempt go?</div>
            <div className="grid grid-cols-3 gap-2">
              {(['got', 'hint', 'missed'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onGrade(g)}
                  className={`min-h-12 rounded-xl border px-1 text-sm font-semibold ${GRADE_META[g].button} ${g === suggested ? 'bg-zinc-900 ring-1 ring-current' : ''}`}
                >
                  {GRADE_META[g].label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
