import { STITCHES } from './stitches.js'

// Every symbol is drawn centered on (0,0) in a ~24px box, using organic
// vector shapes (no text glyphs). Consumers place them with a transform.

const STROKE = 2.4

function Corr({ color }) {
  // Óvalo vazado (hollow oval) - correntinha
  return (
    <ellipse
      cx="0"
      cy="0"
      rx="9"
      ry="5.5"
      fill="none"
      stroke={color}
      strokeWidth={STROKE}
    />
  )
}

function Pbx({ color }) {
  // Ponto/círculo preenchido - ponto baixíssimo
  return <circle cx="0" cy="0" r="5.5" fill={color} />
}

function Pb({ color }) {
  // Cruz / X - ponto baixo
  return (
    <g stroke={color} strokeWidth={STROKE} strokeLinecap="round">
      <line x1="-7" y1="-7" x2="7" y2="7" />
      <line x1="7" y1="-7" x2="-7" y2="7" />
    </g>
  )
}

function Pa({ color }) {
  // T com 1 traço na haste - ponto alto
  return (
    <g stroke={color} strokeWidth={STROKE} strokeLinecap="round">
      <line x1="0" y1="-11" x2="0" y2="11" />
      <line x1="-8" y1="-11" x2="8" y2="-11" />
      <line x1="-6" y1="1" x2="6" y2="-2" />
    </g>
  )
}

function Pad({ color }) {
  // T com 2 traços - ponto altíssimo
  return (
    <g stroke={color} strokeWidth={STROKE} strokeLinecap="round">
      <line x1="0" y1="-12" x2="0" y2="12" />
      <line x1="-8" y1="-12" x2="8" y2="-12" />
      <line x1="-6" y1="-2" x2="6" y2="-5" />
      <line x1="-6" y1="5" x2="6" y2="2" />
    </g>
  )
}

function Aum({ color }) {
  // V aberto (leque) - aumento
  return (
    <g stroke={color} strokeWidth={STROKE} strokeLinecap="round" fill="none">
      <path d="M-8 9 L0 -9 L8 9" />
      <line x1="0" y1="-9" x2="0" y2="6" />
    </g>
  )
}

function Dim({ color }) {
  // V invertido - diminuição
  return (
    <g stroke={color} strokeWidth={STROKE} strokeLinecap="round" fill="none">
      <path d="M-8 -9 L0 9 L8 -9" />
      <line x1="0" y1="9" x2="0" y2="-6" />
    </g>
  )
}

const RENDERERS = {
  corr: Corr,
  pbx: Pbx,
  pb: Pb,
  pa: Pa,
  pad: Pad,
  aum: Aum,
  dim: Dim,
}

/**
 * Renders a single stitch symbol centered at (0,0).
 * Wrap in a <g transform="translate(x,y) rotate(deg)"> to place it.
 */
export function StitchSymbol({ code }) {
  const def = STITCHES[code]
  const R = RENDERERS[code]
  if (!def || !R) return null
  return <R color={def.color} />
}

/** Small standalone SVG used in legends (light background chip). */
export function SymbolChip({ code, size = 30 }) {
  const def = STITCHES[code]
  if (!def) return null
  return (
    <svg width={size} height={size} viewBox="-14 -14 28 28">
      <StitchSymbol code={code} />
    </svg>
  )
}
