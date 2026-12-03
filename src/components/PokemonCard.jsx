import {
  capitalizar,
  formatarAltura,
  formatarNumeroPokedex,
  formatarPeso,
  humanizar,
  rotuloTipo,
} from '../lib/formato'

/**
 * Mapa de cores por tipo — objeto literal com classes completas.
 *
 * IMPORTANTE: nada de `bg-${tipo}-100`. O Tailwind gera CSS varrendo o código
 * em busca de classes literais; uma classe montada por interpolação não existe
 * no arquivo final e o badge sairia sem cor.
 */
const CORES_POR_TIPO = {
  normal: 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-600/50 dark:bg-slate-700/40 dark:text-slate-200',
  fire: 'border-orange-200 bg-orange-100 text-orange-800 dark:border-orange-500/40 dark:bg-orange-500/15 dark:text-orange-200',
  water: 'border-blue-200 bg-blue-100 text-blue-800 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-200',
  grass: 'border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200',
  electric: 'border-yellow-200 bg-yellow-100 text-yellow-800 dark:border-yellow-500/40 dark:bg-yellow-500/15 dark:text-yellow-200',
  ice: 'border-cyan-200 bg-cyan-100 text-cyan-800 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-200',
  fighting: 'border-red-200 bg-red-100 text-red-800 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-200',
  poison: 'border-purple-200 bg-purple-100 text-purple-800 dark:border-purple-500/40 dark:bg-purple-500/15 dark:text-purple-200',
  ground: 'border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200',
  flying: 'border-sky-200 bg-sky-100 text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-200',
  psychic: 'border-pink-200 bg-pink-100 text-pink-800 dark:border-pink-500/40 dark:bg-pink-500/15 dark:text-pink-200',
  bug: 'border-lime-200 bg-lime-100 text-lime-800 dark:border-lime-500/40 dark:bg-lime-500/15 dark:text-lime-200',
  rock: 'border-stone-200 bg-stone-100 text-stone-700 dark:border-stone-500/40 dark:bg-stone-500/20 dark:text-stone-200',
  ghost: 'border-violet-200 bg-violet-100 text-violet-800 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-200',
  dragon: 'border-indigo-200 bg-indigo-100 text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200',
  dark: 'border-neutral-300 bg-neutral-200 text-neutral-800 dark:border-neutral-500/40 dark:bg-neutral-500/20 dark:text-neutral-200',
  steel: 'border-zinc-200 bg-zinc-200 text-zinc-700 dark:border-zinc-500/40 dark:bg-zinc-500/20 dark:text-zinc-200',
  fairy: 'border-rose-200 bg-rose-100 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200',
}

const COR_PADRAO =
  'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-600/50 dark:bg-slate-700/40 dark:text-slate-200'

const STATS_PRINCIPAIS = ['hp', 'attack', 'defense']

const ROTULOS_STATS = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
}

// Maior base stat possível na PokéAPI (Blissey, HP 255) — usado como escala da barra.
const MAX_STAT = 255

function larguraBarra(valor) {
  const proporcao = (Number(valor) / MAX_STAT) * 100
  if (!Number.isFinite(proporcao)) return 0
  return Math.max(6, Math.min(100, Math.round(proporcao)))
}

function PokemonCard({ pokemon }) {
  const stats = STATS_PRINCIPAIS.map((chave) =>
    (pokemon.stats ?? []).find((stat) => stat.nome === chave),
  ).filter(Boolean)

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="grid gap-6 p-6 sm:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-44 w-44 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 via-violet-50 to-white dark:from-slate-800 dark:via-slate-800 dark:to-slate-900">
            <img
              src={pokemon.imagem}
              alt={`Sprite oficial de ${capitalizar(pokemon.nome)}`}
              width="176"
              height="176"
              loading="lazy"
              className="h-40 w-40 object-contain drop-shadow-sm"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {pokemon.tipos.map((tipo) => (
              <span
                key={tipo}
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                  CORES_POR_TIPO[tipo] ?? COR_PADRAO
                }`}
              >
                {rotuloTipo(tipo)}
              </span>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            {formatarNumeroPokedex(pokemon.id)}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {capitalizar(pokemon.nome)}
          </h2>

          <dl className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Altura
              </dt>
              <dd className="mt-1 text-lg font-semibold text-slate-800 dark:text-slate-100">
                {formatarAltura(pokemon.altura)}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Peso
              </dt>
              <dd className="mt-1 text-lg font-semibold text-slate-800 dark:text-slate-100">
                {formatarPeso(pokemon.peso)}
              </dd>
            </div>
          </dl>

          <div className="mt-5">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Habilidades
            </h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {pokemon.habilidades.map((habilidade) => (
                <li
                  key={habilidade}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                >
                  {humanizar(habilidade)}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Atributos principais
            </h3>
            <ul className="mt-2 space-y-3">
              {stats.map((stat) => (
                <li key={stat.nome}>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span>{ROTULOS_STATS[stat.nome] ?? humanizar(stat.nome)}</span>
                    <span className="tabular-nums">{stat.valor}</span>
                  </div>
                  <div
                    className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                    role="presentation"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                      style={{ width: `${larguraBarra(stat.valor)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}

export default PokemonCard
