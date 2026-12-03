/**
 * Erros de domínio da aplicação.
 *
 * O serviço da PokéAPI precisa diferenciar "não existe" (HTTP 404) de
 * "deu ruim" (rede fora, servidor com problema, JSON inválido). Uma classe
 * própria permite que a UI decida isso com `instanceof`, sem inspecionar
 * strings de mensagem.
 */
export class NaoEncontradoError extends Error {
  constructor(mensagem = 'Nenhum Pokémon encontrado para esse termo.') {
    super(mensagem)
    this.name = 'NaoEncontradoError'
  }
}

/**
 * Traduz o erro capturado no `catch` para uma mensagem que faça sentido
 * para quem está usando o app.
 *
 * - `TypeError`: o `fetch` só rejeita assim quando a requisição nem chegou
 *   a virar resposta (DNS, offline, CORS). É falha de conexão.
 * - Qualquer outro erro: já vem com mensagem pronta do serviço (HTTP 400+,
 *   JSON inválido) ou é um caso inesperado.
 */
export function mensagemDeErro(erro) {
  if (erro instanceof NaoEncontradoError) return erro.message
  if (erro instanceof TypeError) {
    return 'Não foi possível falar com a PokéAPI. Verifique sua conexão e tente novamente.'
  }
  return erro?.message || 'Algo deu errado ao consultar a PokéAPI.'
}
