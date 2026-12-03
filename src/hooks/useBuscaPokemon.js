import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchPokemon } from '../services/pokeapi'
import { NaoEncontradoError, mensagemDeErro } from '../lib/erros'

/**
 * Estado inicial — o app abre "parado", explicando o que fazer.
 * `status` é uma união de strings: 'idle' | 'loading' | 'success' | 'notFound' | 'error'.
 */
const ESTADO_INICIAL = {
  status: 'idle',
  dados: null,
  mensagem: '',
  termoBuscado: '',
}

/**
 * Encapsula toda a máquina de estados da busca na PokéAPI.
 *
 * Nenhum `useEffect` dispara a busca: quem manda buscar é o evento de submit
 * do formulário (ou o clique em uma sugestão). O `useEffect` aqui existe
 * apenas para o cleanup — abortar a requisição quando o componente sai da tela.
 */
export default function useBuscaPokemon() {
  const [estado, setEstado] = useState(ESTADO_INICIAL)
  const controladorRef = useRef(null)
  const ultimoTermoRef = useRef('')
  const montadoRef = useRef(true)

  useEffect(() => {
    montadoRef.current = true

    // Cleanup do unmount: abortar evita que a resposta chegue depois e
    // tente atualizar o estado de um componente que já não está na tela.
    return () => {
      montadoRef.current = false
      controladorRef.current?.abort()
      controladorRef.current = null
    }
  }, [])

  const buscar = useCallback(async (termoBruto) => {
    const termo = String(termoBruto ?? '').trim()
    if (!termo) return

    // Cancela a busca anterior antes de começar a próxima: só a última
    // resposta interessa e a anterior para de consumir rede.
    controladorRef.current?.abort()
    const controlador = new AbortController()
    controladorRef.current = controlador
    ultimoTermoRef.current = termo

    setEstado({ status: 'loading', dados: null, mensagem: '', termoBuscado: termo })

    try {
      const dados = await fetchPokemon(termo, { signal: controlador.signal })
      // Proteção contra resposta atrasada de uma busca já cancelada.
      if (controlador.signal.aborted || !montadoRef.current) return
      setEstado({ status: 'success', dados, mensagem: '', termoBuscado: termo })
    } catch (erro) {
      // AbortError não é erro de verdade: foi o próprio app que cancelou.
      if (controlador.signal.aborted || erro?.name === 'AbortError') return
      if (!montadoRef.current) return

      if (erro instanceof NaoEncontradoError) {
        setEstado({ status: 'notFound', dados: null, mensagem: erro.message, termoBuscado: termo })
        return
      }

      setEstado({
        status: 'error',
        dados: null,
        mensagem: mensagemDeErro(erro),
        termoBuscado: termo,
      })
    } finally {
      if (controladorRef.current === controlador) controladorRef.current = null
    }
  }, [])

  /** Volta para o estado inicial (o botão "Limpar" do estado "não encontrado"). */
  const limpar = useCallback(() => {
    controladorRef.current?.abort()
    controladorRef.current = null
    ultimoTermoRef.current = ''
    setEstado(ESTADO_INICIAL)
  }, [])

  /** Repete a última busca — usado pelo botão "Tentar novamente". */
  const tentarNovamente = useCallback(() => {
    if (ultimoTermoRef.current) buscar(ultimoTermoRef.current)
  }, [buscar])

  return { ...estado, buscar, limpar, tentarNovamente }
}
