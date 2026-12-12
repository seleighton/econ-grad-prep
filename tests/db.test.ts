import { describe, expect, it } from 'vitest'
import { State } from 'ts-fsrs'
import { EXPORT_FORMAT, parseProgressExport, scheduleNext } from '../src/lib/db'

describe('review scheduling', () => {
  const now = new Date('2026-12-12T12:00:00Z')

  it('brings missed steps back sooner than steps you got', () => {
    const missed = scheduleNext(undefined, 'p/s', 'p', 'missed', now)
    const hint = scheduleNext(undefined, 'p/s', 'p', 'hint', now)
    const got = scheduleNext(undefined, 'p/s', 'p', 'got', now)
    expect(missed.due).toBeLessThanOrEqual(hint.due)
    expect(hint.due).toBeLessThanOrEqual(got.due)
    expect(missed.due).toBeGreaterThan(now.getTime())
  })

  it('stretches the interval with repeated successes', () => {
    let card = scheduleNext(undefined, 'p/s', 'p', 'got', now)
    const intervals: number[] = []
    for (let i = 0; i < 4; i++) {
      const at = new Date(card.due)
      const next = scheduleNext(card, 'p/s', 'p', 'got', at)
      intervals.push(next.due - at.getTime())
      card = next
    }
    expect(card.state).toBe(State.Review)
    expect(intervals[3]).toBeGreaterThan(intervals[1])
    expect(intervals[3]).toBeGreaterThan(5 * 86_400_000) // more than 5 days after 5 clean reps
  })

  it('round-trips through JSON', () => {
    const card = scheduleNext(undefined, 'p/s', 'p', 'got', now)
    const data = { format: EXPORT_FORMAT, version: 1, exportedAt: now.toISOString(), cards: [card], attempts: [{ id: 1, key: 'p/s', problemId: 'p', grade: 'got', at: now.getTime(), source: 'learn' }], visits: [] }
    expect(parseProgressExport(JSON.parse(JSON.stringify(data)))).toEqual(data)
  })

  it('rejects files that are not progress exports', () => {
    expect(() => parseProgressExport({ hello: 1 })).toThrow(/not a Shadow Price/)
    expect(() => parseProgressExport({ format: EXPORT_FORMAT, version: 99, cards: [], attempts: [], visits: [] })).toThrow(/newer version/)
    expect(() => parseProgressExport({ format: EXPORT_FORMAT, version: 1, cards: [{}], attempts: [], visits: [] })).toThrow(/malformed/)
  })
})
