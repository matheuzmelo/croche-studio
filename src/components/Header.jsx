import { Moon, Sun, Download, Upload } from 'lucide-react'

export default function Header({ dark, onToggleDark, onExportJSON, onImportJSON }) {
  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-cream/80 backdrop-blur-md dark:border-white/5 dark:bg-slateDark/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-babypink shadow-soft animate-floaty dark:bg-pinkPop/30">
            <YarnIcon />
          </span>
          <div className="leading-tight">
            <h1 className="text-lg font-extrabold tracking-tight text-slate-700 dark:text-slate-100">
              CrochetCute <span className="text-pinkPop">Studio</span>
            </h1>
            <p className="text-xs font-medium text-slate-400">
              Gerador &amp; gerenciador de gráficos de crochê
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 no-print" data-html2canvas-ignore="true">
          <HeaderBtn onClick={onImportJSON} title="Importar JSON">
            <Upload size={16} />
            <span className="hidden sm:inline">Importar</span>
          </HeaderBtn>
          <HeaderBtn onClick={onExportJSON} title="Exportar JSON">
            <Download size={16} />
            <span className="hidden sm:inline">Exportar</span>
          </HeaderBtn>
          <button
            onClick={onToggleDark}
            title="Alternar tema"
            className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-slate-600 shadow-soft ring-1 ring-black/5 transition hover:scale-105 dark:bg-slate-700 dark:text-butterPop dark:ring-white/5"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  )
}

function HeaderBtn({ children, onClick, title }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="flex items-center gap-1.5 rounded-2xl bg-white px-3 py-2 text-sm font-semibold text-slate-600 shadow-soft ring-1 ring-black/5 transition hover:bg-lavender hover:text-slate-800 dark:bg-slate-700 dark:text-slate-200 dark:ring-white/5 dark:hover:bg-slate-600"
    >
      {children}
    </button>
  )
}

function YarnIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="13" fill="#FF9EB5" />
      <path
        d="M6 16a10 10 0 0 1 20 0M10 8a12 12 0 0 1 0 16M22 8a12 12 0 0 0 0 16M16 3a13 13 0 0 1 0 26"
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
        opacity="0.85"
      />
    </svg>
  )
}
