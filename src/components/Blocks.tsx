import { useState, type ReactNode } from 'react'
import type { Block, VerifyRef } from '../content/schema'
import { MathText } from './MathText'
import { ProblemPlayer } from './ProblemPlayer'
import { LagrangeGraph } from './LagrangeGraph'
import { QuickCheck } from './QuickCheck'

export function VerifyBadge({ verify }: { verify: VerifyRef }) {
  return (
    <div className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-xs text-amber-200/90">
      <span className="font-semibold">Check against:</span> {verify.source}
      {verify.note && <div className="mt-1 text-amber-200/70">{verify.note}</div>}
    </div>
  )
}

/** Expandable drawer used for Math Refreshers and other optional detail. */
export function Drawer({ title, label, children, defaultOpen = false }: { title: string; label: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex min-h-12 w-full items-center gap-3 px-4 py-3 text-left"
      >
        <span className="rounded-md bg-zinc-800 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-zinc-300">{label}</span>
        <span className="flex-1 font-medium text-zinc-200">{title}</span>
        <svg className={`size-5 shrink-0 text-zinc-500 transition-transform ${open ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
        </svg>
      </button>
      {open && <div className="border-t border-zinc-800 px-4 py-4 text-[15px] text-zinc-300">{children}</div>}
    </div>
  )
}

export function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'text':
      return <MathText src={block.body} className="text-[15px] text-zinc-300" />
    case 'bridge':
      return (
        <div className="rounded-xl border border-sky-400/25 bg-sky-400/5 p-4">
          <div className="mb-2 text-sm font-semibold text-sky-300">{block.title}</div>
          <MathText src={block.body} className="text-[15px] text-zinc-300" />
        </div>
      )
    case 'definition':
      return (
        <div className="rounded-xl border border-zinc-700 bg-zinc-950 p-4">
          <div className="mb-2 text-sm font-semibold text-amber-300">{block.title}</div>
          <MathText src={block.body} className="text-[15px] text-zinc-200" />
          {block.verify && <VerifyBadge verify={block.verify} />}
        </div>
      )
    case 'refresher':
      return (
        <Drawer title={block.title} label="Refresher">
          <MathText src={block.body} />
          {block.verify && <VerifyBadge verify={block.verify} />}
        </Drawer>
      )
    case 'problem':
      return <ProblemPlayer problem={block.problem} />
    case 'quickcheck':
      return <QuickCheck title={block.title} questions={block.questions} />
    case 'example':
      return (
        <div className="rounded-xl border border-zinc-700 bg-zinc-950 p-4">
          <div className="mb-2 text-sm font-semibold text-violet-300">Worked example: {block.title}</div>
          <MathText src={block.problem} className="text-[15px] text-zinc-100" />
          <div className="mt-3">
            <Drawer title="Show the solution" label="Solution">
              <MathText src={block.solution} />
            </Drawer>
          </div>
        </div>
      )
    case 'graph':
      return (
        <div className="space-y-3">
          <LagrangeGraph />
          {block.caption && <MathText src={block.caption} className="text-sm text-zinc-400" />}
        </div>
      )
  }
}
