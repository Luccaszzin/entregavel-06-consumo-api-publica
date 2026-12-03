/**
 * Estado de carregamento: spinner + skeleton do card.
 * O skeleton mantém a altura parecida com a do resultado para a tela não "pular".
 */
function Spinner() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center gap-3">
        <span
          className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600 dark:border-slate-700 dark:border-t-indigo-400"
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Buscando na PokéAPI...
        </p>
      </div>

      <div className="mt-6 grid animate-pulse gap-6 sm:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-44 w-44 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="flex gap-2">
            <div className="h-6 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-6 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="h-3 w-16 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-48 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="h-16 rounded-xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-16 rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="flex gap-2">
            <div className="h-6 w-20 rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="h-6 w-24 rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="h-6 w-16 rounded-lg bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-2 w-4/5 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-2 w-3/5 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  )
}

export default Spinner
