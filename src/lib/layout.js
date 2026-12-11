// Positioning engine: turns a parsed recipe into absolute SVG coordinates.
// Circular mode uses trigonometry to place stitches on concentric rings.
// Linear mode stacks rows bottom-to-top, alternating direction (ida e volta).

const UNIT = 34 // base spacing between stitches (px)
const RING_GAP = 46 // minimum radial distance between rings
const BASE_RADIUS = 30 // radius of the innermost ring
const MIN_ARC = 30 // minimum arc length between two stitches on a ring
const ROW_HEIGHT = 44 // vertical distance between linear rows
const LABEL_OFFSET = 20 // gap between a ring and its stitch-count label
const LABEL_CHAR_WIDTH = 6.2 // rough advance width used to pad the view bounds
const LABEL_HEIGHT = 12 // rough text height used to pad the view bounds

/**
 * @param {{type:string, rows:Array}} recipe
 * @returns {{ points:Array, labels:Array, bounds:{minX:number,minY:number,maxX:number,maxY:number} }}
 */
export function buildLayout(recipe) {
  if (!recipe || !recipe.rows || recipe.rows.length === 0) {
    return {
      points: [],
      labels: [],
      bounds: { minX: 0, minY: 0, maxX: 100, maxY: 100 },
    }
  }
  return recipe.type === 'Linear'
    ? buildLinear(recipe.rows)
    : buildCircular(recipe.rows)
}

function buildCircular(rows) {
  const points = []
  const labels = []
  let prevRadius = 0

  rows.forEach((row, ringIndex) => {
    const n = row.stitches.length
    if (n === 0) return

    // Radius must respect ring gap AND leave enough arc per stitch.
    const arcRadius = (n * MIN_ARC) / (2 * Math.PI)
    let radius = Math.max(BASE_RADIUS + ringIndex * RING_GAP, prevRadius + RING_GAP, arcRadius)
    prevRadius = radius

    row.stitches.forEach((code, i) => {
      // Start at the top (-90deg) and go clockwise.
      const angle = -Math.PI / 2 + (2 * Math.PI * i) / n
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      // Rotate the symbol so its "up" points radially outward.
      const rot = (angle * 180) / Math.PI + 90
      points.push({
        code,
        x,
        y,
        rot,
        row: row.index,
        ring: ringIndex,
        idx: i,
      })
    })

    // Count label above the ring, centered on the starting stitch.
    labels.push(makeLabel(row, 0, -(radius + LABEL_OFFSET), 'middle'))
  })

  return { points, labels, bounds: boundsWithLabels(points, labels) }
}

function buildLinear(rows) {
  const points = []
  const labels = []
  const maxLen = Math.max(...rows.map((r) => r.stitches.length), 1)
  const leftEdge = -((maxLen - 1) / 2) * UNIT

  rows.forEach((row, rowIdx) => {
    const n = row.stitches.length
    if (n === 0) return
    // Bottom-to-top: first row sits at the bottom.
    const y = -(rowIdx * ROW_HEIGHT)
    // Alternate direction each row (ida e volta).
    const reversed = rowIdx % 2 === 1

    row.stitches.forEach((code, i) => {
      const col = reversed ? n - 1 - i : i
      // Center each row horizontally.
      const x = (col - (maxLen - 1) / 2) * UNIT
      points.push({
        code,
        x,
        y,
        rot: 0,
        row: row.index,
        ring: rowIdx,
        idx: i,
      })
    })

    // Count label in a column just before the row start.
    labels.push(makeLabel(row, leftEdge - 14, y + 4, 'end'))
  })

  return { points, labels, bounds: boundsWithLabels(points, labels) }
}

function makeLabel(row, x, y, anchor) {
  const count = row.stitches.length
  return {
    row: row.index,
    count,
    text: `CARR ${row.index} · ${count} pts`,
    x,
    y,
    anchor,
  }
}

function boundsWithLabels(points, labels) {
  const bounds = boundsOf(points, 26)
  for (const label of labels) {
    const width = label.text.length * LABEL_CHAR_WIDTH
    let left = label.x
    let right = label.x
    if (label.anchor === 'end') {
      left = label.x - width
    } else if (label.anchor === 'middle') {
      left = label.x - width / 2
      right = label.x + width / 2
    }
    bounds.minX = Math.min(bounds.minX, left)
    bounds.maxX = Math.max(bounds.maxX, right)
    bounds.minY = Math.min(bounds.minY, label.y - LABEL_HEIGHT)
    bounds.maxY = Math.max(bounds.maxY, label.y + 4)
  }
  return bounds
}

function boundsOf(points, pad) {
  if (points.length === 0) {
    return { minX: 0, minY: 0, maxX: 100, maxY: 100 }
  }
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (const p of points) {
    if (p.x < minX) minX = p.x
    if (p.y < minY) minY = p.y
    if (p.x > maxX) maxX = p.x
    if (p.y > maxY) maxY = p.y
  }
  return {
    minX: minX - pad,
    minY: minY - pad,
    maxX: maxX + pad,
    maxY: maxY + pad,
  }
}
