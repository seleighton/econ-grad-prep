import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo, useState } from 'react'
import type { Problem } from '../content/schema'
import { stepKey } from '../content'
import { db, recordGrade, type SelfGrade } from '../lib/db'
import { playableSteps, STRATEGY_LABEL } from '../lib/steps'
import { VerifyBadge } from './Blocks'
import { MathText } from './MathText'
import { GradeChip, RevealedStep, StepWorker } from './StepWorker'

/** Latest self-grade per step key for one problem, from IndexedDB. */
function useLatestGrades(problemId: string) {
  return useLiveQuery(async () => {
    const rows = await db.attempts.where('problemId').equals(problemId).sortBy('at')
    const latest: Record<string, SelfGrade> = {}
    for (const r of rows) latest[r.key] = r.grade
    return latest
  }, [problemId])
}

function StrategyPicker({ problem, onSolved }: { problem: Extract<Problem, { kind: 'proof' }>; onSolved: () => void }) {
  const [picked, setPicked] = useState<string | null>(null)
  // Alphabetical order so the correct answer isn't always first.
  const options = useMemo(() => [...problem.strategies].sort((a, b) => STRATEGY_LABEL[a.strategy].localeCompare(STRATEGY_LABEL[b.strategy])), [problem])
  const choice = options.find((o) => o.strategy === picked)

  return (
    <div className="rounded-xl border border-amber-400/40 bg-zinc-950 p-4">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-amber-300">Choose a strategy</div>
      <div className="mb-3 text-[15px] text-zinc-200">Before writing anything, how will you attack this?</div>
      <div className="grid gap-2">
        {options.map((o) => (
          <button
            key={o.strategy}
            type="button"
            onClick={() => setPicked(o.strategy)}
            className={`min-h-12 rounded-xl border px-4 text-left text-[15px] font-medium ${
              picked === o.strategy ? (o.correct ? 'border-teal-400 bg-teal-400/10 text-teal-200' : 'border-rose-400 bg-rose-400/10 text-rose-200') : 'border-zinc-700 text-zinc-200 active:bg-zinc-800'
            }`}
          >
            {STRATEGY_LABEL[o.strategy]}
          </button>
        ))}
      </div>
      {choice && (
        <div className="mt-3 space-y-3">
          <MathText src={choice.feedback} className={`text-sm ${choice.correct ? 'text-teal-200' : 'text-rose-200'}`} />
          {choice.correct && (
            <button type="button" onClick={onSolved} className="min-h-12 w-full rounded-xl bg-amber-400 font-semibold text-black active:bg-amber-300">
              Start the proof
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export function ProblemPlayer({ problem }: { problem: Problem }) {
  const steps = useMemo(() => playableSteps(problem), [problem])
  const latest = useLatestGrades(problem.id)
  const [open, setOpen] = useState(false)
  const [strategyDone, setStrategyDone] = useState(problem.kind === 'derivation')
  const [session, setSession] = useState<SelfGrade[]>([])
  const [run, setRun] = useState(0) // bump to remount the active StepWorker on restart

  const doneEver = steps.filter((s) => latest?.[stepKey(problem.id, s.id)]).length
  const current = session.length
  const finished = current >= steps.length

  const grade = async (g: SelfGrade) => {
    const step = steps[current]
    setSession((s) => [...s, g])
    await recordGrade(db, stepKey(problem.id, step.id), problem.id, g, 'learn')
  }

  const restart = () => {
    setSession([])
    setStrategyDone(problem.kind === 'derivation')
    setRun((r) => r + 1)
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/60">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex min-h-14 w-full items-start gap-3 p-4 text-left">
        <div className="flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${problem.kind === 'proof' ? 'bg-violet-400/15 text-violet-300' : 'bg-teal-400/15 text-teal-300'}`}>
              {problem.kind === 'proof' ? 'Proof' : 'Derivation'}
            </span>
            <span className="text-xs text-zinc-500">
              {doneEver}/{steps.length} steps attempted
            </span>
          </div>
          <div className="font-semibold text-zinc-100">{problem.title}</div>
        </div>
        <svg className={`mt-1 size-5 shrink-0 text-zinc-500 transition-transform ${open ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
        </svg>
      </button>

      {open && (
        <div className="space-y-4 border-t border-zinc-800 p-4">
          <MathText src={problem.kind === 'proof' ? problem.statement : problem.prompt} className="text-[15px] text-zinc-100" />
          {problem.verify && <VerifyBadge verify={problem.verify} />}
          <p className="text-xs text-zinc-500">Work each step on paper first. Reveal hints only when stuck, then grade yourself honestly; that drives your review queue.</p>

          {problem.kind === 'proof' && !strategyDone && <StrategyPicker key={run} problem={problem} onSolved={() => setStrategyDone(true)} />}

          {strategyDone && (
            <ol className="space-y-3">
              {steps.slice(0, current).map((s, i) => (
                <li key={s.id} className="rounded-xl border border-zinc-800 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Step {i + 1}</span>
                    <GradeChip grade={session[i]} />
                  </div>
                  <RevealedStep step={s} />
                </li>
              ))}
              {!finished && (
                <li>
                  <StepWorker key={`${run}-${current}`} step={steps[current]} index={current} total={steps.length} onGrade={grade} />
                </li>
              )}
            </ol>
          )}

          {finished && (
            <div className="space-y-3">
              {problem.takeaway && (
                <div className="rounded-xl border border-teal-400/30 bg-teal-400/5 p-4">
                  <div className="mb-1 text-sm font-semibold text-teal-300">Takeaway</div>
                  <MathText src={problem.takeaway} className="text-[15px] text-zinc-200" />
                </div>
              )}
              <button type="button" onClick={restart} className="min-h-12 w-full rounded-xl border border-zinc-700 font-medium text-zinc-200 active:bg-zinc-800">
                Work it again
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
