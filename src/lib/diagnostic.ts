import { AREAS, diagnostic, type AreaId } from '../content/diagnostic'

export const IDK = -1

export type Level = 'solid' | 'rusty' | 'rebuild'

export interface AreaResult {
  id: AreaId
  title: string
  correct: number
  idk: number
  total: number
  level: Level
  missedTopics: string[]
}

export function levelFor(correct: number, total: number): Level {
  const f = correct / total
  return f >= 0.75 ? 'solid' : f >= 0.4 ? 'rusty' : 'rebuild'
}

export function scoreRun(answers: Record<string, number>): AreaResult[] {
  return AREAS.map((a) => {
    const qs = diagnostic.filter((q) => q.area === a.id)
    const correct = qs.filter((q) => answers[q.id] === q.answer).length
    const idk = qs.filter((q) => answers[q.id] === IDK).length
    const missedTopics = qs.filter((q) => answers[q.id] !== q.answer).map((q) => q.topic)
    return { id: a.id, title: a.title, correct, idk, total: qs.length, level: levelFor(correct, qs.length), missedTopics }
  })
}

/** Plain-text summary for pasting into a chat. */
export function summaryText(results: AreaResult[], finishedAt: number): string {
  const total = results.reduce((s, r) => s + r.total, 0)
  const correct = results.reduce((s, r) => s + r.correct, 0)
  const lines = [`Shadow Price diagnostic, ${new Date(finishedAt).toISOString().slice(0, 10)}: ${correct}/${total} correct`]
  for (const r of results) {
    const extra = r.missedTopics.length ? `; missed: ${r.missedTopics.join(', ')}` : ''
    const idk = r.idk ? `, ${r.idk} "don't know"` : ''
    lines.push(`- ${r.title}: ${r.correct}/${r.total} (${r.level}${idk})${extra}`)
  }
  return lines.join('\n')
}
