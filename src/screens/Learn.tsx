import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { BlockView } from '../components/Blocks'
import { Page, ProgressBar } from '../components/Layout'
import { findModule, modules } from '../content'
import { db, recordVisit } from '../lib/db'
import { fractionDone, moduleStepKeys, sectionStepKeys, useLatestGrades } from '../lib/progress'

export function LearnHome() {
  const latest = useLatestGrades()
  const diag = useLiveQuery(() => db.diagnostics.count(), [], 0)
  return (
    <Page title="Shadow Price" subtitle="Math for econ grad school">
      <p className="text-[15px] text-zinc-400">
        Rigorous prep for an economics MS and PhD. Work each problem on paper, reveal hints one at a time, and grade yourself. Missed steps come back in Review.
      </p>
      <Link to="/diagnostic" className={`block rounded-2xl border p-4 active:bg-zinc-900 ${diag ? 'border-zinc-800 bg-zinc-950' : 'border-amber-400/50 bg-amber-400/5'}`}>
        <div className="text-xs font-semibold uppercase tracking-wide text-amber-300">{diag ? 'Diagnostic results' : 'Start here'}</div>
        <div className="mt-1 font-semibold text-zinc-50">Foundations diagnostic</div>
        <p className="mt-1 text-sm text-zinc-400">
          {diag ? 'See where your foundations stand, copy the results, or retake it.' : 'About 15 minutes. Finds which foundations (algebra, calculus, linear algebra, notation) need refreshing before Module 1.'}
        </p>
      </Link>
      {modules.map((m) => (
        <Link key={m.id} to={`/m/${m.id}`} className="block rounded-2xl border border-zinc-800 bg-zinc-950 p-4 active:bg-zinc-900">
          <div className="text-xs font-semibold uppercase tracking-wide text-amber-300">Module {m.number}</div>
          <div className="mt-1 text-lg font-semibold text-zinc-50">{m.title}</div>
          <p className="mt-1 text-sm text-zinc-400">{m.description}</p>
          <div className="mt-3">
            <ProgressBar value={fractionDone(moduleStepKeys(m), latest)} />
          </div>
        </Link>
      ))}
    </Page>
  )
}

export function ModuleScreen() {
  const { moduleId } = useParams()
  const module = findModule(moduleId)
  const latest = useLatestGrades()
  if (!module) return <NotFound />
  return (
    <Page title={module.title} subtitle={`Module ${module.number}`} back="/">
      <ol className="space-y-3">
        {module.sections.map((s, i) => (
          <li key={s.id}>
            <Link to={`/m/${module.id}/${s.id}`} className="flex gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-4 active:bg-zinc-900">
              <div className="grid size-9 shrink-0 place-items-center rounded-full bg-zinc-900 font-mono text-sm text-amber-300">{i + 1}</div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-zinc-100">{s.title}</div>
                <p className="mt-0.5 text-sm text-zinc-400">{s.summary}</p>
                <div className="mt-3">
                  <ProgressBar value={fractionDone(sectionStepKeys(s), latest)} />
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  )
}

export function SectionScreen() {
  const { moduleId, sectionId } = useParams()
  const module = findModule(moduleId)
  const idx = module?.sections.findIndex((s) => s.id === sectionId) ?? -1
  const section = module?.sections[idx]

  useEffect(() => {
    if (module && section) void recordVisit(db, `${module.id}/${section.id}`)
    window.scrollTo(0, 0)
  }, [module, section])

  if (!module || !section) return <NotFound />
  const prev = module.sections[idx - 1]
  const next = module.sections[idx + 1]

  return (
    <Page title={section.title} subtitle={`Module ${module.number} · Section ${idx + 1}`} back={`/m/${module.id}`}>
      {section.blocks.map((b, i) => (
        <BlockView key={`${section.id}-${i}`} block={b} />
      ))}
      <div className="grid grid-cols-2 gap-3 pt-4">
        {prev ? (
          <Link to={`/m/${module.id}/${prev.id}`} className="flex min-h-14 flex-col justify-center rounded-xl border border-zinc-800 px-3 active:bg-zinc-900">
            <span className="text-[11px] text-zinc-500">Previous</span>
            <span className="truncate text-sm text-zinc-200">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/m/${module.id}/${next.id}`} className="flex min-h-14 flex-col justify-center rounded-xl border border-zinc-800 px-3 text-right active:bg-zinc-900">
            <span className="text-[11px] text-zinc-500">Next</span>
            <span className="truncate text-sm text-zinc-200">{next.title}</span>
          </Link>
        )}
      </div>
    </Page>
  )
}

export function NotFound() {
  return (
    <Page title="Not found" back="/">
      <p className="text-zinc-400">That page doesn't exist.</p>
    </Page>
  )
}
