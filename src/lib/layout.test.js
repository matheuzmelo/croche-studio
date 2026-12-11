import test from 'node:test'
import assert from 'node:assert/strict'
import { parseRecipe } from './parser.js'
import { buildLayout } from './layout.js'

test('conta os pontos de cada carreira no diagrama circular', () => {
  const recipe = parseRecipe(`TITULO: Teste
TIPO: Circular
CARR 1: 6 corr, 1 pbx
CARR 2: 6 aum
CARR 3: 1 pb, 1 pa, 1 pad, 1 aum, 1 dim, 1 pbx`)

  const layout = buildLayout(recipe)

  assert.equal(layout.labels.length, 3)
  assert.deepEqual(
    layout.labels.map((label) => [label.row, label.count]),
    [
      [1, 7],
      [2, 6],
      [3, 6],
    ],
  )
  assert.deepEqual(
    layout.labels.map((label) => label.text),
    ['CARR 1 · 7 pts', 'CARR 2 · 6 pts', 'CARR 3 · 6 pts'],
  )
})

test('conta os pontos de cada carreira no diagrama linear', () => {
  const recipe = parseRecipe(`TITULO: Teste
TIPO: Linear
CARR 1: 3 pb
CARR 2: 5 pa, 2 pb`)

  const layout = buildLayout(recipe)

  assert.deepEqual(
    layout.labels.map((label) => [label.row, label.count]),
    [
      [1, 3],
      [2, 7],
    ],
  )
  // Os rótulos ficam alinhados na mesma coluna à esquerda das carreiras.
  assert.equal(layout.labels[0].x, layout.labels[1].x)
})

test('mantém os rótulos dentro dos limites do diagrama', () => {
  const sources = [
    `TIPO: Circular\nCARR 1: 6 corr, 1 pbx\nCARR 2: 12 pa\nCARR 3: 24 pb`,
    `TIPO: Linear\nCARR 1: 1 pb\nCARR 2: 8 pa, 4 pb\nCARR 3: 24 corr`,
  ]

  for (const source of sources) {
    const layout = buildLayout(parseRecipe(source))
    for (const label of layout.labels) {
      // Estimativa conservadora do texto para garantir que nada é cortado.
      const halfWidth = (label.text.length * 5) / 2
      const left = label.anchor === 'end' ? label.x - halfWidth * 2 : label.x - halfWidth
      const right = label.anchor === 'end' ? label.x : label.x + halfWidth
      assert.ok(
        left >= layout.bounds.minX && right <= layout.bounds.maxX,
        `x do rótulo ${label.text} fora dos limites`,
      )
      assert.ok(
        label.y - 10 >= layout.bounds.minY && label.y <= layout.bounds.maxY,
        `y do rótulo ${label.text} fora dos limites`,
      )
    }
  }
})

test('não gera rótulos quando a receita não tem carreiras', () => {
  const layout = buildLayout(parseRecipe('TITULO: Vazia\nTIPO: Circular'))

  assert.deepEqual(layout.labels, [])
  assert.deepEqual(layout.points, [])
})
