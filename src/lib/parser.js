import { KNOWN_CODES } from './stitches.js'

/**
 * Parse the CrochetCute DSL into a structured recipe.
 *
 * Supported syntax:
 *   TITULO: My Recipe
 *   TIPO: Circular | Linear
 *   CARR 1: 6 corr, 1 pbx
 *   R2: 6 aum
 *
 * Each row token is "<count> <code>" or just "<code>" (count defaults to 1).
 *
 * @param {string} text
 * @returns {{ title:string, type:'Circular'|'Linear', rows:Array, errors:string[] }}
 */
export function parseRecipe(text) {
  const errors = []
  const result = {
    title: 'Sem título',
    type: 'Circular',
    rows: [],
    errors,
  }

  if (!text || !text.trim()) {
    errors.push('Receita vazia.')
    return result
  }

  const lines = text.split(/\r?\n/)

  // matches "CARR 1:" , "CARR1:", "R1:", "carreira 1:"
  const rowHeaderRe = /^\s*(?:carr(?:eira)?|r)\s*(\d+)\s*:\s*(.*)$/i

  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue

    // Metadata
    const titleMatch = line.match(/^titulo\s*:\s*(.+)$/i)
    if (titleMatch) {
      result.title = titleMatch[1].trim()
      continue
    }
    const typeMatch = line.match(/^tipo\s*:\s*(.+)$/i)
    if (typeMatch) {
      const t = typeMatch[1].trim().toLowerCase()
      result.type = t.startsWith('lin') ? 'Linear' : 'Circular'
      continue
    }

    // Row
    const rowMatch = line.match(rowHeaderRe)
    if (rowMatch) {
      const index = parseInt(rowMatch[1], 10)
      const body = rowMatch[2]
      const stitches = parseRowBody(body, index, errors)
      result.rows.push({ index, stitches })
      continue
    }

    // Unknown line -> warn but keep going
    if (!/^(titulo|tipo)/i.test(line)) {
      errors.push(`Linha ignorada: "${line}"`)
    }
  }

  // Sort rows by declared index, keep a stable ring order
  result.rows.sort((a, b) => a.index - b.index)

  if (result.rows.length === 0) {
    errors.push('Nenhuma carreira encontrada (use "CARR 1:" ou "R1:").')
  }

  return result
}

function parseRowBody(body, rowIndex, errors) {
  const expanded = expandRepeats(body, rowIndex, errors)
  const stitches = []
  const tokens = expanded
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)

  for (const token of tokens) {
    // "6 corr" | "corr" | "6corr"
    const m = token.match(/^(\d+)?\s*([a-zA-Z]+)$/)
    if (!m) {
      errors.push(`CARR ${rowIndex}: token inválido "${token}"`)
      continue
    }
    const count = m[1] ? parseInt(m[1], 10) : 1
    const code = m[2].toLowerCase()

    if (!KNOWN_CODES.includes(code)) {
      errors.push(`CARR ${rowIndex}: ponto desconhecido "${code}"`)
      continue
    }
    for (let i = 0; i < count; i++) {
      stitches.push(code)
    }
  }
  return stitches
}

/**
 * Expande grupos de repetição no formato "(2 pb, 1 aum) x 6" repetindo
 * o conteúdo do grupo N vezes. Suporta "(...) x N" e "(...)xN".
 *
 * @param {string} body
 * @param {number} rowIndex
 * @param {string[]} errors
 * @returns {string}
 */
function expandRepeats(body, rowIndex, errors) {
  // Casa grupos como "(2 pb, 1 aum) x 6" ou "(2pb,1aum)x6"
  const repeatRe = /\(\s*([^()]+?)\s*\)\s*x\s*(\d+)/gi
  let result = body
  let match

  while ((match = repeatRe.exec(result)) !== null) {
    const inner = match[1].trim()
    const times = parseInt(match[2], 10)

    if (!times || times < 1 || times > 100) {
      errors.push(`CARR ${rowIndex}: repetição inválida "x${times}"`)
      result = result.replace(match[0], inner)
      continue
    }

    const pieces = inner
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    const expanded = []
    for (let t = 0; t < times; t++) {
      expanded.push(...pieces)
    }

    result = result.slice(0, match.index) + expanded.join(', ') + result.slice(match.index + match[0].length)
    // Reinicia a busca do começo pois o tamanho da string mudou
    repeatRe.lastIndex = 0
  }

  return result
}
