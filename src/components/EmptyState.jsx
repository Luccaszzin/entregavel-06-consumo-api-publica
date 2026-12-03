/**
 * O desafio da Parte 3: "vazio/não encontrado".
 *
 * Um 404 não é um erro de sistema — é uma resposta legítima da API dizendo
 * "esse Pokémon não existe". Por isso a tela é amigável, sugere o que tentar
 * e oferece o botão "Limpar", que volta para o estado inicial e esvazia o campo.
 */
function EmptyState({ termo, aoLimpar }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-9 w-9 text-slate-400 dark:text-slate-500"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.6-3.6" />
          <path d="M8.5 11h5" />
        </svg>
      </div>

      <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
        Nenhum Pokémon encontrado
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Não encontramos nada para{' '}
        <span className="font-semibold text-slate-900 dark:text-white">“{termo}”</span> na
        Pokédex. Pode ser um nome escrito de outro jeito ou um número que ainda não existe.
      </p>

      <ul className="mx-auto mt-5 max-w-md space-y-2 text-left text-sm text-slate-600 dark:text-slate-300">
        <li className="flex gap-2">
          <span aria-hidden="true" className="text-violet-500">
            •
          </span>
          Confira a grafia — a busca aceita nomes em inglês, como <em>pikachu</em>.
        </li>
        <li className="flex gap-2">
          <span aria-hidden="true" className="text-violet-500">
            •
          </span>
          Tente pelo número da Pokédex, de 1 a 1025 (por exemplo, <em>25</em>).
        </li>
        <li className="flex gap-2">
          <span aria-hidden="true" className="text-violet-500">
            •
          </span>
          Use uma das sugestões acima para voltar a navegar.
        </li>
      </ul>

      <button
        type="button"
        onClick={aoLimpar}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M3 6h18" />
          <path d="M8 6V4h8v2" />
          <path d="m6 6 1 14h10l1-14" />
        </svg>
        Limpar
      </button>
    </div>
  )
}

export default EmptyState
