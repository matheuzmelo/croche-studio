import { useEffect, useMemo, useRef, useState } from 'react'
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'
import { parseRecipe } from '../lib/parser.js'
import { buildLayout } from '../lib/layout.js'
import { StitchSymbol } from '../lib/Symbols.jsx'

export default function ChartRenderer({ source, height = 460 }) {
  const parsed = useMemo(() => parseRecipe(source), [source])
  const layout = useMemo(() => buildLayout(parsed), [parsed])

  const svgRef = useRef(null)
  const initialBox = useMemo(() => boxFromBounds(layout.bounds), [layout.bounds])
  const [viewBox, setViewBox] = useState(initialBox)

  // Reset the view whenever the underlying drawing changes.
  useEffect(() => {
    setViewBox(initialBox)
  }, [initialBox])

  const dragState = useRef(null)

  const guides = useMemo(() => buildGuides(parsed, layout), [parsed, layout])

  function onWheel(e) {
    e.preventDefault()
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const factor = e.deltaY > 0 ? 1.12 : 0.89
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setViewBox((vb) => {
      const newW = clamp(vb.w * factor, 40, 6000)
      const newH = clamp(vb.h * factor, 40, 6000)
      return {
        x: vb.x + (vb.w - newW) * px,
        y: vb.y + (vb.h - newH) * py,
        w: newW,
        h: newH,
      }
    })
  }

  function onPointerDown(e) {
    dragState.current = { x: e.clientX, y: e.clientY, vb: viewBox }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function onPointerMove(e) {
    const d = dragState.current
    if (!d) return
    const svg = svgRef.current
    const rect = svg.getBoundingClientRect()
    const dx = ((e.clientX - d.x) / rect.width) * d.vb.w
    const dy = ((e.clientY - d.y) / rect.height) * d.vb.h
    setViewBox({ ...d.vb, x: d.vb.x - dx, y: d.vb.y - dy })
  }
  function onPointerUp(e) {
    dragState.current = null
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch (_) {}
  }

  function zoom(factor) {
    setViewBox((vb) => {
      const newW = clamp(vb.w * factor, 40, 6000)
      const newH = clamp(vb.h * factor, 40, 6000)
      return {
        x: vb.x + (vb.w - newW) / 2,
        y: vb.y + (vb.h - newH) / 2,
        w: newW,
        h: newH,
      }
    })
  }

  return (
    <div className="relative">
      <div
        className="absolute right-3 top-3 z-10 flex flex-col gap-2 no-print"
        data-html2canvas-ignore="true"
      >
        <IconBtn title="Aproximar" onClick={() => zoom(0.83)}>
          <ZoomIn size={18} />
        </IconBtn>
        <IconBtn title="Afastar" onClick={() => zoom(1.2)}>
          <ZoomOut size={18} />
        </IconBtn>
        <IconBtn title="Redefinir" onClick={() => setViewBox(initialBox)}>
          <Maximize2 size={18} />
        </IconBtn>
      </div>

      <svg
        ref={svgRef}
        role="img"
        aria-label="Gráfico de crochê"
        width="100%"
        height={height}
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="touch-none cursor-grab select-none rounded-2xl bg-white active:cursor-grabbing dark:bg-slate-800"
        style={{ display: 'block' }}
      >
        {/* Guide lines / rings */}
        <g stroke="currentColor" className="text-pinkPop/25" fill="none">
          {guides.circles.map((c, i) => (
            <circle key={`c${i}`} cx="0" cy="0" r={c} strokeWidth="1" strokeDasharray="4 5" />
          ))}
          {guides.lines.map((ln, i) => (
            <line
              key={`l${i}`}
              x1={ln.x1}
              y1={ln.y}
              x2={ln.x2}
              y2={ln.y}
              strokeWidth="1"
              strokeDasharray="4 5"
            />
          ))}
        </g>

        {/* Automatic stitch count per row */}
        <g fill="currentColor" className="text-slate-500 dark:text-slate-300">
          {layout.labels.map((label, i) => (
            <text
              key={`label-${i}`}
              x={label.x}
              y={label.y}
              textAnchor={label.anchor}
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.02em"
            >
              {label.text}
            </text>
          ))}
        </g>

        {/* Stitches */}
        <g>
          {layout.points.map((p, i) => (
            <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
              <StitchSymbol code={p.code} />
            </g>
          ))}
        </g>
      </svg>

      {layout.points.length === 0 && (
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-slate-400">
          Nada para desenhar ainda — escreva uma receita.
        </p>
      )}
    </div>
  )
}

function IconBtn({ children, title, onClick }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-slate-600 shadow-soft ring-1 ring-black/5 backdrop-blur transition hover:bg-babypink hover:text-slate-800 dark:bg-slate-700/90 dark:text-slate-200 dark:hover:bg-slate-600"
    >
      {children}
    </button>
  )
}

function boxFromBounds(b) {
  const w = Math.max(b.maxX - b.minX, 60)
  const h = Math.max(b.maxY - b.minY, 60)
  // Keep aspect ratio friendly: pad the shorter side.
  return { x: b.minX, y: b.minY, w, h }
}

function buildGuides(parsed, layout) {
  const circles = []
  const lines = []
  if (parsed.type === 'Linear') {
    // one baseline per row
    const byRow = new Map()
    for (const p of layout.points) {
      if (!byRow.has(p.ring)) byRow.set(p.ring, { y: p.y, min: p.x, max: p.x })
      const e = byRow.get(p.ring)
      e.min = Math.min(e.min, p.x)
      e.max = Math.max(e.max, p.x)
    }
    for (const e of byRow.values()) {
      lines.push({ y: e.y, x1: e.min - 14, x2: e.max + 14 })
    }
  } else {
    const radii = new Set()
    for (const p of layout.points) {
      radii.add(Math.round(Math.hypot(p.x, p.y)))
    }
    radii.forEach((r) => {
      if (r > 2) circles.push(r)
    })
  }
  return { circles, lines }
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}
