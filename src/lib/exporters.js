import { toPng } from 'html-to-image'
import { jsPDF } from 'jspdf'

// ---- JSON ----------------------------------------------------------------

export function exportRecipesJSON(recipes) {
  const blob = new Blob([JSON.stringify(recipes, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `crochetcute-receitas-${stamp()}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export function readRecipesJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result)
        if (!Array.isArray(data)) {
          throw new Error('O arquivo não contém uma lista de receitas.')
        }
        resolve(data)
      } catch (err) {
        reject(err)
      }
    }
    reader.onerror = () => reject(reader.error)
    reader.readAsText(file)
  })
}

// ---- PDF -----------------------------------------------------------------

/**
 * Capture a DOM node (including inline SVG) as a PNG and place it into a PDF.
 * Nodes marked `.no-print` or `data-html2canvas-ignore` are skipped.
 *
 * @param {HTMLElement} node
 * @param {string} title
 */
export async function exportNodeToPDF(node, title) {
  if (!node) throw new Error('Nada para exportar.')

  const filter = (el) => {
    if (!(el instanceof Element)) return true
    if (el.classList && el.classList.contains('no-print')) return false
    if (el.getAttribute && el.getAttribute('data-html2canvas-ignore') !== null) return false
    return true
  }

  // The PDF always uses a white background, so force the LIGHT theme during
  // capture. Otherwise dark-mode colors (light text on dark cards) end up
  // rendered on top of the white page and look broken.
  const root = document.documentElement
  const wasDark = root.classList.contains('dark')
  if (wasDark) root.classList.remove('dark')

  let dataUrl
  try {
    // Wait for repaint + any color transitions to settle on the light palette.
    await nextFrame()
    await delay(220)

    // Render the node (SVG included) to a high-res PNG data URL.
    dataUrl = await toPng(node, {
      pixelRatio: 2,
      backgroundColor: '#ffffff',
      cacheBust: true,
      filter,
    })
  } finally {
    if (wasDark) root.classList.add('dark')
  }

  const img = await loadImage(dataUrl)

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' })
  const pageW = pdf.internal.pageSize.getWidth()
  const pageH = pdf.internal.pageSize.getHeight()
  const margin = 32

  const maxW = pageW - margin * 2
  const scale = Math.min(maxW / img.width, 1)
  const imgW = img.width * scale
  const imgH = img.height * scale

  const x = (pageW - imgW) / 2
  let y = margin

  // If the render is taller than one page, split it across pages.
  if (imgH <= pageH - margin * 2) {
    pdf.addImage(dataUrl, 'PNG', x, y, imgW, imgH)
  } else {
    // slice vertically
    const pageContentH = pageH - margin * 2
    const sliceHpx = (pageContentH / scale)
    let sy = 0
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    while (sy < img.height) {
      const h = Math.min(sliceHpx, img.height - sy)
      canvas.width = img.width
      canvas.height = h
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, sy, img.width, h, 0, 0, img.width, h)
      const sliceUrl = canvas.toDataURL('image/png')
      if (sy > 0) pdf.addPage()
      pdf.addImage(sliceUrl, 'PNG', x, margin, imgW, h * scale)
      sy += h
    }
  }

  pdf.save(`${sanitize(title) || 'grafico'}-${stamp()}.pdf`)
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()))
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function sanitize(s) {
  return (s || '').replace(/[^a-z0-9\-_]+/gi, '_').slice(0, 60)
}

function stamp() {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`
}
