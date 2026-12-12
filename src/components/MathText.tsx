import katex from 'katex'
import { Fragment, memo, useMemo } from 'react'
import { parseRich, type Piece } from '../lib/richtext'

const cache = new Map<string, string>()

function renderTex(tex: string, displayMode: boolean): string {
  const k = (displayMode ? 'D:' : 'I:') + tex
  let html = cache.get(k)
  if (html === undefined) {
    html = katex.renderToString(tex, { displayMode, throwOnError: false, strict: 'ignore', output: 'html' })
    cache.set(k, html)
  }
  return html
}

function Pieces({ pieces }: { pieces: Piece[] }) {
  return (
    <>
      {pieces.map((p, i) => {
        switch (p.type) {
          case 'text':
            return <Fragment key={i}>{p.text}</Fragment>
          case 'strong':
            return <strong key={i} className="font-semibold text-zinc-50">{p.text}</strong>
          case 'em':
            return <em key={i}>{p.text}</em>
          case 'math':
            return <span key={i} dangerouslySetInnerHTML={{ __html: renderTex(p.tex, false) }} />
          case 'display':
            return <span key={i} className="math-display" dangerouslySetInnerHTML={{ __html: renderTex(p.tex, true) }} />
        }
      })}
    </>
  )
}

/** Renders curriculum rich text: paragraphs, bullets, $inline$ and $$display$$ math. */
export const MathText = memo(function MathText({ src, className = '' }: { src: string; className?: string }) {
  const blocks = useMemo(() => parseRich(src), [src])
  return (
    <div className={`rich space-y-3 leading-relaxed ${className}`}>
      {blocks.map((b, i) =>
        b.type === 'para' ? (
          <div key={i}>
            <Pieces pieces={b.pieces} />
          </div>
        ) : (
          <ul key={i} className="list-disc space-y-1.5 pl-5 marker:text-zinc-500">
            {b.items.map((item, j) => (
              <li key={j}>
                <Pieces pieces={item} />
              </li>
            ))}
          </ul>
        ),
      )}
    </div>
  )
})
