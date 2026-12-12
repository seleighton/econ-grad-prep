import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { Drawer } from '../components/Blocks'
import { Page } from '../components/Layout'
import { MathText } from '../components/MathText'
import { RevealedStep, StepWorker } from '../components/StepWorker'
import { problemIndex } from '../content'
import { db, recordGrade, type ReviewCard } from '../lib/db'
import { useNow } from '../lib/progress'
import { playableSteps } from '../lib/steps'

function describeWhen(ms: number) {
  const mins = Math.round((ms - Date.now()) / 60_000)
  if (mins < 60) return `in ${Math.max(1, mins)} min`
  const hours = Math.round(mins / 60)
  if (hours < 36) return `in ${hours} h`
  return `on ${new Date(ms).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}`
}

function ReviewItem({ card }: { card: ReviewCard }) {
  const ref = problemIndex.get(card.problemId)
  const stepId = card.key.slice(card.problemId.length + 1)
  if (!ref) {
    // Content was removed or renamed in an update; drop the orphaned card.
    void db.cards.delete(card.key)
    return null
  }
  const steps = playableSteps(ref.problem)
  const idx = steps.findIndex((s) => s.id === stepId)
  if (idx < 0) {
    void db.cards.delete(card.key)
    return null
  }
  const p = ref.problem
  return (
    <div className="space-y-3">
      <div>
        <div className="text-xs font-medium uppercase tracking-wide text-zinc-500">{ref.section.title}</div>
        <div className="text-lg font-semibold text-zinc-50">{p.title}</div>
      </div>
      <Drawer title={p.kind === 'proof' ? 'Statement' : 'Problem'} label="Context" defaultOpen>
        <MathText src={p.kind === 'proof' ? p.statement : p.prompt} />
      </Drawer>
      {idx > 0 && (
        <Drawer title={`Steps 1–${idx}`} label="Earlier">
          <ol className="space-y-4">
            {steps.slice(0, idx).map((s, i) => (
              <li key={s.id}>
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">Step {i + 1}</div>
                <RevealedStep step={s} />
              </li>
            ))}
          </ol>
        </Drawer>
      )}
      <StepWorker
        key={`${card.key}-${card.reps}`}
        step={steps[idx]}
        index={idx}
        total={steps.length}
        onGrade={(g) => void recordGrade(db, card.key, card.problemId, g, 'review')}
      />
    </div>
  )
}

export function ReviewScreen() {
  const now = useNow(30_000)
  const due = useLiveQuery(() => db.cards.where('due').belowOrEqual(now).sortBy('due'), [now])
  const next = useLiveQuery(() => db.cards.where('due').above(now).first(), [now])
  const total = useLiveQuery(() => db.cards.count(), [], 0)

  return (
    <Page title="Review" subtitle={due && due.length > 0 ? `${due.length} step${due.length === 1 ? '' : 's'} due` : 'Spaced repetition'}>
      {due === undefined ? null : due.length > 0 ? (
        <ReviewItem card={due[0]} />
      ) : (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-[15px] text-zinc-300">
          {total === 0 ? (
            <>
              <p>Nothing to review yet.</p>
              <p className="mt-2 text-zinc-400">
                Every step you grade in <Link to="/" className="text-amber-300 underline">Learn</Link> gets scheduled here. Steps you missed come back within minutes; steps you nailed come back days later, then weeks.
              </p>
            </>
          ) : (
            <>
              <p className="font-medium text-zinc-100">All caught up.</p>
              <p className="mt-2 text-zinc-400">
                {total} steps scheduled.{next ? ` Next one is due ${describeWhen(next.due)}.` : ''}
              </p>
            </>
          )}
        </div>
      )}
    </Page>
  )
}
