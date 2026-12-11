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
  slst: {
    code: 'slst',
    name: 'Ponto Deslizado',
    color: '#B5838D', // mauve
    desc: 'Ponto baixíssimo (slip stitch)',
  },
  puff: {
    code: 'puff',
    name: 'Ponto Pipoca',
    color: '#C084FC', // lilás
    desc: 'Pipoca / puff stitch',
  },
  bobble: {
    code: 'bobble',
    name: 'Bolha',
    color: '#F472B6', // pink vivo
    desc: 'Bolha / bobble stitch',
  },
  cluster: {
    code: 'cluster',
    name: 'Agrupamento',
    color: '#818CF8', // indigo claro
    desc: 'Grupo de pontos (cluster)',
  },
  shell: {
    code: 'shell',
    name: 'Concha',
    color: '#F59E0B', // âmbar
    desc: 'Concha / leque de pontos',
  },
  chspa: {
    code: 'chspa',
    name: 'Espaço de Corr.',
    color: '#E879F9', // fúcsia claro
    desc: 'Espaço de correntinha (vazado)',
  },
}

export const STITCH_ORDER = [
  'corr', 'pbx', 'pb', 'pa', 'pad', 'aum', 'dim',
  'slst', 'puff', 'bobble', 'cluster', 'shell', 'chspa',
]

export const KNOWN_CODES = Object.keys(STITCHES)
