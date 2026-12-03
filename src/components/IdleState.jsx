/**
 * Estado inicial: nenhuma busca feita ainda.
 * Explica o fluxo em três passos — a tela nunca fica "vazia sem motivo".
 */
function IdleState() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h6" />
            <path d="M15 12h6" />
            <circle cx="12" cy="12" r="2.5" />
          </svg>
        </span>

        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Pronto para a primeira busca
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Escolha um Pokémon pelo nome ou pelo número e clique em <strong>Buscar</strong>. A
            requisição vai para a PokeAPI v2 — uma API pública, sem chave e com CORS liberado,
            que devolve 404 de verdade quando o Pokémon não existe.
          </p>

          <ol className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                1
              </span>
              Digite o nome (ex.: <em>charizard</em>) ou o número (ex.: <em>6</em>).
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                2
              </span>
              Envie o formulário com Enter ou com o botão — a busca nunca dispara ao digitar.
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                3
              </span>
              Enquanto carrega, você vê spinner e skeleton; se o nome não existir, aparece a tela
              de "não encontrado" com o botão <strong>Limpar</strong>.
            </li>
          </ol>

          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Atalho: os chips de sugestão acima fazem uma busca completa com um clique.
          </p>
        </div>
      </div>
    </div>
  )
}

export default IdleState
