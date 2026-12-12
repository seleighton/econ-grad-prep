import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useRef, useState } from 'react'
import { Page, ProgressBar } from '../components/Layout'
import { modules } from '../content'
import { db, exportProgress, importProgress, isPersisted, parseProgressExport, requestPersistence, resetProgress } from '../lib/db'
import { fractionDone, sectionStepKeys, useDueCount, useLatestGrades } from '../lib/progress'

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-400">{title}</h2>
      {children}
    </section>
  )
}

export function ProgressScreen() {
  const latest = useLatestGrades()
  const due = useDueCount()
  const attempts = useLiveQuery(() => db.attempts.count(), [], 0)
  const [persisted, setPersisted] = useState<boolean | null>(null)
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    void isPersisted().then(setPersisted)
  }, [])

  const counts = { got: 0, hint: 0, missed: 0 }
  latest?.forEach((g) => counts[g]++)

  const doExport = async () => {
    const data = await exportProgress(db)
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `shadow-price-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
    setMessage({ ok: true, text: `Exported ${data.attempts.length} attempts and ${data.cards.length} review cards.` })
  }

  const doImport = async (file: File) => {
    try {
      const data = parseProgressExport(JSON.parse(await file.text()))
      await importProgress(db, data)
      setMessage({ ok: true, text: `Imported ${data.attempts.length} attempts and ${data.cards.length} review cards from ${data.exportedAt.slice(0, 10)}.` })
    } catch (e) {
      setMessage({ ok: false, text: e instanceof SyntaxError ? 'That file is not valid JSON.' : (e as Error).message })
    }
  }

  return (
    <Page title="Progress" subtitle="Your data stays on this device">
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          ['Due now', due, 'text-rose-300'],
          ['Steps tried', latest?.size ?? 0, 'text-amber-300'],
          ['Attempts', attempts, 'text-teal-300'],
        ].map(([label, n, color]) => (
          <div key={label as string} className="rounded-2xl border border-zinc-800 bg-zinc-950 py-3">
            <div className={`font-mono text-2xl tabular-nums ${color}`}>{n}</div>
            <div className="text-[11px] text-zinc-500">{label}</div>
          </div>
        ))}
      </div>

      <Card title="Latest grade per step">
        <div className="flex h-3 overflow-hidden rounded-full bg-zinc-800">
          {(latest?.size ?? 0) > 0 &&
            (['got', 'hint', 'missed'] as const).map((g) => (
              <div key={g} className={g === 'got' ? 'bg-teal-400' : g === 'hint' ? 'bg-amber-400' : 'bg-rose-400'} style={{ width: `${(counts[g] / latest!.size) * 100}%` }} />
            ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-zinc-400">
          <span><span className="text-teal-300">●</span> Got it {counts.got}</span>
          <span><span className="text-amber-300">●</span> Needed hint {counts.hint}</span>
          <span><span className="text-rose-300">●</span> Missed {counts.missed}</span>
        </div>
      </Card>

      {modules.map((m) => (
        <Card key={m.id} title={`Module ${m.number}`}>
          <ul className="space-y-3">
            {m.sections.map((s) => {
              const f = fractionDone(sectionStepKeys(s), latest)
              return (
                <li key={s.id}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-zinc-300">{s.title}</span>
                    <span className="font-mono text-xs tabular-nums text-zinc-500">{Math.round(f * 100)}%</span>
                  </div>
                  <ProgressBar value={f} />
                </li>
              )
            })}
          </ul>
        </Card>
      ))}

      <Card title="Protect your progress">
        <p className="text-sm text-zinc-400">
          Progress lives in this browser's storage. Persistent storage asks Chrome not to clear it when space runs low; a backup file covers everything else, such as a new phone.
        </p>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-zinc-900 px-3 py-2 text-sm">
          <span className="text-zinc-300">Persistent storage</span>
          {persisted ? (
            <span className="font-semibold text-teal-300">On</span>
          ) : (
            <button type="button" className="min-h-10 rounded-lg px-3 font-semibold text-amber-300 active:bg-zinc-800" onClick={() => void requestPersistence().then(setPersisted)}>
              {persisted === false ? 'Turn on' : '…'}
            </button>
          )}
        </div>
        {persisted === false && <p className="mt-2 text-xs text-zinc-500">If Chrome declines, install the app to your home screen and try again; installed apps are usually granted it.</p>}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => void doExport()} className="min-h-12 rounded-xl bg-amber-400 font-semibold text-black active:bg-amber-300">
            Export backup
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} className="min-h-12 rounded-xl border border-zinc-700 font-semibold text-zinc-200 active:bg-zinc-800">
            Import backup
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void doImport(f)
              e.target.value = ''
            }}
          />
        </div>
        <p className="mt-2 text-xs text-zinc-500">Importing replaces all progress on this device with the file's contents.</p>
        {message && <p className={`mt-3 text-sm ${message.ok ? 'text-teal-300' : 'text-rose-300'}`}>{message.text}</p>}
      </Card>

      <Card title="Reset">
        {!confirmReset ? (
          <button type="button" onClick={() => setConfirmReset(true)} className="min-h-12 w-full rounded-xl border border-rose-500/40 font-medium text-rose-300 active:bg-rose-500/10">
            Erase all progress…
          </button>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-rose-200">This deletes every attempt and review card on this device. Export a backup first if you might want it.</p>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setConfirmReset(false)} className="min-h-12 rounded-xl border border-zinc-700 font-medium text-zinc-200">
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void resetProgress(db).then(() => {
                  setConfirmReset(false)
                  setMessage({ ok: true, text: 'All progress erased.' })
                })}
                className="min-h-12 rounded-xl bg-rose-500 font-semibold text-white"
              >
                Erase
              </button>
            </div>
          </div>
        )}
      </Card>
    </Page>
  )
}
