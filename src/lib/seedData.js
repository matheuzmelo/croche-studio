// Three pre-loaded recipes used to validate the parser & renderer.

let counter = 0
const id = () => `seed-${Date.now()}-${counter++}`

export const SEED_RECIPES = [
  {
    id: id(),
    source: `TITULO: Mandala de Teste
TIPO: Circular
CARR 1: 6 corr, 1 pbx
CARR 2: 6 aum
CARR 3: 1 pb, 1 pa, 1 pad, 1 aum, 1 dim, 1 pbx`,
  },
  {
    id: id(),
    source: `TITULO: Amostra Linear
TIPO: Linear
CARR 1: 10 corr
CARR 2: 1 pb, 1 pa, 1 pad, 1 aum, 1 dim, 1 pbx
CARR 3: 2 pa, 2 pb, 1 pad, 1 aum, 1 pbx`,
  },
  {
    id: id(),
    source: `TITULO: Mandala Estrela (Stress Test)
TIPO: Circular
CARR 1: 8 corr, 1 pbx
CARR 2: 16 pa, 1 pbx
CARR 3: 1 pa, 1 corr, 1 pa, 1 corr, 1 pa, 1 corr, 1 pa, 1 corr, 1 pa, 1 corr, 1 pa, 1 corr, 1 pbx
CARR 4: 2 pb, 1 aum, 2 pb, 1 aum, 2 pb, 1 aum, 1 pbx
CARR 5: 1 pb, 1 pa, 2 pad, 1 pa, 1 pb, 1 pbx, 1 pb, 1 pa, 2 pad, 1 pa, 1 pb, 1 pbx`,
  },
]

export function makeId() {
  return id()
}
