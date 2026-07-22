import { Eye, Pencil, Trash2, Plus, CircleDot, AlignLeft } from 'lucide-react'
import { parseRecipe } from '../lib/parser.js'

export default function RecipeList({
  recipes,
  activeId,
  onSelect,
  onEdit,
  onDelete,
  onAdd,
}) {
  return (
    <aside className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-400">
          Minhas Receitas
        </h2>
        <button
          onClick={onAdd}
          title="Nova receita"
          className="flex items-center gap-1 rounded-full bg-mintPop/70 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-soft transition hover:bg-mintPop no-print"
          data-html2canvas-ignore="true"
        >
          <Plus size={14} /> Nova
        </button>
      </div>

      <ul className="flex flex-col gap-2">
        {recipes.length === 0 && (
          <li className="rounded-2xl bg-white/60 p-4 text-center text-sm text-slate-400 dark:bg-slate-700/40">
            Nenhuma receita. Crie uma nova!
          </li>
        )}
        {recipes.map((r) => {
          const meta = parseRecipe(r.source)
          const active = r.id === activeId
          return (
            <li
              key={r.id}
              className={`group flex items-center gap-2 rounded-2xl p-3 ring-1 transition ${
                active
                  ? 'bg-babypink ring-pinkPop/50 dark:bg-pinkPop/20 dark:ring-pinkPop/40'
                  : 'bg-white ring-black/5 hover:bg-lavender/50 dark:bg-slate-700/70 dark:ring-white/5 dark:hover:bg-slate-700'
              }`}
            >
              <button
                onClick={() => onSelect(r.id)}
                className="flex min-w-0 flex-1 items-center gap-2 text-left"
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
                    meta.type === 'Circular'
                      ? 'bg-lavender text-lavPop dark:bg-lavPop/20'
                      : 'bg-mint text-mintPop dark:bg-mintPop/20'
                  }`}
                >
                  {meta.type === 'Circular' ? (
                    <CircleDot size={16} />
                  ) : (
                    <AlignLeft size={16} />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-slate-700 dark:text-slate-100">
                    {meta.title}
                  </span>
                  <span className="block text-[11px] font-medium text-slate-400">
                    {meta.type} · {meta.rows.length} carr.
                  </span>
                </span>
              </button>

              <div
                className="flex items-center gap-1 no-print"
                data-html2canvas-ignore="true"
              >
                <MiniBtn title="Visualizar" onClick={() => onSelect(r.id)}>
                  <Eye size={15} />
                </MiniBtn>
                <MiniBtn title="Editar" onClick={() => onEdit(r.id)}>
                  <Pencil size={15} />
                </MiniBtn>
                <MiniBtn title="Excluir" danger onClick={() => onDelete(r.id)}>
                  <Trash2 size={15} />
                </MiniBtn>
              </div>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

function MiniBtn({ children, onClick, title, danger }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`grid h-7 w-7 place-items-center rounded-lg text-slate-400 transition hover:bg-white hover:shadow-soft dark:hover:bg-slate-600 ${
        danger ? 'hover:text-red-400' : 'hover:text-slate-700 dark:hover:text-slate-100'
      }`}
    >
      {children}
    </button>
  )
}
