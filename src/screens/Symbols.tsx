import katex from 'katex'
import { useNavigate } from 'react-router'
import { Page } from '../components/Layout'
import { MathText } from '../components/MathText'
import { glossary } from '../content/glossary'

export function SymbolsScreen() {
  const navigate = useNavigate()
  return (
    <Page title="Symbols" subtitle="Notation glossary">
      <button type="button" onClick={() => navigate(-1)} className="min-h-11 text-sm font-medium text-amber-300">
        ← Back to where you were
      </button>
      {glossary.map((g) => (
        <section key={g.title}>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">{g.title}</h2>
          <ul className="divide-y divide-zinc-900 rounded-2xl border border-zinc-800 bg-zinc-950">
            {g.entries.map((e) => (
              <li key={e.name} className="flex gap-4 px-4 py-3">
                <div
                  className="w-28 shrink-0 overflow-x-auto whitespace-nowrap pt-0.5 text-lg text-amber-200"
                  dangerouslySetInnerHTML={{ __html: katex.renderToString(e.tex, { throwOnError: false, strict: 'ignore' }) }}
                />
                <div className="min-w-0 flex-1 text-sm">
                  <div className="font-semibold text-zinc-100">{e.name}</div>
                  <MathText src={e.meaning} className="mt-0.5 text-zinc-400" />
                  {e.example && <MathText src={e.example} className="mt-1 text-zinc-500" />}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Page>
  )
}
