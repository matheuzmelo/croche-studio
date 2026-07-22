// Central AdSense configuration.
//
// 1. Depois que sua conta do Google AdSense for aprovada, cole aqui o seu
//    "publisher ID" (formato: ca-pub-XXXXXXXXXXXXXXXX).
// 2. Crie blocos de anúncio no painel do AdSense e copie os "slot IDs"
//    (números) para usar no componente <AdUnit slot="..." />.
// 3. Preencha também o public/ads.txt com a mesma linha fornecida pelo AdSense.
//
// Enquanto ADSENSE_CLIENT estiver vazio, um placeholder é exibido no lugar
// dos anúncios (não são feitas chamadas externas e não há erros no console).

export const ADSENSE_CLIENT = '' // ex.: 'ca-pub-1234567890123456'

// Slots nomeados para facilitar a manutenção.
export const AD_SLOTS = {
  sidebar: '', // ex.: '1234567890'
  belowChart: '', // ex.: '0987654321'
}

export const ADS_ENABLED = () => Boolean(ADSENSE_CLIENT)

let scriptPromise = null

/** Carrega o script do AdSense uma única vez, sob demanda. */
export function loadAdSense() {
  if (!ADSENSE_CLIENT) return Promise.resolve(false)
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise((resolve) => {
    const existing = document.querySelector('script[data-adsense]')
    if (existing) {
      resolve(true)
      return
    }
    const s = document.createElement('script')
    s.async = true
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`
    s.crossOrigin = 'anonymous'
    s.setAttribute('data-adsense', 'true')
    s.onload = () => resolve(true)
    s.onerror = () => resolve(false)
    document.head.appendChild(s)
  })
  return scriptPromise
}
