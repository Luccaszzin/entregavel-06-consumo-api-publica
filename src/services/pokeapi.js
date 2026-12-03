import { NaoEncontradoError } from '../lib/erros'

const BASE_URL = 'https://pokeapi.co/api/v2'
const CDN_ARTWORK =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork'

/**
 * Busca um Pokémon pelo nome ou pelo número da Pokédex.
 *
 * @param {string | number} nomeOuId  Nome ("pikachu") ou id (25).
 * @param {{ signal?: AbortSignal }} [opcoes]  Sinal para cancelar a requisição.
 * @returns {Promise<{
 *   id: number,
 *   nome: string,
 *   imagem: string,
 *   tipos: string[],
 *   altura: number,
 *   peso: number,
 *   habilidades: string[],
 *   stats: { nome: string, valor: number }[]
 * }>}
 * @throws {NaoEncontradoError} quando a PokéAPI responde 404.
 * @throws {Error} quando o termo é vazio, a rede falha ou o HTTP dá erro.
 */
export async function fetchPokemon(nomeOuId, { signal } = {}) {
  const termo = String(nomeOuId).trim().toLowerCase()
  if (!termo) throw new Error('Informe um nome ou número de Pokémon.')

  // O `fetch` só rejeita a promise em falha de rede/DNS/CORS (ou aborto).
  // Um 404 ou um 500 chegam como resposta HTTP válida, com `ok: false`,
  // então precisamos checar `resposta.ok` manualmente para transformar
  // status de erro em exceção — senão o app seguiria como se fosse sucesso.
  // O `signal` permite abortar a busca (nova busca ou unmount), o que
  // economiza banda e evita atualizar estado de um componente que saiu da tela.
  const resposta = await fetch(`${BASE_URL}/pokemon/${encodeURIComponent(termo)}`, { signal })

  if (!resposta.ok) {
    if (resposta.status === 404) {
      throw new NaoEncontradoError(`Nenhum Pokémon encontrado para "${termo}".`)
    }
    throw new Error(`Falha na requisição (HTTP ${resposta.status}).`)
  }

  let dados
  try {
    dados = await resposta.json()
  } catch {
    // Resposta 200 com corpo quebrado (raro, mas acontece em proxy/captive portal).
    throw new Error('A PokéAPI respondeu em um formato inesperado.')
  }

  // O sprite oficial vem da mesma CDN; o fallback garante imagem para
  // formas que ainda não têm artwork.
  const imagem =
    dados.sprites?.other?.['official-artwork']?.front_default ??
    dados.sprites?.front_default ??
    `${CDN_ARTWORK}/${dados.id}.png`

  return {
    id: dados.id,
    nome: dados.name,
    imagem,
    tipos: (dados.types ?? []).map((item) => item.type.name),
    altura: dados.height,
    peso: dados.weight,
    habilidades: (dados.abilities ?? []).map((item) => item.ability.name),
    stats: (dados.stats ?? []).map((item) => ({
      nome: item.stat.name,
      valor: item.base_stat,
    })),
  }
}
