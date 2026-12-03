import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import SearchForm from './components/SearchForm'
import PokemonCard from './components/PokemonCard'
import Spinner from './components/Spinner'
import ErrorState from './components/ErrorState'
import EmptyState from './components/EmptyState'
import IdleState from './components/IdleState'
import useBuscaPokemon from './hooks/useBuscaPokemon'

function App() {
  const { status, dados, mensagem, termoBuscado, buscar, limpar, tentarNovamente } =
    useBuscaPokemon()

  // O input é controlado aqui porque o botão "Limpar" (estado "não encontrado")
  // precisa esvaziar o campo e voltar o app para o estado inicial.
  const [termo, setTermo] = useState('')

  function aoBuscar(evento) {
    evento.preventDefault()
    buscar(termo)
  }

  function aoSugerir(nome) {
    setTermo(nome)
    buscar(nome)
  }

  function aoLimpar() {
    limpar()
    setTermo('')
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-500">
            Consumo de API pública
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            PokéBusca
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Consulte qualquer Pokémon na <strong>PokeAPI v2</strong> e acompanhe cada estado da
            requisição: inicial, carregando, sucesso, não encontrado e erro. O serviço isola o{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[0.85em] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              fetch
            </code>
            , converte o 404 em uma exceção própria e usa{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[0.85em] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              AbortController
            </code>{' '}
            para cancelar buscas antigas.
          </p>
        </div>

        <div className="mt-6">
          <SearchForm
            termo={termo}
            aoMudarTermo={setTermo}
            aoBuscar={aoBuscar}
            aoSugerir={aoSugerir}
            carregando={status === 'loading'}
          />
        </div>

        <section aria-live="polite" aria-busy={status === 'loading'} className="mt-6">
          {status === 'idle' && <IdleState />}
          {status === 'loading' && <Spinner />}
          {status === 'success' && dados && <PokemonCard pokemon={dados} />}
          {status === 'notFound' && <EmptyState termo={termoBuscado} aoLimpar={aoLimpar} />}
          {status === 'error' && (
            <ErrorState mensagem={mensagem} aoTentarNovamente={tentarNovamente} />
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App
