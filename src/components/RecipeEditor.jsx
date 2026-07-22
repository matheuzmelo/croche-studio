import { useMemo } from 'react'
import { AlertTriangle, Wand2 } from 'lucide-react'
import { parseRecipe } from '../lib/parser.js'
import { STITCH_ORDER, STITCHES } from '../lib/stitches.js'

export default function RecipeEditor({ value, onChange }) {
  const parsed = useMemo(() => parseRecipe(value), [value])

  function insert(token) {
    onChange((value || '') + (value && !value.endsWith('\n') ? ' ' : '') + token)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-xs font-bold text-slate-400">
          <Wand2 size={13} className="mr-1 inline" /> Inserir:
        </span>
        {STITCH_ORDER.map((code) => (
          <button
            key={code}
            onClick={() => insert(code)}
            title={STITCHES[code].name}
            className="rounded-full px-2.5 py-1 text-xs font-bold text-slate-700 shadow-soft transition hover:scale-105"
            style={{ backgroundColor: STITCHES[code].color + '55' }}
          >
            {code}
          </button>
        ))}
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        rows={12}
        className="w-full resize-y rounded-2xl border-0 bg-white p-4 font-mono text-sm text-slate-700 shadow-soft ring-1 ring-black/5 outline-none transition focus:ring-2 focus:ring-pinkPop/60 dark:bg-slate-800 dark:text-slate-100 dark:ring-white/5"
        placeholder={`TITULO: Minha peça\nTIPO: Circular\nCARR 1: 6 corr, 1 pbx\nCARR 2: 6 aum`}
      />

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <Badge label={`Título: ${parsed.title}`} tone="pink" />
        <Badge label={`Tipo: ${parsed.type}`} tone="lav" />
        <Badge label={`Carreiras: ${parsed.rows.length}`} tone="mint" />
        <Badge
          label={`Pontos: ${parsed.rows.reduce((a, r) => a + r.stitches.length, 0)}`}
          tone="butter"
        />
      </div>

      {parsed.errors.length > 0 && (
        <div className="rounded-2xl bg-amber-50 p-3 text-xs text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/20">
          <p className="mb-1 flex items-center gap-1 font-bold">
            <AlertTriangle size={14} /> Avisos do parser
          </p>
          <ul className="list-inside list-disc space-y-0.5">
            {parsed.errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function Badge({ label, tone }) {
  const tones = {
    pink: 'bg-babypink text-slate-700 dark:bg-pinkPop/20 dark:text-pinkPop',
    lav: 'bg-lavender text-slate-700 dark:bg-lavPop/20 dark:text-lavPop',
    mint: 'bg-mint text-slate-700 dark:bg-mintPop/20 dark:text-mintPop',
    butter: 'bg-butter text-slate-700 dark:bg-butterPop/20 dark:text-butterPop',
  }
  return (
    <span className={`rounded-full px-3 py-1 font-semibold ${tones[tone]}`}>
      {label}
    </span>
  )
}
