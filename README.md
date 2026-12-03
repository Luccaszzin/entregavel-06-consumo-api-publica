# PokéBusca — Entregável 6 · Consumo de API Pública

App React que consome a **PokeAPI v2** com formulário de busca, cinco estados de interface bem definidos e tratamento de erro de rede, de erro HTTP e de "não encontrado".
Curso de Desenvolvimento de Interfaces Dinâmicas e Reativas (FRONTEND FAIXAS AZUIS) · Trilha React · Semana 13.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4.21-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-38B2AC?logo=tailwindcss&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

---

## Sobre o entregável

O objetivo da semana é consumir uma API pública de verdade e mostrar na tela tudo o que pode acontecer no caminho — sem `try/catch` genérico que engole erro nem tela em branco enquanto os dados não chegam.

O que foi implementado:

- **Formulário controlado com `useState`** — a busca é disparada pelo **submit** (botão ou Enter) e pelos **chips de sugestão**, nunca por um `useEffect` que observa o texto digitado.
- **Serviço isolado** (`src/services/pokeapi.js`) com `async/await`, checagem de `resposta.ok`, conversão do **404** em `NaoEncontradoError` e suporte a `AbortSignal`.
- **Cinco estados explícitos de UI**: `idle`, `loading`, `success`, `notFound` e `error`.
- **`loading`** com spinner e *skeleton* do card (`animate-pulse`), para a tela não pular quando o resultado chega.
- **`error`** com mensagem específica (rede × HTTP) e o botão **Tentar novamente**, que repete a última busca.
- **`notFound`** — o desafio da Parte 3 — com tela amigável, dicas de digitação e o botão **Limpar**, que volta ao estado inicial e esvazia o campo.
- **`success`** com sprite oficial, número da Pokédex, nome capitalizado, badges de tipo coloridos por tipo, altura e peso formatados em pt-BR, habilidades e três atributos principais com barras.
- **Cancelamento de requisição** com `AbortController` a cada nova busca e no unmount, com proteção contra resposta atrasada.
- Layout **mobile-first** em Tailwind v3, paleta `slate`/`indigo`/`violet` e foco visível em todos os controles.

## Como rodar localmente

Requisitos: Node.js 18 ou superior e npm.

```bash
npm install      # instala as dependências
npm run dev      # servidor de desenvolvimento (http://localhost:5173)
npm run build    # build de produção em dist/
npm run preview  # serve o build gerado
```

Não há variáveis de ambiente, chave de API nem backend: a PokeAPI é pública e libera CORS.

## Estrutura de pastas

```txt
06-consumo-api-publica/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── .gitignore
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── components/
    │   ├── Header.jsx
    │   ├── Footer.jsx
    │   ├── SearchForm.jsx
    │   ├── PokemonCard.jsx
    │   ├── Spinner.jsx
    │   ├── ErrorState.jsx
    │   ├── EmptyState.jsx
    │   └── IdleState.jsx
    ├── hooks/
    │   └── useBuscaPokemon.js
    ├── lib/
    │   ├── erros.js
    │   └── formato.js
    └── services/
        └── pokeapi.js
```

## A API

- **Endpoint:** `GET https://pokeapi.co/api/v2/pokemon/{nomeOuId}`
- **Autenticação:** nenhuma (API pública, gratuita, CORS liberado)
- **Documentação:** <https://pokeapi.co/docs/v2#pokemon>
- **Sprites:** `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png` — vem de CDN, então trocar o Pokémon não consome a API principal.

Exemplo de resposta resumida para `pikachu`:

```json
{
  "id": 25,
  "name": "pikachu",
  "height": 4,
  "weight": 60,
  "types": [{ "slot": 1, "type": { "name": "electric" } }],
  "abilities": [{ "ability": { "name": "static" }, "is_hidden": false }],
  "stats": [
    { "base_stat": 35, "stat": { "name": "hp" } },
    { "base_stat": 55, "stat": { "name": "attack" } },
    { "base_stat": 40, "stat": { "name": "defense" } }
  ],
  "sprites": {
    "other": {
      "official-artwork": {
        "front_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
      }
    }
  }
}
```

O que o serviço faz com essa resposta:

| Campo da API | Unidade | Vira na tela |
| --- | --- | --- |
| `height` | decímetros | `formatarAltura` → `0,4 m` |
| `weight` | hectogramas | `formatarPeso` → `6,0 kg` |
| `id` | inteiro | `formatarNumeroPokedex` → `#0025` |
| `types[].type.name` | string | badge colorido + rótulo em português (`Elétrico`) |
| `abilities[].ability.name` | string | `humanizar` → `Static` |
| `stats[].base_stat` | 0–255 | barra proporcional (`hp`, `attack`, `defense`) |

## Máquina de estados

O hook `useBuscaPokemon` guarda um único objeto de estado com `status`, `dados`, `mensagem` e `termoBuscado`. A UI nunca combina `carregando && dados` — cada status tem uma tela só dele.

| Estado | O que o usuário vê | O que dispara |
| --- | --- | --- |
| `idle` | Card explicativo com o passo a passo e a menção aos chips de sugestão | Primeira carga do app, ou o botão **Limpar** |
| `loading` | Spinner + skeleton do card e o texto "Buscando na PokéAPI..." | `submit` do formulário ou clique em um chip |
| `success` | `PokemonCard` com sprite, `#0025`, nome, tipos, altura, peso, habilidades e barras de atributos | Resposta `200` com JSON válido |
| `notFound` | Tela amigável citando o termo buscado, dicas e o botão **Limpar** | HTTP `404` → `NaoEncontradoError` |
| `error` | Ícone de alerta, mensagem do problema e o botão **Tentar novamente** | Falha de rede (`TypeError`), HTTP `5xx`/outros, JSON inválido |

As transições possíveis:

```txt
idle ──busca──► loading ──200──► success
                  │
                  ├──404──► notFound ──Limpar──► idle
                  │
                  └──erro──► error ──Tentar novamente──► loading
```

Nenhuma requisição nasce de `useEffect`: o efeito existe só para o *cleanup* do `AbortController` no unmount. Buscar no corpo do componente ou em um efeito que observa o input geraria requisição a cada tecla (e, sem array de dependências, um laço de render).

## Componentes e props

| Componente | Props | Papel |
| --- | --- | --- |
| `App` | — | Orquestra o hook, o termo do input e qual estado renderizar |
| `Header` | — | Marca "Trilha React" e etiqueta "Entregável 6 · Semana 13" |
| `Footer` | — | Créditos e link para a PokeAPI |
| `SearchForm` | `termo`, `aoMudarTermo`, `aoBuscar`, `aoSugerir`, `carregando` | Formulário controlado, botão de submit e chips de sugestão |
| `IdleState` | — | Instrução inicial em três passos |
| `Spinner` | — | Spinner + skeleton do card durante o `loading` |
| `PokemonCard` | `pokemon` | Resultado: sprite, tipos, medidas, habilidades e stats |
| `EmptyState` | `termo`, `aoLimpar` | "Não encontrado" com botão **Limpar** |
| `ErrorState` | `mensagem`, `aoTentarNovamente` | Erro de rede/HTTP com botão **Tentar novamente** |

O hook `useBuscaPokemon()` devolve `status`, `dados`, `mensagem`, `termoBuscado`, `buscar(termo)`, `limpar()` e `tentarNovamente()`.

### Cores por tipo com classes literais

Os badges usam um **objeto literal** que mapeia o tipo da API para uma string completa de classes (`fire`, `water`, `grass`, `electric`, `psychic`, `poison`, `flying`, `normal`, `bug`, `ground`, `rock`, `ice`, `dragon`, `dark`, `fairy`, `steel`, `fighting`, `ghost`), com um fallback para tipos novos:

```js
const CORES_POR_TIPO = {
  fire: 'border-orange-200 bg-orange-100 text-orange-800 ...',
  water: 'border-blue-200 bg-blue-100 text-blue-800 ...',
  // ...
}
```

O Tailwind gera CSS **varrendo o código atrás de classes literais**. Se eu escrevesse `` `bg-${tipo}-100` ``, essa classe não existiria no arquivo final e o badge sairia sem cor. Por isso o mapa, e não interpolação.

## AbortController e o perigo de `setState` depois do unmount

Cada busca cria um `AbortController` novo. O anterior é abortado no início da busca seguinte e no `cleanup` do `useEffect` de montagem:

```js
controladorRef.current?.abort()
const controlador = new AbortController()
controladorRef.current = controlador
setEstado({ status: 'loading', dados: null, mensagem: '', termoBuscado: termo })

try {
  const dados = await fetchPokemon(termo, { signal: controlador.signal })
  if (controlador.signal.aborted || !montadoRef.current) return
  setEstado({ status: 'success', dados, mensagem: '', termoBuscado: termo })
} catch (erro) {
  if (controlador.signal.aborted || erro?.name === 'AbortError') return
  // ...
}
```

Dois problemas resolvidos de uma vez:

1. **Resposta atrasada vence a atual.** Sem cancelar, buscar "pikachu" e logo depois "mewtwo" pode render o Pikachu se a primeira resposta chegar por último. Com o abort, a requisição antiga é descartada e o seu `catch` sai cedo (é `AbortError`, não é erro para mostrar ao usuário).
2. **`setState` depois do unmount.** Se o componente sair da tela com uma requisição em voo, o `then`/`catch` tentaria atualizar um componente que não existe mais — no React 18 isso não gera mais aviso, mas ainda é trabalho inútil e, em telas que reutilizam o mesmo estado, um risco real de vazar informação de uma busca para outra. O `montadoRef` é a segunda barreira, além do `signal.aborted`.

O `finally` só limpa a referência se ela ainda for do controlador atual (`if (controladorRef.current === controlador)`), garantindo que uma busca nova não tenha o seu controlador apagado pela antiga.

## Parte 4 – Para Pensar

**"Por que o `useEffect` é o local ideal para chamadas de API? Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?"**

Eu demorei para entender que `useEffect` não é "o lugar onde se busca dados", e sim o lugar onde o componente se **sincroniza com sistemas externos** — o DOM, um timer, a rede. Buscar na API é um efeito colateral: não é um cálculo derivado do estado, é uma conversa com algo que está fora do React. Se eu colocasse o `fetch` no corpo do componente, ele rodaria a cada renderização, e como a resposta normalmente termina em `setState`, o próximo render dispararia outra busca — um laço que só para quando a aba trava. O efeito resolve isso porque roda depois da renderização e só se repete quando o array de dependências muda; sem array, ele roda a cada render, então o array vazio (ou com as dependências certas) é o que transforma "sempre" em "quando precisa".

Mas a pergunta tem uma pegadinha que vale esclarecer: dizer que `useEffect` é sempre o local ideal é impreciso. Neste projeto a busca é **acionada por um evento** — o submit do formulário — e o lugar correto disso é o handler do evento, que já roda em resposta a uma ação do usuário e tem acesso ao valor do input no momento do clique. O `useEffect` brilha no outro caso: quando a busca depende de um parâmetro que existe antes da interação, como o `:id` de uma rota (`useEffect(() => { buscar(id) }, [id])`). Aí o componente precisa reagir a uma mudança que não veio de um clique dele. Nos dois casos o `cleanup` é obrigatório: é ele que aborta a requisição quando o componente sai da tela ou quando o parâmetro muda, evitando a resposta atrasada sobrescrever o estado mais novo.

Do lado dos erros, a primeira coisa que aprendi é que `fetch` é otimista demais: ele só **rejeita** a promise quando a requisição nem chegou a virar resposta — DNS errado, sem internet, CORS bloqueado, `signal` abortado. Um `404` ou um `500` chegam como uma resposta HTTP perfeitamente válida, com `ok: false`, e o `await fetch(...)` resolve normalmente. Se eu ignorasse isso e fosse direto para o `resposta.json()`, o app trataria um erro como sucesso e quebraria na hora de ler `dados.types`, com uma mensagem de "cannot read properties of undefined" que não ajuda ninguém. Por isso o `if (!resposta.ok) throw` é a linha mais importante do serviço: ela converte um **status HTTP** em uma **exceção de JavaScript**, e a partir daí tudo o que acontece depois do `await` pode ser tratado no mesmo `catch`.

Com essa conversão, o `try/catch` vira um caminho único de erro na UI. Ele captura o `throw` que eu mesmo disparei (HTTP 500, JSON inválido) e também a rejeição que veio do `fetch` (rede fora), sem precisar de dois blocos separados. O que muda é só a **mensagem**: `TypeError` significa que a requisição não saiu — "verifique sua conexão" —, um `NaoEncontradoError` significa que a API respondeu 404, ou seja, o Pokémon realmente não existe, e um `HTTP 500` significa que o problema é do servidor, não do usuário. Separei o 404 em uma classe própria justamente porque ele não é uma falha: é uma resposta negativa legítima, e a Parte 3 pede uma tela amigável com "Limpar" em vez de um alerta vermelho com "tentar de novo" (tentar de novo com o mesmo nome errado nunca vai funcionar).

A consequência prática é que consigo mapear cada desfecho em um estado explícito, com uma mensagem que faz sentido para quem está usando o app e sem `catch` vazio escondendo problema. O código do serviço fica assim:

```js
export async function fetchPokemon(nomeOuId, { signal } = {}) {
  const termo = String(nomeOuId).trim().toLowerCase()
  if (!termo) throw new Error('Informe um nome ou número de Pokémon.')

  // fetch só rejeita em falha de rede/DNS/CORS (ou aborto). Um 404 ou 500
  // são respostas válidas, com ok === false → precisamos checar na mão.
  const resposta = await fetch(`${BASE_URL}/pokemon/${encodeURIComponent(termo)}`, { signal })

  if (!resposta.ok) {
    if (resposta.status === 404) throw new NaoEncontradoError(`Nenhum Pokémon encontrado para "${termo}".`)
    throw new Error(`Falha na requisição (HTTP ${resposta.status}).`)
  }

  const dados = await resposta.json()
  return { id: dados.id, nome: dados.name, imagem, tipos, altura: dados.height, peso: dados.weight, habilidades, stats }
}
```

No fim, a lição que levo para o projeto final é que estado de UI e estado de requisição são a mesma coisa: se eu sei dizer, em cada instante, se a busca está parada, em andamento, concluída, vazia ou com erro, o componente praticamente se escreve sozinho — e o usuário nunca fica olhando para uma tela em branco sem saber se o app travou.

## Checklist do enunciado

- [x] App React consumindo uma API pública real (PokeAPI v2), sem chave e com CORS.
- [x] Formulário de busca com `useState` (input controlado).
- [x] Busca disparada pelo **submit** do formulário (Enter e botão), não por `useEffect`.
- [x] Chips de sugestão (Pikachu, Charizard, Mewtwo, Bulbasaur, Gengar, Dragonite) que também buscam.
- [x] Estado `loading` com spinner e skeleton (`animate-pulse`).
- [x] Estado `error` com mensagem explicativa e botão **Tentar novamente**.
- [x] Estado `success` com os dados renderizados em componentes estilizados com Tailwind.
- [x] **Parte 3:** estado "vazio/não encontrado" com tela amigável e botão **Limpar**.
- [x] Serviço `fetchPokemon` isolado, com `async/await`, `if (!resposta.ok) throw` e 404 mapeado para `NaoEncontradoError`.
- [x] `AbortSignal` cancelando a requisição anterior e no unmount, com proteção contra resposta atrasada.
- [x] Mapa de cores por tipo com classes literais (sem interpolação dinâmica).
- [x] Layout responsivo mobile-first, com foco visível e transições suaves.
- [x] Textos da interface em português do Brasil.
- [x] `npm install` e `npm run build` executando sem erro.

## Trilha de entregáveis

| Entregável | Repositório |
| --- | --- |
| 01 · Fundamentos de React | https://github.com/Luccaszzin/entregavel-01-fundamentos-react |
| 02 · Design System com Tailwind | https://github.com/Luccaszzin/entregavel-02-design-system-tailwind |
| 03 · Interatividade e useState | https://github.com/Luccaszzin/entregavel-03-interatividade-usestate |
| 04 · Lifting State Up e useEffect | https://github.com/Luccaszzin/entregavel-04-lifting-state-useeffect |
| 05 · React Router e SPA | https://github.com/Luccaszzin/entregavel-05-react-router-spa |
| 06 · Consumo de API Pública | https://github.com/Luccaszzin/entregavel-06-consumo-api-publica |
| 07 e 08 · Projeto Final | https://github.com/Luccaszzin/projeto-final-pokedex |

Deploy do projeto final: <https://luccaszzin.github.io/projeto-final-pokedex/>

---

Feito por **Lucas** ([@Luccaszzin](https://github.com/Luccaszzin)) · Dados e sprites por [PokeAPI](https://pokeapi.co/).
