function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white shadow-sm">
            R
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
              Trilha React
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Desenvolvimento de Interfaces Dinâmicas e Reativas
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-500/30">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500" aria-hidden="true" />
          Entregável 6 · Semana 13
        </span>
      </div>
    </header>
  )
}

export default Header
