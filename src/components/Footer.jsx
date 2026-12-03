function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
        <p>Entregável 6 · Consumo de API Pública — PokeAPI v2.</p>
        <p>
          Dados e sprites por{' '}
          <a
            href="https://pokeapi.co/"
            target="_blank"
            rel="noreferrer"
            className="rounded font-medium text-indigo-600 transition hover:text-indigo-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            PokeAPI
          </a>{' '}
          · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}

export default Footer
