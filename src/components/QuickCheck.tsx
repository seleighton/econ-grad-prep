import { useState } from 'react'
import type { QuickQuestion } from '../content/schema'
import { McQuestion } from './McQuestion'

export function QuickCheck({ title = 'Quick check', questions }: { title?: string; questions: QuickQuestion[] }) {
  const [picked, setPicked] = useState<(number | undefined)[]>(() => questions.map(() => undefined))
  const answered = picked.filter((p) => p !== undefined).length
  const correct = picked.filter((p, i) => p === questions[i].answer).length

  return (
    <section className="rounded-2xl border border-teal-400/25 bg-zinc-950 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-md bg-teal-400/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-teal-300">{title}</span>
        {answered > 0 && (
          <span className="text-xs text-zinc-500">
            {correct}/{answered} right
          </span>
        )}
      </div>
      <ol className="space-y-6">
        {questions.map((q, i) => (
          <li key={i}>
            <McQuestion {...q} picked={picked[i]} onPick={(c) => setPicked((p) => p.map((v, j) => (j === i ? c : v)))} />
          </li>
        ))}
      </ol>
      {answered === questions.length && (
        <button type="button" onClick={() => setPicked(questions.map(() => undefined))} className="mt-4 min-h-11 w-full rounded-xl border border-zinc-700 text-sm text-zinc-300 active:bg-zinc-800">
          Reset these questions
        </button>
      )}
    </section>
  )
}
