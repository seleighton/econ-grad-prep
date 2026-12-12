import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import type { Module, Section } from '../content/schema'
import { sectionProblems, stepKey } from '../content'
import { db, type SelfGrade } from './db'

/** Latest self-grade for every step key that has ever been attempted. */
export function useLatestGrades(): Map<string, SelfGrade> | undefined {
  return useLiveQuery(async () => {
    const latest = new Map<string, SelfGrade>()
    await db.attempts.orderBy('at').each((a) => void latest.set(a.key, a.grade))
    return latest
  })
}

export function sectionStepKeys(section: Section): string[] {
  return sectionProblems(section).flatMap((p) => p.steps.map((s) => stepKey(p.id, s.id)))
}

export function moduleStepKeys(module: Module): string[] {
  return module.sections.flatMap(sectionStepKeys)
}

export function fractionDone(keys: string[], latest: Map<string, SelfGrade> | undefined) {
  if (!latest || keys.length === 0) return 0
  return keys.filter((k) => latest.has(k)).length / keys.length
}

/** A timestamp that advances every minute, so "due now" queries refresh on their own. */
export function useNow(intervalMs = 60_000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}

export function useDueCount(): number {
  const now = useNow()
  return useLiveQuery(() => db.cards.where('due').belowOrEqual(now).count(), [now], 0)
}
