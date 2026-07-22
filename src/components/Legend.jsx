import { STITCH_ORDER, STITCHES } from '../lib/stitches.js'
import { SymbolChip } from '../lib/Symbols.jsx'

export default function Legend() {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {STITCH_ORDER.map((code) => {
        const def = STITCHES[code]
        return (
          <div
            key={code}
            className="flex items-center gap-2 rounded-2xl bg-cream px-3 py-2 ring-1 ring-black/5 dark:bg-slate-700/60 dark:ring-white/5"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white shadow-soft dark:bg-slate-800">
              <SymbolChip code={code} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold text-slate-700 dark:text-slate-100">
                {def.name}
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wide text-slate-400">
                {def.code}
              </span>
            </span>
          </div>
        )
      })}
    </div>
  )
}
