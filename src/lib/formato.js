/** Utilitários de formatação usados na interface. */

/** Deixa a primeira letra maiúscula: "pikachu" -> "Pikachu". */
export function capitalizar(texto) {
  const limpo = String(texto ?? '').trim()
  if (!limpo) return ''
  return limpo.charAt(0).toUpperCase() + limpo.slice(1)
}

/** Troca hífens por espaço e capitaliza: "solar-power" -> "Solar power". */
export function humanizar(texto) {
  return capitalizar(String(texto ?? '').replace(/-/g, ' '))
}

/** Número da Pokédex com 4 dígitos: 25 -> "#0025". */
export function formatarNumeroPokedex(id) {
  const numero = Number(id)
  if (!Number.isFinite(numero)) return '#----'
  return `#${String(numero).padStart(4, '0')}`
}

/**
 * A PokéAPI devolve altura em decímetros. 7 -> "0,7 m".
 * Usamos vírgula porque a interface está em português do Brasil.
 */
export function formatarAltura(decimetros) {
  const valor = Number(decimetros) / 10
  if (!Number.isFinite(valor)) return '—'
  return `${valor.toFixed(1).replace('.', ',')} m`
}

/**
 * A PokéAPI devolve peso em hectogramas. 69 -> "6,9 kg".
 */
export function formatarPeso(hectogramas) {
  const valor = Number(hectogramas) / 10
  if (!Number.isFinite(valor)) return '—'
  return `${valor.toFixed(1).replace('.', ',')} kg`
}

/** Nome do tipo em português para o badge do card. */
const TIPOS_EM_PORTUGUES = {
  normal: 'Normal',
  fire: 'Fogo',
  water: 'Água',
  grass: 'Planta',
  electric: 'Elétrico',
  ice: 'Gelo',
  fighting: 'Lutador',
  poison: 'Veneno',
  ground: 'Terra',
  flying: 'Voador',
  psychic: 'Psíquico',
  bug: 'Inseto',
  rock: 'Pedra',
  ghost: 'Fantasma',
  dragon: 'Dragão',
  dark: 'Sombrio',
  steel: 'Aço',
  fairy: 'Fada',
}

export function rotuloTipo(tipo) {
  return TIPOS_EM_PORTUGUES[tipo] ?? humanizar(tipo)
}
