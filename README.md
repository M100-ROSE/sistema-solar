# Sistema Solar & Céu Profundo — M-1000

Um **simulador astronômico** feito com **React + TypeScript + Vite + Canvas 2D**, parte do portfólio de [Kaike Guerlinguer (@M100-ROSE)](https://github.com/M100-ROSE). Depois do Laboratório de Física, o tema astronomia do M-1000 ganhou um simulador próprio — onde dá para pilotar o tempo, clicar nos planetas e viajar para outras galáxias.

## Novidades

- **Cinturão de asteroides com física de Kepler**: 340 asteroides entre Marte e Júpiter (2,1–3,3 UA), gerados de forma determinística (seed fixa) pela função pura `gerarCinturaoAsteroides` em `src/lib/sistema.ts`. Cada asteroide sorteia distância, fase e tamanho; o período vem da Terceira Lei de Kepler simplificada (`T = 365,25 · a^1,5`, a mesma relação dos planetas), então quem está mais longe orbita mais devagar. No canvas, o cinturão é desenhado com um único `fill` em lote — centenas de pontos, sem custo alto por frame.
- **Painel do planeta selecionado**: ao clicar num planeta (anel amarelo + órbita destacada) ou escolhê-lo na lista lateral, a ficha abre já com **diâmetro, distância do Sol, período orbital, duração do dia e curiosidade** (aba *Resumo*), além das abas *Dados* completas. Todos os valores vêm da tabela tipada `PLANETAS` — a mesma fonte usada para desenhar as órbitas.
- **Lista de corpos acessível por teclado**: além de Tab + Enter, a lista aceita **↑/↓** para trocar de corpo e **Home/End** para ir ao primeiro/último.
- **Velocidade do tempo 0–3×**: slider de 0× a 3× (com valor exibido em × e em dias/s) além do botão pausar/reproduzir. Um só relógio (`dias`) move planetas, Lua, cometa e asteroides — a velocidade vale igual para todos.
- **Testes do cinturão e da velocidade** (`src/lib/sistema.test.ts`): determinismo com a mesma seed, distâncias dentro da faixa 2,1–3,3 UA e entre Marte e Júpiter, períodos/velocidades angulares coerentes com Kepler, dados planetários > 0 e o mapeamento 0×/1×/3× da velocidade.

Para validar: `npm test` (Vitest) e `npm run build`. Para ver no navegador: `npm run dev` e abrir o Sistema Solar — clique num planeta, use ↑/↓ na lista de corpos e arraste o slider **Velocidade do tempo**.

## O que dá para fazer

### ☀️ Sistema Solar
- Os **8 planetas** orbitando o Sol (com velocidades proporcionais aos períodos reais), a **Lua** ao redor da Terra, o **cinturão de asteroides** entre Marte e Júpiter e a órbita alongada do **cometa Halley** com cauda.
- **Clique num planeta** (ou use a lista de corpos) para abrir a **aba/ficha** dele, com três abas: *Resumo*, *Dados* (diâmetro, massa, distância, ano, dia, temperatura, luas e gravidade calculada) e *Curiosidade*. A mesma ficha existe para o Sol, a Lua, o cinturão e o cometa.
- Controles: pausar/reproduzir, **velocidade do tempo de 0–3×** (com o valor em dias/s exibido ao lado), reiniciar, mostrar/ocultar órbitas, nomes, trilhas e o cinturão.
- **Zoom + câmera que segue o corpo selecionado**: aproxime até 4× e ligue “Seguir o corpo selecionado” para a câmera acompanhar o planeta (ou a Lua/cometa) pela órbita — o clique continua acertando cada corpo.
- **Relógio da simulação**: a **data simulada** avança a partir de 15 de dezembro de 2026, e a ficha mostra a **idade naquele planeta**, os **aniversários completos**, quanto falta para o próximo, a posição no ano, a velocidade orbital média e a distância já percorrida — tudo ao vivo (Mercúrio faz ~4 aniversários por ano terrestre; Netuno, nenhum).
- **Escala visual × proporcional**: na proporcional, as distâncias são em linha reta e a Terra vira um pontinho colado no Sol — o jeito mais rápido de perceber o tamanho do espaço.

### 🌌 Céu profundo (catálogo já descoberto)
Abas navegáveis com cards ilustrados em canvas e ficha completa (resumo/dados/curiosidade) de cada objeto:
- **Galáxias (9)** — Via Láctea, Andrômeda, Triângulo, Nuvens de Magalhães, Redemoinho, Sombreiro, Roda de Carroça e a GN-z11, com um **mapa de distâncias em escala logarítmica** clicável (de “casa” até 13,4 bilhões de anos-luz).
- **Estrelas (6)** — Sol, Sirius, Proxima Centauri, Betelgeuse, Rigel e TRAPPIST-1.
- **Nebulosas (5)** — Órion, Carina, Pilares da Criação, Olho de Gato e o Caranguejo (resto da supernova de 1054).
- **Exoplanetas (6)** — 51 Pegasi b, Proxima b, TRAPPIST-1e, Kepler-186f, HD 209458 b (“Osíris”) e Kepler-16b (“Tatooine”).

## Tecnologias

- **React + TypeScript** (front-end)
- **Vite** (dev server e build; `base: './'` para funcionar no GitHub Pages e no Render)
- **Canvas 2D** (órbitas, cinturão, cometa e as ilustrações do catálogo via `requestAnimationFrame`)
- **Vitest** (testes dos dados e da matemática orbital)
- **GitHub Actions** (testes + build + deploy no GitHub Pages a cada push na `main`)

Os dados e as fórmulas orbitais ficam isolados em `src/lib/sistema.ts` (planetas, escalas, posições) e `src/lib/ceu.ts` (catálogo do céu profundo) como funções puras — é o que permite testá-los sem montar a interface.

## Como rodar

```bash
npm install
npm run dev     # desenvolvimento
npm test        # testes (Vitest)
npm run build   # build de produção em dist/
```

## Estrutura

```
src/
  lib/sistema.ts            # dados dos planetas, escalas (visual/proporcional), posições orbitais e cinturão de asteroides (Kepler)
  lib/sistema.test.ts       # testes Vitest
  lib/ceu.ts                # catálogo: galáxias, estrelas, nebulosas e exoplanetas
  componentes/
    SistemaSolar.tsx        # canvas orbital + controles + ficha com abas de cada corpo
    CatalogoCeu.tsx         # grade + mapa de distâncias + ficha dos objetos do céu profundo
  App.tsx                   # casca com as visões (Sistema Solar, Galáxias, Estrelas, Nebulosas, Exoplanetas)
  index.css                 # tema (preto + amarelo, mesmo do portfólio M-1000)
```
