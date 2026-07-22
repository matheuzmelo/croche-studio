import { useEffect, useMemo, useRef, useState } from 'react'
import { FileDown, Pencil, Eye, Loader2 } from 'lucide-react'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { SEED_RECIPES, makeId } from './lib/seedData.js'
import { parseRecipe } from './lib/parser.js'
import { exportRecipesJSON, readRecipesJSON, exportNodeToPDF } from './lib/exporters.js'
import Header from './components/Header.jsx'
import RecipeList from './components/RecipeList.jsx'
import RecipeEditor from './components/RecipeEditor.jsx'
import ChartRenderer from './components/ChartRenderer.jsx'
import Legend from './components/Legend.jsx'
import AdUnit from './components/AdUnit.jsx'
import CookieConsent from './components/CookieConsent.jsx'
import { PrivacyPolicy, TermsOfUse, About } from './components/LegalPages.jsx'
import { AD_SLOTS } from './lib/ads.js'

export default function App() {
  const [recipes, setRecipes] = useLocalStorage('cc.recipes', SEED_RECIPES)
  const [dark, setDark] = useLocalStorage('cc.theme.dark', false)
  const [activeId, setActiveId] = useLocalStorage('cc.activeId', SEED_RECIPES[0]?.id || null)
  const [editing, setEditing] = useState(false)
  const [exporting, setExporting] = useState(false)

  // 'app' | 'privacy' | 'terms' | 'about'
  const [route, setRoute] = useState('app')
  // null (sem decisão) | 'accepted' | 'rejected'
  const [consent, setConsent] = useLocalStorage('cc.consent', null)
  const adsAllowed = consent === 'accepted'

  const fileInputRef = useRef(null)
  const printRef = useRef(null)

  // Apply theme to <html>
  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [dark])

  // Keep a valid active recipe selected.
  useEffect(() => {
    if (recipes.length === 0) {
      if (activeId !== null) setActiveId(null)
      return
    }
    if (!recipes.some((r) => r.id === activeId)) {
      setActiveId(recipes[0].id)
    }
  }, [recipes, activeId, setActiveId])

  const active = useMemo(
    () => recipes.find((r) => r.id === activeId) || null,
    [recipes, activeId],
  )
  const parsed = useMemo(
    () => (active ? parseRecipe(active.source) : null),
    [active],
  )

  function updateActiveSource(updater) {
    setRecipes((prev) =>
      prev.map((r) =>
        r.id === activeId
          ? { ...r, source: typeof updater === 'function' ? updater(r.source) : updater }
          : r,
      ),
    )
  }

  function addRecipe() {
    const id = makeId()
    const fresh = {
      id,
      source: `TITULO: Nova Receita\nTIPO: Circular\nCARR 1: 6 corr, 1 pbx\nCARR 2: 6 aum`,
    }
    setRecipes((prev) => [fresh, ...prev])
    setActiveId(id)
    setEditing(true)
  }

  function deleteRecipe(id) {
    if (!window.confirm('Excluir esta receita? Isso não pode ser desfeito.')) return
    setRecipes((prev) => prev.filter((r) => r.id !== id))
  }

  function selectRecipe(id) {
    setActiveId(id)
    setEditing(false)
  }

  function editRecipe(id) {
    setActiveId(id)
    setEditing(true)
  }

  function handleImportClick() {
    fileInputRef.current?.click()
  }

  async function handleFile(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const data = await readRecipesJSON(file)
      // normalize: ensure id + source
      const normalized = data
        .filter((r) => r && typeof r.source === 'string')
        .map((r) => ({ id: r.id || makeId(), source: r.source }))
      if (normalized.length === 0) {
        alert('Nenhuma receita válida encontrada no arquivo.')
        return
      }
      setRecipes(normalized)
      setActiveId(normalized[0].id)
      setEditing(false)
    } catch (err) {
      alert('Falha ao importar: ' + err.message)
    }
  }

  async function handleExportPDF() {
    if (!printRef.current) return
    setExporting(true)
    try {
      await exportNodeToPDF(printRef.current, parsed?.title || 'grafico')
    } catch (err) {
      alert('Falha ao gerar PDF: ' + err.message)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream text-slate-800 transition-colors dark:bg-slateDark dark:text-slate-100">
      <Header
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        onExportJSON={() => exportRecipesJSON(recipes)}
        onImportJSON={handleImportClick}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleFile}
        className="hidden"
      />

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-6 lg:grid-cols-[300px_1fr]">
        <div className="flex flex-col gap-4">
          <RecipeList
            recipes={recipes}
            activeId={activeId}
            onSelect={selectRecipe}
            onEdit={editRecipe}
            onDelete={deleteRecipe}
            onAdd={addRecipe}
          />
          <AdUnit slot={AD_SLOTS.sidebar} format="vertical" adsAllowed={adsAllowed} />
        </div>

        <section className="flex flex-col gap-4">
          {!active ? (
            <div className="grid place-items-center rounded-3xl bg-white/60 p-16 text-center text-slate-400 shadow-soft dark:bg-slate-800/50">
              Selecione ou crie uma receita para começar.
            </div>
          ) : (
            <>
              {/* Toolbar */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 no-print"
                data-html2canvas-ignore="true"
              >
                <div className="inline-flex rounded-2xl bg-white p-1 shadow-soft ring-1 ring-black/5 dark:bg-slate-700 dark:ring-white/5">
                  <ToggleBtn active={!editing} onClick={() => setEditing(false)}>
                    <Eye size={15} /> Visualizar
                  </ToggleBtn>
                  <ToggleBtn active={editing} onClick={() => setEditing(true)}>
                    <Pencil size={15} /> Editar
                  </ToggleBtn>
                </div>

                <button
                  onClick={handleExportPDF}
                  disabled={exporting}
                  className="flex items-center gap-2 rounded-2xl bg-pinkPop px-4 py-2.5 text-sm font-bold text-white shadow-soft transition hover:brightness-105 disabled:opacity-60"
                >
                  {exporting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <FileDown size={16} />
                  )}
                  Exportar PDF
                </button>
              </div>

              {editing && (
                <div className="rounded-3xl bg-white/70 p-4 shadow-soft ring-1 ring-black/5 dark:bg-slate-800/60 dark:ring-white/5">
                  <RecipeEditor
                    value={active.source}
                    onChange={(v) => updateActiveSource(v)}
                  />
                </div>
              )}

              {/* Printable area */}
              <div
                ref={printRef}
                className="flex flex-col gap-5 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 dark:bg-slate-800 dark:ring-white/5"
              >
                <div className="text-center">
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-700 dark:text-slate-100">
                    {parsed.title}
                  </h2>
                  <p className="text-xs font-semibold uppercase tracking-widest text-pinkPop">
                    {parsed.type}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wide text-slate-400">
                    Legenda
                  </h3>
                  <Legend />
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wide text-slate-400">
                    Gráfico
                  </h3>
                  <div className="rounded-2xl bg-cream p-2 dark:bg-slate-900/40">
                    <ChartRenderer source={active.source} />
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wide text-slate-400">
                    Receita
                  </h3>
                  <div className="space-y-1 rounded-2xl bg-cream p-4 text-sm dark:bg-slate-900/40">
                    {parsed.rows.map((row) => (
                      <p key={row.index} className="text-slate-600 dark:text-slate-200">
                        <span className="font-bold text-slate-800 dark:text-white">
                          CARR {row.index}:
                        </span>{' '}
                        {formatRow(row.stitches)}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <AdUnit slot={AD_SLOTS.belowChart} format="auto" />
            </>
          )}
        </section>
      </main>

      <footer className="pb-8 pt-2 text-center text-xs text-slate-400 no-print">
        Feito com carinho · CrochetCute Studio · dados salvos no seu navegador
      </footer>
    </div>
  )
}

function ToggleBtn({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition ${
        active
          ? 'bg-babypink text-slate-700 shadow-soft dark:bg-pinkPop/30 dark:text-white'
          : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
      }`}
    >
      {children}
    </button>
  )
}

// Collapse consecutive identical stitches for a readable summary.
function formatRow(stitches) {
  const parts = []
  let i = 0
  while (i < stitches.length) {
    let j = i
    while (j < stitches.length && stitches[j] === stitches[i]) j++
    const count = j - i
    parts.push(count > 1 ? `${count} ${stitches[i]}` : stitches[i])
    i = j
  }
  return parts.join(', ')
}
