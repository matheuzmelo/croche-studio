// Central definition of every supported stitch.
// Colors are chosen to read well on both light & dark backgrounds.

export const STITCHES = {
  corr: {
    code: 'corr',
    name: 'Correntinha',
    color: '#FF9EB5', // rosa
    desc: 'Óvalo vazado',
  },
  pbx: {
    code: 'pbx',
    name: 'Ponto Baixíssimo',
    color: '#E8467C', // rosa forte
    desc: 'Círculo preenchido (fecha o anel)',
  },
  pb: {
    code: 'pb',
    name: 'Ponto Baixo',
    color: '#4F9DDE', // azul
    desc: 'Cruz / X',
  },
  pa: {
    code: 'pa',
    name: 'Ponto Alto',
    color: '#3FA97A', // verde
    desc: 'T com 1 traço',
  },
  pad: {
    code: 'pad',
    name: 'Ponto Altíssimo',
    color: '#2E8B63', // verde escuro
    desc: 'T com 2 traços',
  },
  aum: {
    code: 'aum',
    name: 'Aumento',
    color: '#E8B23A', // amarelo
    desc: 'V (2 pontos na mesma base)',
  },
  dim: {
    code: 'dim',
    name: 'Diminuição',
    color: '#C98A1E', // amarelo escuro
    desc: 'V invertido (2 pontos juntos)',
  },
}

export const STITCH_ORDER = ['corr', 'pbx', 'pb', 'pa', 'pad', 'aum', 'dim']

export const KNOWN_CODES = Object.keys(STITCHES)
