// Informações públicas do site. Ajuste conforme seu domínio/contato reais.

export const SITE = {
  name: 'CrochetCute Studio',
  // Usado em textos legais e SEO. Troque pelo domínio final quando publicar.
  url: 'https://croche-studio.example.com',
  // E-mail de contato exibido nas páginas Sobre/Contato e Política.
  contactEmail: 'contato@croche-studio.example.com',
  // País/legislação de referência para os textos legais.
  jurisdiction: 'Brasil (LGPD - Lei nº 13.709/2018)',
}

const CONSENT_KEY = 'cc.consent'

export function getStoredConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY)
  } catch {
    return null
  }
}
