import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { db, type ScratchStroke } from '../lib/db'

const INKS = [
  { color: '#f4f4f5', label: 'White' },
  { color: '#fb923c', label: 'Orange' },
  { color: '#4ade80', label: 'Green' },
]
const PEN_WIDTH = 0.0065 // fraction of pad width (~2.7px on a 412px-wide phone)
const ERASER_WIDTH = 0.06
const PAGE_SCREENS = 8 // the pad is this many sheet-heights tall

/** Draw one stroke onto a context whose transform maps pad units (x/W) to CSS pixels. */
function drawStroke(ctx: CanvasRenderingContext2D, s: ScratchStroke, W: number, offsetY: number) {
  const p = s.points
  if (p.length < 2) return
  ctx.globalCompositeOperation = s.eraser ? 'destination-out' : 'source-over'
  ctx.strokeStyle = s.color
  ctx.fillStyle = s.color
  ctx.lineWidth = s.width * W
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const X = (i: number) => p[i] * W
  const Y = (i: number) => p[i + 1] * W - offsetY
  if (p.length === 2) {
    ctx.beginPath()
    ctx.arc(X(0), Y(0), (s.width * W) / 2, 0, Math.PI * 2)
    ctx.fill()
    return
  }
  ctx.beginPath()
  ctx.moveTo(X(0), Y(0))
  // Quadratic curves through midpoints give smooth ink from sparse touch samples.
  for (let i = 2; i < p.length - 2; i += 2) {
    const mx = (X(i) + X(i + 2)) / 2
    const my = (Y(i) + Y(i + 2)) / 2
    ctx.quadraticCurveTo(X(i), Y(i), mx, my)
  }
  ctx.lineTo(X(p.length - 2), Y(p.length - 2))
  ctx.stroke()
}

function IconButton({ label, active, disabled, onClick, children }: { label: string; active?: boolean; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`grid size-10 shrink-0 place-items-center rounded-full ${active ? 'bg-zinc-700 text-zinc-50' : 'text-zinc-300 active:bg-zinc-800'} disabled:opacity-30`}
    >
      {children}
    </button>
  )
}

export function Scratchpad({ storageKey, onClose }: { storageKey: string; onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [strokes, setStrokes] = useState<ScratchStroke[]>([])
  const [redo, setRedo] = useState<ScratchStroke[]>([])
  const [ink, setInk] = useState(INKS[0].color)
  const [eraser, setEraser] = useState(false)
  const [full, setFull] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const [offsetY, setOffsetY] = useState(0)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const loadedKey = useRef<string | null>(null)

  // Live interaction state that shouldn't trigger renders.
  const live = useRef({
    pointers: new Map<number, { x: number; y: number }>(),
    current: null as ScratchStroke | null,
    penSeen: false,
    panLastY: 0,
  })

  // Load this page's pad.
  useEffect(() => {
    let cancelled = false
    loadedKey.current = null
    void db.scratch.get(storageKey).then((page) => {
      if (cancelled) return
      setStrokes(page?.strokes ?? [])
      setRedo([])
      setOffsetY(0)
      loadedKey.current = storageKey
    })
    return () => {
      cancelled = true
    }
  }, [storageKey])

  // Save (debounced) whenever strokes change after loading.
  useEffect(() => {
    if (loadedKey.current !== storageKey) return
    const id = setTimeout(() => {
      if (strokes.length) void db.scratch.put({ key: storageKey, strokes, updatedAt: Date.now() })
      else void db.scratch.delete(storageKey)
    }, 300)
    return () => clearTimeout(id)
  }, [strokes, storageKey])

  // Track the canvas size.
  useLayoutEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const maxOffset = Math.max(0, size.h * (PAGE_SCREENS - 1))

  const redraw = useCallback(() => {
    const c = canvasRef.current
    if (!c || !size.w) return
    const dpr = window.devicePixelRatio || 1
    if (c.width !== Math.round(size.w * dpr) || c.height !== Math.round(size.h * dpr)) {
      c.width = Math.round(size.w * dpr)
      c.height = Math.round(size.h * dpr)
    }
    const ctx = c.getContext('2d')!
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, size.w, size.h)
    for (const s of strokes) drawStroke(ctx, s, size.w, offsetY)
    if (live.current.current) drawStroke(ctx, live.current.current, size.w, offsetY)
  }, [strokes, size, offsetY])

  useEffect(redraw, [redraw])

  // Keep the page above scrollable past the sheet while the pad is open.
  useEffect(() => {
    const prev = document.body.style.paddingBottom
    document.body.style.paddingBottom = full ? '0px' : '58vh'
    return () => {
      document.body.style.paddingBottom = prev
    }
  }, [full])

  /** Draw only the newest piece of the stroke in progress (full redraws per move get slow as the pad fills up). */
  const drawSegment = (stroke: ScratchStroke, from: number) => {
    const c = canvasRef.current
    if (!c || !size.w) return
    const ctx = c.getContext('2d')!
    const W = size.w
    const p = stroke.points
    ctx.globalCompositeOperation = stroke.eraser ? 'destination-out' : 'source-over'
    ctx.strokeStyle = stroke.color
    ctx.lineWidth = stroke.width * W
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(p[from] * W, p[from + 1] * W - offsetY)
    for (let i = from + 2; i < p.length; i += 2) ctx.lineTo(p[i] * W, p[i + 1] * W - offsetY)
    ctx.stroke()
  }

  const avgY = () => {
    const ps = [...live.current.pointers.values()]
    return ps.reduce((s, p) => s + p.y, 0) / Math.max(1, ps.length)
  }

  /** Finish (or abandon) the stroke in progress. */
  const endStroke = (commit: boolean) => {
    const L = live.current
    const done = L.current
    L.current = null
    if (commit && done) {
      setStrokes((s) => [...s, done])
      setRedo([])
    } else if (done) {
      redraw()
    }
  }

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const L = live.current
    // A primary pointer starts a brand-new gesture: no other contact can still be down.
    // Clearing here recovers from any pointer whose "up" the browser never delivered,
    // which previously left the pad stuck in scroll mode.
    if (e.isPrimary) {
      L.pointers.clear()
      if (L.current) endStroke(L.current.points.length > 2)
    }
    if (e.pointerType === 'pen') L.penSeen = true
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Synthetic or already-released pointers can't be captured; drawing still works.
    }
    L.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    // With a stylus, fingers only scroll (palm rejection). Otherwise two fingers scroll.
    const panning = L.pointers.size >= 2 || (L.penSeen && e.pointerType === 'touch')
    if (panning) {
      // A second finger landing means the first touch was the start of a scroll, not ink.
      if (L.current) endStroke(L.current.points.length > 24)
      L.panLastY = avgY()
      return
    }
    const r = e.currentTarget.getBoundingClientRect()
    L.current = { color: ink, width: eraser ? ERASER_WIDTH : PEN_WIDTH, eraser, points: [(e.clientX - r.left) / size.w, (e.clientY - r.top + offsetY) / size.w] }
    drawSegment(L.current, 0)
    if (confirmClear) setConfirmClear(false)
  }

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const L = live.current
    if (!L.pointers.has(e.pointerId)) return
    L.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (L.current) {
      const pts = L.current.points
      const from = pts.length - 2
      // Use coalesced events for smoother ink on fast strokes.
      const events = e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent]
      const r = e.currentTarget.getBoundingClientRect()
      for (const ev of events.length ? events : [e.nativeEvent]) pts.push((ev.clientX - r.left) / size.w, (ev.clientY - r.top + offsetY) / size.w)
      drawSegment(L.current, from)
    } else {
      const y = avgY()
      const dy = y - L.panLastY
      L.panLastY = y
      if (dy) setOffsetY((o) => Math.min(maxOffset, Math.max(0, o - dy)))
    }
  }

  const onUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const L = live.current
    if (!L.pointers.delete(e.pointerId)) return
    if (L.current && L.pointers.size === 0) endStroke(e.type !== 'pointercancel' || L.current.points.length > 4)
    else if (L.pointers.size > 0) L.panLastY = avgY()
  }

  const undo = () => {
    if (!strokes.length) return
    setRedo((r) => [...r, strokes[strokes.length - 1]])
    setStrokes((s) => s.slice(0, -1))
  }
  const redoOne = () => {
    if (!redo.length) return
    setStrokes((s) => [...s, redo[redo.length - 1]])
    setRedo((r) => r.slice(0, -1))
  }
  const clear = () => {
    if (!confirmClear) return setConfirmClear(true)
    setRedo([])
    setStrokes([])
    setOffsetY(0)
    setConfirmClear(false)
  }

  const scrollPct = maxOffset ? offsetY / maxOffset : 0

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 flex flex-col border-t border-zinc-700 bg-zinc-950 shadow-[0_-12px_40px_rgba(0,0,0,0.8)] ${full ? 'top-0 pt-[env(safe-area-inset-top)]' : 'h-[58vh] rounded-t-2xl'}`}
      role="dialog"
      aria-label="Scratchpad"
    >
      <div className="flex items-center overflow-x-auto px-1 py-1.5">
        {INKS.map((k) => (
          <button
            key={k.color}
            type="button"
            aria-label={`${k.label} ink`}
            onClick={() => {
              setInk(k.color)
              setEraser(false)
            }}
            className={`grid size-10 shrink-0 place-items-center rounded-full ${!eraser && ink === k.color ? 'bg-zinc-700' : ''}`}
          >
            <span className="size-5 rounded-full" style={{ background: k.color }} />
          </button>
        ))}
        <IconButton label="Eraser" active={eraser} onClick={() => setEraser((x) => !x)}>
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
            <path d="m16.2 3.6 4.2 4.2a2 2 0 0 1 0 2.8L12 19h7v2H8.5l-4.9-4.9a2 2 0 0 1 0-2.8l9.8-9.7a2 2 0 0 1 2.8 0ZM5 14.7 9.3 19h.4l3.6-3.6-4.3-4.3L5 14.7Z" />
          </svg>
        </IconButton>
        <IconButton label="Undo" disabled={!strokes.length} onClick={undo}>
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
            <path d="M8 5 3 10l5 5v-4h6a4 4 0 0 1 0 8h-3v2h3a6 6 0 0 0 0-12H8V5Z" />
          </svg>
        </IconButton>
        <IconButton label="Redo" disabled={!redo.length} onClick={redoOne}>
          <svg viewBox="0 0 24 24" className="size-5 -scale-x-100" fill="currentColor" aria-hidden>
            <path d="M8 5 3 10l5 5v-4h6a4 4 0 0 1 0 8h-3v2h3a6 6 0 0 0 0-12H8V5Z" />
          </svg>
        </IconButton>
        <button
          type="button"
          onClick={clear}
          disabled={!strokes.length && !confirmClear}
          className={`min-h-10 shrink-0 rounded-full px-2 text-xs font-semibold ${confirmClear ? 'bg-rose-500 text-white' : 'text-zinc-300 active:bg-zinc-800'} disabled:opacity-30`}
        >
          {confirmClear ? 'Tap to clear' : 'Clear'}
        </button>
        <div className="flex-1" />
        <IconButton label={full ? 'Half height' : 'Full screen'} onClick={() => setFull((f) => !f)}>
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
            {full ? <path d="M7 14h3v3h2v-5H7v2Zm3-7v3H7v2h5V7h-2Zm4 10v-3h3v-2h-5v5h2Zm3-7h-3V7h-2v5h5v-2Z" /> : <path d="M5 5h5v2H7v3H5V5Zm9 0h5v5h-2V7h-3V5ZM5 14h2v3h3v2H5v-5Zm12 3v-3h2v5h-5v-2h3Z" />}
          </svg>
        </IconButton>
        <IconButton label="Close scratchpad" onClick={onClose}>
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
            <path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5Z" />
          </svg>
        </IconButton>
      </div>
      <div ref={wrapRef} className="scratch-paper relative flex-1 overflow-hidden" style={{ backgroundPositionY: `${-offsetY}px` }}>
        <canvas
          ref={canvasRef}
          className="absolute inset-0 size-full touch-none select-none [-webkit-touch-callout:none]"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onLostPointerCapture={onUp}
          onContextMenu={(e) => e.preventDefault()}
        />
        {strokes.length === 0 && offsetY === 0 && (
          <div className="pointer-events-none absolute inset-x-0 top-6 text-center text-sm text-zinc-600">One finger writes · two fingers scroll</div>
        )}
        <div className="pointer-events-none absolute bottom-2 right-1 top-2 w-1 rounded-full bg-zinc-900">
          <div className="absolute w-1 rounded-full bg-zinc-600" style={{ height: `${100 / PAGE_SCREENS}%`, top: `${scrollPct * (100 - 100 / PAGE_SCREENS)}%` }} />
        </div>
      </div>
    </div>
  )
}

/** Floating pencil button that opens the scratchpad for the current page. */
export function ScratchpadButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open scratchpad"
      className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-20 grid size-14 place-items-center rounded-full border border-zinc-700 bg-zinc-900 text-orange-300 shadow-lg shadow-black active:bg-zinc-800"
    >
      <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
        <path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25Zm17.7-10.2a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83Z" />
      </svg>
    </button>
  )
}
