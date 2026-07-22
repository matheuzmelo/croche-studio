import { Cookie } from 'lucide-react'

/**
 * Banner de consentimento de cookies (LGPD/GDPR).
 * Aparece apenas quando ainda não há decisão registrada.
 *
 * @param {{ onAccept: () => void, onReject: () => void, onOpenPrivacy: () => void }} props
 */
export default function CookieConsent({ onAccept, onReject, onOpenPrivacy }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4 no-print"
      data-html2canvas-ignore="true"
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-3xl bg-white/95 p-4 shadow-soft ring-1 ring-black/10 backdrop-blur-md dark:bg-slate-800/95 dark:ring-white/10 sm:flex-row sm:items-center">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-butter text-slate-700 dark:bg-butterPop/20 dark:text-butterPop">
          <Cookie size={22} />
        </span>
        <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Usamos armazenamento local para lembrar suas preferências e podemos
          exibir anúncios que utilizam cookies. Você aceita cookies de
          publicidade?{' '}
          <button
            onClick={onOpenPrivacy}
            className="font-semibold text-pinkPop underline"
          >
            Saiba mais
          </button>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={onReject}
            className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
          >
            Recusar
          </button>
          <button
            onClick={onAccept}
            className="rounded-2xl bg-pinkPop px-4 py-2 text-sm font-bold text-white shadow-soft transition hover:brightness-105"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  )
}
