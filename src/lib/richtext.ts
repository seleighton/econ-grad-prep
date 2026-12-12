/**
 * Tiny parser for the curriculum's rich-text format (see content/schema.ts).
 * Kept separate from React so tests can walk every math string in the content.
 */

export type Inline =
  | { type: 'text'; text: string }
  | { type: 'strong'; text: string }
  | { type: 'em'; text: string }
  | { type: 'math'; tex: string }

export type Piece = Inline | { type: 'display'; tex: string }

export type RichBlock = { type: 'para'; pieces: Piece[] } | { type: 'list'; items: Piece[][] }

const MATH = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g
const EMPH = /(\*\*[^*]+\*\*|\*[^*\n]+\*)/g

export function parseInline(src: string): Piece[] {
  const out: Piece[] = []
  for (const part of src.split(MATH)) {
    if (!part) continue
    if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
      out.push({ type: 'display', tex: part.slice(2, -2).trim() })
    } else if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      out.push({ type: 'math', tex: part.slice(1, -1) })
    } else {
      for (const t of part.split(EMPH)) {
        if (!t) continue
        if (t.startsWith('**') && t.endsWith('**') && t.length > 4) out.push({ type: 'strong', text: t.slice(2, -2) })
        else if (t.startsWith('*') && t.endsWith('*') && t.length > 2) out.push({ type: 'em', text: t.slice(1, -1) })
        else out.push({ type: 'text', text: t })
      }
    }
  }
  return out
}

/** Split into paragraphs on blank lines; consecutive "- " lines form a bullet list. */
export function parseRich(src: string): RichBlock[] {
  const blocks: RichBlock[] = []
  for (const para of src.trim().split(/\n\s*\n/)) {
    const lines = para.split('\n')
    let buffer: string[] = []
    let items: string[] = []
    const flushPara = () => {
      if (buffer.length) blocks.push({ type: 'para', pieces: parseInline(buffer.join(' ')) })
      buffer = []
    }
    const flushList = () => {
      if (items.length) blocks.push({ type: 'list', items: items.map(parseInline) })
      items = []
    }
    for (const line of lines) {
      if (/^\s*- /.test(line)) {
        flushPara()
        items.push(line.replace(/^\s*- /, ''))
      } else if (items.length && /^\s+\S/.test(line)) {
        items[items.length - 1] += ' ' + line.trim() // continuation of a bullet
      } else {
        flushList()
        buffer.push(line)
      }
    }
    flushPara()
    flushList()
  }
  return blocks
}

/** Every TeX string in a rich-text source (for validation tests). */
export function texStrings(src: string): { tex: string; display: boolean }[] {
  return parseRich(src).flatMap((b) =>
    (b.type === 'para' ? [b.pieces] : b.items).flatMap((pieces) =>
      pieces.flatMap((p): { tex: string; display: boolean }[] => (p.type === 'math' ? [{ tex: p.tex, display: false }] : p.type === 'display' ? [{ tex: p.tex, display: true }] : [])),
    ),
  )
}
