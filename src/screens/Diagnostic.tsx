import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link } from 'react-router'
import { Page, ProgressBar } from '../components/Layout'
import { MathText } from '../components/MathText'
import { diagnostic } from '../content/diagnostic'
import { db, type DiagnosticRun } from '../lib/db'
import { IDK, scoreRun, summaryText, type Level } from '../lib/diagnostic'

const LEVEL: Record<Level, { label: string; className: string }> = {
  solid: { label: 'Solid', className: 'bg-teal-400/15 text-teal-300' },
  rusty: { label: 'Rusty', className: 'bg-amber-400/15 text-amber-300' },
  rebuild: { label: 'Rebuild', className: 'bg-rose-400/15 text-rose-300' },
}

function Results({ run, onRetake }: { run: DiagnosticRun; onRetake: () => void }) {
  const results = scoreRun(run.answers)
  const text = summaryText(results, run.finishedAt)
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  return (
    <>
      <p className="text-[15px] text-zinc-300">
        Here is where your foundations stand. Tap <strong className="text-zinc-50">Copy results</strong> and paste them into our chat, and I'll build Module 0 around the gaps.
      </p>
      <button type="button" onClick={() => void copy()} className="min-h-12 w-full rounded-xl bg-amber-400 font-semibold text-black active:bg-amber-300">
        {copied ? 'Copied ✓' : 'Copy results'}
      </button>
      <ul className="space-y-3">
        {results.map((r) => (
          <li key={r.id} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-semibold text-zinc-100">{r.title}</span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${LEVEL[r.level].className}`}>{LEVEL[r.level].label}</span>
            </div>
            <ProgressBar value={r.correct / r.total} />
            <div className="mt-2 text-xs text-zinc-400">
              {r.correct}/{r.total} correct{r.idk ? ` · ${r.idk} "don't know"` : ''}
              {r.missedTopics.length > 0 && <div className="mt-1 text-zinc-500">To review: {r.missedTopics.join(', ')}</div>}
            </div>
          </li>
        ))}
      </ul>
      <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl bg-zinc-950 p-3 text-xs text-zinc-400">{text}</pre>
      <button type="button" onClick={onRetake} className="min-h-12 w-full rounded-xl border border-zinc-700 font-medium text-zinc-200 active:bg-zinc-800">
        Retake the diagnostic
      </button>
    </>
  )
}

function Quiz({ onDone }: { onDone: (answers: Record<string, number>) => void }) {
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const q = diagnostic[i]
  const picked = answers[q.id]
  const answered = picked !== undefined

  const pick = (choice: number) => {
    if (!answered) setAnswers((a) => ({ ...a, [q.id]: choice }))
  }
  const next = () => {
    if (i + 1 < diagnostic.length) {
      setI(i + 1)
      window.scrollTo(0, 0)
    } else onDone(answers)
  }

  return (
    <>
      <div>
        <div className="mb-1 flex justify-between text-xs text-zinc-500">
          <span>Question {i + 1} of {diagnostic.length}</span>
        </div>
        <ProgressBar value={i / diagnostic.length} />
      </div>
      <MathText src={q.prompt} className="text-[17px] text-zinc-100" />
      <div className="grid gap-2">
        {q.options.map((o, k) => {
          let style = 'border-zinc-700 text-zinc-200 active:bg-zinc-800'
          if (answered && k === q.answer) style = 'border-teal-400 bg-teal-400/10 text-teal-100'
          else if (answered && k === picked) style = 'border-rose-400 bg-rose-400/10 text-rose-100'
          else if (answered) style = 'border-zinc-800 text-zinc-500'
          return (
            <button key={k} type="button" onClick={() => pick(k)} disabled={answered} className={`min-h-14 rounded-xl border px-4 py-2 text-left text-[15px] ${style}`}>
              <MathText src={o} />
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => pick(IDK)}
          disabled={answered}
          className={`min-h-12 rounded-xl border border-dashed px-4 text-[15px] ${picked === IDK ? 'border-zinc-400 text-zinc-200' : 'border-zinc-700 text-zinc-400'} disabled:opacity-60`}
        >
          I don't know
        </button>
      </div>
      {answered && (
        <div className="space-y-3">
          <div className={`rounded-xl p-4 text-sm ${picked === q.answer ? 'bg-teal-400/10' : 'bg-zinc-900'}`}>
            <div className={`mb-1 font-semibold ${picked === q.answer ? 'text-teal-300' : 'text-zinc-200'}`}>
              {picked === q.answer ? 'Correct.' : picked === IDK ? 'No problem. Here is the idea:' : 'Not quite.'}
            </div>
            <MathText src={q.explanation} className="text-zinc-300" />
          </div>
          <button type="button" onClick={next} className="min-h-12 w-full rounded-xl bg-amber-400 font-semibold text-black active:bg-amber-300">
            {i + 1 < diagnostic.length ? 'Next question' : 'See my results'}
          </button>
        </div>
      )}
    </>
  )
}

export function DiagnosticScreen() {
  const latest = useLiveQuery(() => db.diagnostics.orderBy('finishedAt').last())
  const [mode, setMode] = useState<'auto' | 'quiz'>('auto')

  const finish = async (answers: Record<string, number>) => {
    await db.diagnostics.add({ finishedAt: Date.now(), answers })
    setMode('auto')
    window.scrollTo(0, 0)
  }

  return (
    <Page title="Foundations diagnostic" subtitle="About 15 minutes" back="/">
      {mode === 'quiz' ? (
        <Quiz onDone={(a) => void finish(a)} />
      ) : latest ? (
        <Results run={latest} onRetake={() => setMode('quiz')} />
      ) : (
        <>
          <MathText
            className="text-[15px] text-zinc-300"
            src={t`${diagnostic.length} short questions across seven areas: notation and logic, algebra, single-variable and multivariable calculus, linear algebra, limits and series, and reading proofs.

- No time limit. Use paper if you like.
- **Tap "I don't know" rather than guessing.** A guess that happens to be right hides a gap, and the point is to find the gaps.
- You will see the answer and a one-line explanation after each question.`}
          />
          <button type="button" onClick={() => setMode('quiz')} className="min-h-12 w-full rounded-xl bg-amber-400 font-semibold text-black active:bg-amber-300">
            Start
          </button>
          <Link to="/" className="block text-center text-sm text-zinc-500">
            Maybe later
          </Link>
        </>
      )}
    </Page>
  )
}

function t(strings: TemplateStringsArray, ...values: unknown[]) {
  return String.raw(strings, ...values)
}
