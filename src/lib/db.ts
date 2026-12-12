import Dexie, { type EntityTable } from 'dexie'
import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card, type Grade } from 'ts-fsrs'

/** How the learner graded their own attempt at one step. */
export type SelfGrade = 'got' | 'hint' | 'missed'

export const GRADE_TO_RATING: Record<SelfGrade, Grade> = {
  got: Rating.Good,
  hint: Rating.Hard,
  missed: Rating.Again,
}

/** An FSRS review card for one step. Dates are epoch milliseconds so JSON export is trivial. */
export interface ReviewCard {
  key: string // `${problemId}/${stepId}`
  problemId: string
  due: number
  stability: number
  difficulty: number
  elapsed_days: number
  scheduled_days: number
  learning_steps: number
  reps: number
  lapses: number
  state: State
  last_review: number | null
}

export interface Attempt {
  id?: number
  key: string
  problemId: string
  grade: SelfGrade
  at: number
  source: 'learn' | 'review'
}

export interface Visit {
  sectionKey: string // `${moduleId}/${sectionId}`
  lastVisited: number
}

/** One completed foundations diagnostic. answers maps question id to option index, or -1 for "I don't know". */
export interface DiagnosticRun {
  id?: number
  finishedAt: number
  answers: Record<string, number>
}

/** One pen stroke. Coordinates are divided by the pad width, so ink scales with the screen. */
export interface ScratchStroke {
  color: string
  /** Line width as a fraction of pad width. */
  width: number
  eraser: boolean
  /** Flat list of x, y pairs. */
  points: number[]
}

/** Handwritten scratch work for one page of the app. */
export interface ScratchPage {
  key: string
  strokes: ScratchStroke[]
  updatedAt: number
}

export class EconPrepDB extends Dexie {
  cards!: EntityTable<ReviewCard, 'key'>
  attempts!: EntityTable<Attempt, 'id'>
  visits!: EntityTable<Visit, 'sectionKey'>
  diagnostics!: EntityTable<DiagnosticRun, 'id'>
  scratch!: EntityTable<ScratchPage, 'key'>

  constructor(name = 'econ-prep') {
    super(name)
    this.version(1).stores({
      cards: 'key, problemId, due',
      attempts: '++id, key, problemId, at',
      visits: 'sectionKey, lastVisited',
    })
    this.version(2).stores({ diagnostics: '++id, finishedAt' })
    this.version(3).stores({ scratch: 'key, updatedAt' })
  }
}

export const db = new EconPrepDB()

const scheduler = fsrs(generatorParameters({ enable_fuzz: true }))

function toFsrs(c: ReviewCard): Card {
  return {
    due: new Date(c.due),
    stability: c.stability,
    difficulty: c.difficulty,
    elapsed_days: c.elapsed_days,
    scheduled_days: c.scheduled_days,
    learning_steps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    last_review: c.last_review == null ? undefined : new Date(c.last_review),
  }
}

function fromFsrs(key: string, problemId: string, c: Card): ReviewCard {
  return {
    key,
    problemId,
    due: c.due.getTime(),
    stability: c.stability,
    difficulty: c.difficulty,
    elapsed_days: c.elapsed_days,
    scheduled_days: c.scheduled_days,
    learning_steps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    last_review: c.last_review ? c.last_review.getTime() : null,
  }
}

/** Pure scheduling step, exported for tests. */
export function scheduleNext(existing: ReviewCard | undefined, key: string, problemId: string, grade: SelfGrade, now: Date): ReviewCard {
  const card = existing ? toFsrs(existing) : createEmptyCard(now)
  const { card: next } = scheduler.next(card, now, GRADE_TO_RATING[grade])
  return fromFsrs(key, problemId, next)
}

/** Record a self-graded attempt and reschedule the step's review card. */
export async function recordGrade(database: EconPrepDB, key: string, problemId: string, grade: SelfGrade, source: Attempt['source'], now = new Date()) {
  await database.transaction('rw', database.cards, database.attempts, async () => {
    const existing = await database.cards.get(key)
    await database.cards.put(scheduleNext(existing, key, problemId, grade, now))
    await database.attempts.add({ key, problemId, grade, at: now.getTime(), source })
  })
}

export async function recordVisit(database: EconPrepDB, sectionKey: string) {
  await database.visits.put({ sectionKey, lastVisited: Date.now() })
}

// ---------- Export / import ----------

export const EXPORT_FORMAT = 'econ-prep-progress'
export const EXPORT_VERSION = 1

export interface ProgressExport {
  format: typeof EXPORT_FORMAT
  version: number
  exportedAt: string
  cards: ReviewCard[]
  attempts: Attempt[]
  visits: Visit[]
  diagnostics?: DiagnosticRun[]
  scratch?: ScratchPage[]
}

export async function exportProgress(database: EconPrepDB): Promise<ProgressExport> {
  const [cards, attempts, visits, diagnostics, scratch] = await Promise.all([
    database.cards.toArray(),
    database.attempts.toArray(),
    database.visits.toArray(),
    database.diagnostics.toArray(),
    database.scratch.toArray(),
  ])
  return { format: EXPORT_FORMAT, version: EXPORT_VERSION, exportedAt: new Date().toISOString(), cards, attempts, visits, diagnostics, scratch }
}

/** Validate an untrusted parsed JSON value. Throws with a readable message. */
export function parseProgressExport(value: unknown): ProgressExport {
  const v = value as Partial<ProgressExport> | null
  if (!v || typeof v !== 'object' || v.format !== EXPORT_FORMAT) throw new Error('This file is not a Shadow Price progress export.')
  if (typeof v.version !== 'number' || v.version > EXPORT_VERSION) throw new Error('This export comes from a newer version of the app. Update the app first.')
  if (!Array.isArray(v.cards) || !Array.isArray(v.attempts) || !Array.isArray(v.visits)) throw new Error('The export file is missing data.')
  for (const c of v.cards) {
    if (typeof c?.key !== 'string' || typeof c.due !== 'number' || typeof c.state !== 'number') throw new Error('The export contains a malformed review card.')
  }
  for (const a of v.attempts) {
    if (typeof a?.key !== 'string' || !['got', 'hint', 'missed'].includes(a.grade) || typeof a.at !== 'number') throw new Error('The export contains a malformed attempt.')
  }
  if (v.diagnostics !== undefined && !Array.isArray(v.diagnostics)) throw new Error('The export contains malformed diagnostic results.')
  if (v.scratch !== undefined && !Array.isArray(v.scratch)) throw new Error('The export contains malformed scratchpad pages.')
  return v as ProgressExport
}

/** Replace all progress with the contents of an export. */
export async function importProgress(database: EconPrepDB, data: ProgressExport) {
  await database.transaction('rw', [database.cards, database.attempts, database.visits, database.diagnostics, database.scratch], async () => {
    await Promise.all([database.cards.clear(), database.attempts.clear(), database.visits.clear(), database.diagnostics.clear(), database.scratch.clear()])
    await database.cards.bulkPut(data.cards)
    await database.attempts.bulkPut(data.attempts)
    await database.visits.bulkPut(data.visits)
    await database.diagnostics.bulkPut(data.diagnostics ?? [])
    await database.scratch.bulkPut(data.scratch ?? [])
  })
}

export async function resetProgress(database: EconPrepDB) {
  await database.transaction('rw', [database.cards, database.attempts, database.visits, database.diagnostics, database.scratch], async () => {
    await Promise.all([database.cards.clear(), database.attempts.clear(), database.visits.clear(), database.diagnostics.clear(), database.scratch.clear()])
  })
}

// ---------- Persistent storage ----------

/** Ask the browser not to evict our IndexedDB under storage pressure. */
export async function requestPersistence(): Promise<boolean> {
  if (!navigator.storage?.persist) return false
  if (await navigator.storage.persisted()) return true
  return navigator.storage.persist()
}

export async function isPersisted(): Promise<boolean> {
  return (await navigator.storage?.persisted?.()) ?? false
}
