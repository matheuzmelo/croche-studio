import { useEffect, useRef, useState } from 'react'
import { ADSENSE_CLIENT, loadAdSense } from '../lib/ads.js'

/**
 * Bloco de anúncio do Google AdSense.
 *
 * - Só renderiza quando há client + slot configurados.
 * - O bloco só fica visível quando o AdSense EFETIVAMENTE preenche o anúncio
 *   (data-ad-status="filled"). Se vier "unfilled" (ou não preencher a tempo),
 *   o bloco é totalmente removido — sem espaços vazios nem placeholders.
 * - Marcado com `no-print` / `data-html2canvas-ignore` para nunca aparecer no PDF.
 *
 * @param {{ slot?: string, format?: string, className?: string, style?: object, label?: string }} props
 */
export default function AdUnit({
  slot,
  format = 'auto',
  className = '',
  style,
  label = 'Publicidade',
  adsAllowed = false,
}) {
  const insRef = useRef(null)
  const pushed = useRef(false)

  // Só é considerado configurado se houver client + slot E consentimento.
  const configured = Boolean(ADSENSE_CLIENT && slot && adsAllowed)

  // 'loading' -> anúncio ainda não resolvido; 'filled' -> tem anúncio;
  // 'unfilled' -> sem anúncio (bloco será ocultado).
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    if (!configured || pushed.current) return
    let cancelled = false
    let observer
    let timeoutId

    loadAdSense().then((ok) => {
      if (cancelled) return
      if (!ok) {
        setStatus('unfilled')
        return
      }
      const ins = insRef.current
      if (!ins) return
      try {
        // eslint-disable-next-line no-extra-semi
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
        pushed.current = true
      } catch (err) {
        console.warn('AdSense push falhou:', err)
        setStatus('unfilled')
        return
      }

      const readStatus = () => {
        const s = ins.getAttribute('data-ad-status')
        if (s === 'filled') {
          setStatus('filled')
          observer && observer.disconnect()
          clearTimeout(timeoutId)
        } else if (s === 'unfilled') {
          setStatus('unfilled')
          observer && observer.disconnect()
          clearTimeout(timeoutId)
        }
      }

      observer = new MutationObserver(readStatus)
      observer.observe(ins, {
        attributes: true,
        attributeFilter: ['data-ad-status'],
      })
      readStatus()

      // Se o AdSense não resolver em tempo hábil, tratamos como sem anúncio.
      timeoutId = setTimeout(() => {
        if (!cancelled && ins.getAttribute('data-ad-status') !== 'filled') {
          setStatus('unfilled')
        }
      }, 4000)
    })

    return () => {
      cancelled = true
      observer && observer.disconnect()
      clearTimeout(timeoutId)
    }
  }, [configured, slot])

  // Sem configuração -> nada é renderizado.
  if (!configured) return null

  // Sem anúncio -> bloco totalmente removido do layout.
  if (status === 'unfilled') return null

  const filled = status === 'filled'

  return (
    <div
      className={`no-print ${className}`}
      data-html2canvas-ignore="true"
      style={style}
    >
      {filled && (
        <p className="mb-1 text-center text-[10px] font-semibold uppercase tracking-widest text-slate-400">
          {label}
        </p>
      )}
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
