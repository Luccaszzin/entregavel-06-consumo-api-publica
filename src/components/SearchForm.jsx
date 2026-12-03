const SUGESTOES = ['Pikachu', 'Charizard', 'Mewtwo', 'Bulbasaur', 'Gengar', 'Dragonite']

/**
 * Formulário controlado. A busca só acontece no submit (Enter ou botão),
 * nunca ao digitar — é o evento que dispara a requisição.
 */
function SearchForm({ termo, aoMudarTermo, aoBuscar, aoSugerir, carregando }) {
  const vazio = termo.trim().length === 0

  return (
    <form
      onSubmit={aoBuscar}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >
      <label
        htmlFor="busca-pokemon"
        className="block text-sm font-semibold text-slate-700 dark:text-slate-200"
      >
        Nome ou número do Pokémon
      </label>

      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id="busca-pokemon"
          name="pokemon"
          type="search"
          value={termo}
          onChange={(evento) => aoMudarTermo(evento.target.value)}
          placeholder="Ex.: pikachu ou 25"
          autoComplete="off"
          spellCheck="false"
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
        />

        <button
          type="submit"
          disabled={vazio || carregando}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none dark:focus-visible:ring-offset-slate-900 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
        >
          {carregando && (
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              aria-hidden="true"
            />
          )}
          {carregando ? 'Buscando...' : 'Buscar'}
        </button>
      </div>

      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
        Sugestões
      </p>

      <div className="mt-2 flex flex-wrap gap-2">
        {SUGESTOES.map((nome) => (
          <button
            key={nome}
            type="button"
            onClick={() => aoSugerir(nome)}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
          >
            {nome}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        A busca é feita no envio do formulário (botão ou Enter). Nenhuma requisição é disparada
        enquanto você digita.
      </p>
    </form>
  )
}

export default SearchForm
