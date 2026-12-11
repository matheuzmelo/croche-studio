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

function Slst({ color }) {
  // Ponto deslizado - círculo pequeno preenchido
  return <circle cx="0" cy="0" r="3.5" fill={color} />
}

function Puff({ color }) {
  // Pipoca - aglomerado de arcos ao redor do centro
  return (
    <g stroke={color} strokeWidth={STROKE} strokeLinecap="round" fill="none">
      <path d="M-6 -3 Q-2 -9 2 -3" />
      <path d="M6 -3 Q2 -9 -2 -3" />
      <path d="M-6 3 Q-2 9 2 3" />
      <path d="M6 3 Q2 9 -2 3" />
      <circle cx="0" cy="0" r="2" fill={color} />
    </g>
  )
}

function Bobble({ color }) {
  // Bolha - volume sugerido por traços verticais concêntricos
  return (
    <g stroke={color} strokeWidth={STROKE} strokeLinecap="round" fill="none">
      <ellipse cx="0" cy="0" rx="6" ry="8" />
      <path d="M-4 -6 Q0 -10 4 -6" />
      <path d="M-4 -2 Q0 -6 4 -2" />
      <path d="M-4 2 Q0 6 4 2" />
      <path d="M-4 6 Q0 10 4 6" />
    </g>
  )
}

function Cluster({ color }) {
  // Agrupamento - 4 traços curtos saindo do centro
  return (
    <g stroke={color} strokeWidth={STROKE} strokeLinecap="round">
      <line x1="0" y1="-7" x2="0" y2="-3" />
      <line x1="0" y1="3" x2="0" y2="7" />
      <line x1="-7" y1="0" x2="-3" y2="0" />
      <line x1="3" y1="0" x2="7" y2="0" />
    </g>
  )
}

function Shell({ color }) {
  // Concha - leque de arcos concêntricos
  return (
    <g stroke={color} strokeWidth={STROKE} strokeLinecap="round" fill="none">
      <path d="M-8 -4 Q0 -10 8 -4" />
      <path d="M-7 0 Q0 -6 7 0" />
      <path d="M-6 4 Q0 -2 6 4" />
    </g>
  )
}

function ChSpa({ color }) {
  // Espaço de correntinha - oval vazio menor
  return (
    <ellipse cx="0" cy="0" rx="6" ry="3.5" fill="none" stroke={color} strokeWidth={STROKE} />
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
  slst: Slst,
  puff: Puff,
  bobble: Bobble,
  cluster: Cluster,
  shell: Shell,
  chspa: ChSpa,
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
