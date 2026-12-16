import { useEffect, useMemo, useRef, useState } from 'react'
import {
  PLANETAS,
  SOL,
  idadeNoPlaneta,
  aniversariosCompletos,
  diasAteProximoAniversario,
  distanciaPercorridaKm,
  formatarDataSimulada,
  progressoDoAno,
  velocidadeOrbitalMediaKmh,
  anguloLua,
  formatar,
  formatarCurto,
  formatarMassa,
  formatarPeriodo,
  formatarRotacao,
  formatarTempoDecorrido,
  posicaoAsteroide,
  posicaoOrbital,
  raioOrbitalPx,
  raioPorDistanciaPx,
  raioVisualPx,
  gerarCinturaoAsteroides,
  velocidadeEfetivaDiasPorSegundo,
  CINTURAO_MAX_UA,
  CINTURAO_MIN_UA,
  KM_POR_UA,
  MULTIPLICADOR_TEMPO_MAX,
  MULTIPLICADOR_TEMPO_MIN,
  type EscalaOrbital,
  type Planeta,
} from '../lib/sistema'

const LARGURA = 1100
const ALTURA = 640
const CENTRO = { x: LARGURA / 2, y: ALTURA / 2 }
const RAIO_MAX = 295
const RAIO_SOL_VISUAL = 27
const RAIO_SOL_PROP = 34

type AbaDetalhe = 'resumo' | 'dados' | 'curiosidade'

interface CorpoInfo {
  id: string
  nome: string
  subtitulo: string
  cor: string
  resumo: string
  curiosidade: string
  dados: { rotulo: string; valor: string }[]
}

const CORPOS_EXTRAS: Record<string, CorpoInfo> = {
  sol: {
    id: 'sol', nome: 'Sol', subtitulo: 'Estrela anã amarela (G2V)', cor: '#ffc61a',
    resumo: SOL.descricao, curiosidade: SOL.curiosidade,
    dados: [
      { rotulo: 'Diâmetro', valor: '1,39 milhão de km (109× a Terra)' },
      { rotulo: 'Massa', valor: formatarMassa(SOL.massaKg) },
      { rotulo: 'Temperatura da superfície', valor: '5.505 °C' },
      { rotulo: 'Temperatura do núcleo', valor: '≈ 15 milhões °C' },
      { rotulo: 'Idade', valor: '≈ 4,6 bilhões de anos' },
      { rotulo: 'Rotação', valor: '≈ 27 dias (no equador)' },
      { rotulo: 'Tipo', valor: 'Anã amarela — fusão de hidrogênio em hélio' },
    ],
  },
  lua: {
    id: 'lua', nome: 'Lua', subtitulo: 'Satélite natural da Terra', cor: '#cfd4da',
    resumo: 'O único satélite natural da Terra, formado provavelmente de destroços de uma colisão gigante há ~4,5 bilhões de anos. Ela estabiliza o eixo da Terra e produz as marés.',
    curiosidade: 'A Lua se afasta da Terra ~3,8 cm por ano — daqui a centenas de milhões de anos, os eclipses solares totais vão deixar de acontecer.',
    dados: [
      { rotulo: 'Diâmetro', valor: '3.474 km (≈ 1/4 da Terra)' },
      { rotulo: 'Distância da Terra', valor: '384.400 km em média' },
      { rotulo: 'Período orbital', valor: '27,3 dias' },
      { rotulo: 'Rotação', valor: '27,3 dias (mesmo período — sempre vemos o mesmo lado)' },
      { rotulo: 'Gravidade', valor: '1,62 m/s² (0,17× a da Terra)' },
      { rotulo: 'Temperatura', valor: '−173 °C à noite até 127 °C de dia' },
      { rotulo: 'Massa', valor: formatarMassa(7.35e22) },
    ],
  },
  cinturao: {
    id: 'cinturao', nome: 'Cinturão de Asteroides', subtitulo: 'Entre Marte e Júpiter', cor: '#b8a89a',
    resumo: 'Milhões de rochas orbitando entre Marte e Júpiter — os restos de um planeta que nunca se formou, porque a gravidade de Júpiter espalhou o material. O maior objeto é Ceres, um planeta anão.',
    curiosidade: 'Apesar das fotos de filmes, a maior parte do cinturão é espaço vazio: a distância média entre asteroides é de milhões de quilômetros — uma sonda atravessa sem perigo.',
    dados: [
      { rotulo: 'Distância do Sol', valor: '2,1 a 3,3 UA' },
      { rotulo: 'Objetos com mais de 1 km', valor: '≈ 1,4 milhão (estimado)' },
      { rotulo: 'Massa total', valor: '≈ 3×10²¹ kg — menos de 4% da massa da Lua' },
      { rotulo: 'Maior objeto', valor: 'Ceres (Ø 940 km, planeta anão)' },
      { rotulo: 'Outros famosos', valor: 'Vesta, Palas, Higieia' },
    ],
  },
  'cometa-halley': {
    id: 'cometa-halley', nome: 'Cometa Halley', subtitulo: 'Periódico — volta a cada ~76 anos', cor: '#8af0ff',
    resumo: 'O cometa periódico mais famoso: Edmond Halley calculou em 1705 que os registros de 1456, 1531 e 1607 eram o mesmo objeto voltando. Ele aparece no céu a olho nu a cada ~76 anos.',
    curiosidade: 'A última passagem foi em 1986 e a próxima é em 2061. A nave Giotto fotografou o núcleo de perto em 1986 — um iceberg sujo de 15×8 km jorrando jatos de poeira.',
    dados: [
      { rotulo: 'Período orbital', valor: '75–76 anos' },
      { rotulo: 'Ponto mais perto do Sol', valor: '0,586 UA (dentro da órbita de Vênus)' },
      { rotulo: 'Ponto mais longe', valor: '≈ 35 UA (além de Netuno)' },
      { rotulo: 'Núcleo', valor: '≈ 15 × 8 km de gelo, poeira e rocha' },
      { rotulo: 'Última passagem', valor: '1986 — próxima em 2061' },
      { rotulo: 'Cauda', valor: 'Pode passar de 100 milhões de km (gás + poeira)' },
    ],
  },
}

function distanciaTexto(planeta: Planeta, dias: number): string {
  const km = distanciaPercorridaKm(planeta, dias)
  if (km < 1e9) return `${formatar(km / 1e6, 1)} milhões de km`
  return `${formatar(km / 1e9, 2)} bilhões de km`
}

function infoPlaneta(p: Planeta, dias = 0): CorpoInfo {
  const gravidade = (6.674e-11 * p.massaKg) / (p.raioKm * 1000) ** 2
  return {
    id: p.id,
    nome: p.nome,
    subtitulo: p.id === 'terra' ? 'Planeta rochoso (nosso lar)' : p.distanciaUA < 2 ? 'Planeta rochoso' : 'Gigante (gasoso/gelado)',
    cor: p.cor,
    resumo: p.descricao,
    curiosidade: p.curiosidade,
    dados: [
      { rotulo: 'Diâmetro', valor: `${formatar(p.raioKm * 2, 0)} km` },
      { rotulo: 'Massa', valor: formatarMassa(p.massaKg) },
      { rotulo: 'Distância do Sol', valor: `${formatarCurto(p.distanciaUA)} UA · ${formatar(p.distanciaKm / 1e6, 1)} milhões de km` },
      { rotulo: 'Ano (translação)', valor: formatarPeriodo(p.periodoDias) },
      { rotulo: 'Dia (rotação)', valor: formatarRotacao(p.rotacaoHoras) },
      { rotulo: 'Temperatura média', valor: `${formatar(p.temperaturaC, 0)} °C` },
      { rotulo: 'Luas conhecidas', valor: `${p.luas}` },
      { rotulo: 'Gravidade na superfície', valor: `${formatar(gravidade)} m/s²` },
      { rotulo: 'Velocidade orbital média', valor: `${formatar(velocidadeOrbitalMediaKmh(p), 0)} km/h` },
      { rotulo: 'Idade neste planeta', valor: `${formatarCurto(idadeNoPlaneta(p, dias))} anos (${formatar(dias, 0)} dias terrestres)` },
      { rotulo: 'Aniversários completos', valor: `${aniversariosCompletos(p, dias)} volta(s) ao Sol` },
      { rotulo: 'Posição no ano atual', valor: `${formatar(progressoDoAno(p, dias) * 100, 0)}% · próximo aniversário em ${formatarCurto(diasAteProximoAniversario(p, dias))} dias terrestres` },
      { rotulo: 'Distância já percorrida', valor: distanciaTexto(p, dias) },
    ],
  }
}

function infoCorpo(id: string, dias = 0): CorpoInfo {
  const planeta = PLANETAS.find((p) => p.id === id)
  if (planeta) return infoPlaneta(planeta, dias)
  return CORPOS_EXTRAS[id] ?? CORPOS_EXTRAS.sol
}

const ORDEM_CORPOS = ['sol', ...PLANETAS.map((p) => p.id), 'lua', 'cinturao', 'cometa-halley']

/** Pseudoaleatório determinístico (as estrelas/asteroides não mudam a cada frame). */
function aleatorio(semente: number): number {
  const x = Math.sin(semente * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

/** Cinturão gerado uma única vez, na lib (seed fixa + Kepler) — desenho só lê as posições. */
const ASTEROIDES = gerarCinturaoAsteroides()

const ESTRELAS_FUNDO = Array.from({ length: 260 }, (_, i) => ({
  x: aleatorio(i + 500) * LARGURA,
  y: aleatorio(i + 800) * ALTURA,
  raio: 0.5 + aleatorio(i + 1100) * 1.5,
  fase: aleatorio(i + 1400) * Math.PI * 2,
}))

/** Posição do cometa Halley numa elipse alongada (1,67? não: aproximação do periélio). */
function posicaoCometa(dias: number): { x: number; y: number } {
  const a = 150 // semieixo maior visual, em px
  const e = 0.967
  const b = a * Math.sqrt(1 - e * e)
  const periodo = 76 * 365.25
  const M = (2 * Math.PI * (dias % periodo)) / periodo + 2.2
  let E = M
  for (let i = 0; i < 4; i++) E = M + e * Math.sin(E)
  const xLocal = a * (Math.cos(E) - e)
  const yLocal = b * Math.sin(E)
  const rot = -0.5
  return {
    x: xLocal * Math.cos(rot) - yLocal * Math.sin(rot),
    y: xLocal * Math.sin(rot) + yLocal * Math.cos(rot),
  }
}

interface OpcoesDesenho {
  escala: EscalaOrbital
  mostrarOrbitas: boolean
  mostrarRotulos: boolean
  mostrarTrilhas: boolean
  mostrarCinturao: boolean
  selecionadoId: string
  dias: number
  zoom: number
  seguirFoco: boolean
}

/** Ponto do mundo (coordenadas sem zoom) que deve ficar no centro da tela. */
function pontoFoco(op: OpcoesDesenho): { x: number; y: number } {
  if (!op.seguirFoco || op.selecionadoId === 'sol' || op.selecionadoId === 'cinturao') {
    return { ...CENTRO }
  }
  if (op.selecionadoId === 'cometa-halley') {
    const pos = posicaoCometa(op.dias)
    return { x: CENTRO.x + pos.x, y: CENTRO.y + pos.y }
  }
  const planeta =
    op.selecionadoId === 'lua'
      ? PLANETAS.find((p) => p.id === 'terra')!
      : PLANETAS.find((p) => p.id === op.selecionadoId)
  if (!planeta) return { ...CENTRO }
  const pos = posicaoOrbital(planeta, op.dias, op.escala, RAIO_MAX)
  let wx = CENTRO.x + pos.x
  let wy = CENTRO.y + pos.y
  if (op.selecionadoId === 'lua') {
    const raio = raioVisualPx(planeta, op.escala)
    const angLua = anguloLua(op.dias)
    wx += Math.cos(angLua) * (raio + 9)
    wy += Math.sin(angLua) * (raio + 9)
  }
  return { x: wx, y: wy }
}

function desenharSistema(
  ctx: CanvasRenderingContext2D,
  op: OpcoesDesenho,
  posicoes: Map<string, { px: number; py: number; raio: number }>,
) {
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, LARGURA, ALTURA)
  posicoes.clear()
  const { dias, escala } = op
  const raioSol = escala === 'visual' ? RAIO_SOL_VISUAL : RAIO_SOL_PROP
  const zoom = Math.max(1, op.zoom)
  const foco = pontoFoco(op)
  // mundo -> tela (para o clique acertar o corpo mesmo com zoom/foco)
  const paraTela = (wx: number, wy: number, raioMundo = 0) => ({
    px: (wx - foco.x) * zoom + CENTRO.x,
    py: (wy - foco.y) * zoom + CENTRO.y,
    raio: raioMundo * zoom,
  })

  // estrelas de fundo com cintilação suave (espaço de tela: fundo fixo)
  for (const estrela of ESTRELAS_FUNDO) {
    const brilho = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(dias * 0.7 + estrela.fase))
    ctx.fillStyle = `rgba(244,242,236,${brilho})`
    ctx.beginPath(); ctx.arc(estrela.x, estrela.y, estrela.raio, 0, 6.29); ctx.fill()
  }

  // câmera: zoom centrado no foco (corpo selecionado, se seguir ligado)
  ctx.setTransform(zoom, 0, 0, zoom, CENTRO.x - foco.x * zoom, CENTRO.y - foco.y * zoom)

  // cinturão de asteroides: um único fill em lote (centenas de pontos, um só estado)
  if (op.mostrarCinturao) {
    ctx.save()
    ctx.fillStyle = '#9d8f7d'
    ctx.globalAlpha = 0.75
    ctx.beginPath()
    for (const ast of ASTEROIDES) {
      const pos = posicaoAsteroide(ast, dias, escala, RAIO_MAX)
      const px = CENTRO.x + pos.x
      const py = CENTRO.y + pos.y
      ctx.moveTo(px + ast.tamanho, py)
      ctx.arc(px, py, ast.tamanho, 0, 6.29)
    }
    ctx.fill()
    ctx.restore()
    if (op.selecionadoId === 'cinturao') {
      ctx.strokeStyle = 'rgba(255,198,26,.55)'
      ctx.lineWidth = 1.5
      for (const ua of [CINTURAO_MIN_UA, CINTURAO_MAX_UA]) {
        const raioLimite = raioPorDistanciaPx(ua * KM_POR_UA, ua, escala, RAIO_MAX)
        ctx.beginPath(); ctx.arc(CENTRO.x, CENTRO.y, raioLimite, 0, 6.29); ctx.stroke()
      }
      ctx.lineWidth = 1
    }
  }

  // órbita do cometa (tracejada)
  {
    const a = 150; const e = 0.967; const b = a * Math.sqrt(1 - e * e); const rot = -0.5
    ctx.strokeStyle = op.selecionadoId === 'cometa-halley' ? 'rgba(138,240,255,.85)' : 'rgba(138,240,255,.28)'
    ctx.setLineDash([5, 6]); ctx.beginPath()
    for (let i = 0; i <= 90; i++) {
      const E = (i / 90) * Math.PI * 2
      const xl = a * (Math.cos(E) - e); const yl = b * Math.sin(E)
      const px = CENTRO.x + xl * Math.cos(rot) - yl * Math.sin(rot)
      const py = CENTRO.y + xl * Math.sin(rot) + yl * Math.cos(rot)
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py)
    }
    ctx.stroke(); ctx.setLineDash([])
  }

  // órbitas
  if (op.mostrarOrbitas) {
    for (const planeta of PLANETAS) {
      const raio = raioOrbitalPx(planeta, escala, RAIO_MAX)
      const selecionado = op.selecionadoId === planeta.id
      ctx.strokeStyle = selecionado ? 'rgba(255,198,26,.9)' : 'rgba(244,242,236,.18)'
      ctx.lineWidth = selecionado ? 2 : 1
      ctx.beginPath(); ctx.arc(CENTRO.x, CENTRO.y, raio, 0, 6.29); ctx.stroke()
    }
    ctx.lineWidth = 1
  }

  // Sol (brilho + corpo)
  {
    const pulso = raioSol + Math.sin(dias * 0.4) * 0.8
    const brilho = ctx.createRadialGradient(CENTRO.x, CENTRO.y, pulso * 0.5, CENTRO.x, CENTRO.y, pulso * 3.4)
    brilho.addColorStop(0, 'rgba(255,190,60,.5)'); brilho.addColorStop(1, 'rgba(255,160,40,0)')
    ctx.fillStyle = brilho; ctx.beginPath(); ctx.arc(CENTRO.x, CENTRO.y, pulso * 3.4, 0, 6.29); ctx.fill()
    const corpo = ctx.createRadialGradient(CENTRO.x - 8, CENTRO.y - 8, 4, CENTRO.x, CENTRO.y, pulso)
    corpo.addColorStop(0, '#fff3c4'); corpo.addColorStop(0.55, '#ffc61a'); corpo.addColorStop(1, '#e07f1f')
    ctx.fillStyle = corpo; ctx.beginPath(); ctx.arc(CENTRO.x, CENTRO.y, pulso, 0, 6.29); ctx.fill()
    posicoes.set('sol', paraTela(CENTRO.x, CENTRO.y, pulso))
    if (op.mostrarRotulos) {
      ctx.font = op.selecionadoId === 'sol' ? 'bold 13px "Space Grotesk", sans-serif' : '12px "Space Grotesk", sans-serif'
      ctx.fillStyle = op.selecionadoId === 'sol' ? '#ffc61a' : '#f4f2ec'
      ctx.textAlign = 'center'; ctx.fillText('Sol', CENTRO.x, CENTRO.y - pulso - 10); ctx.textAlign = 'left'
    }
  }

  // planetas (trilha, corpo, anel, lua, rótulo)
  for (const planeta of PLANETAS) {
    const pos = posicaoOrbital(planeta, dias, escala, RAIO_MAX)
    const px = CENTRO.x + pos.x; const py = CENTRO.y + pos.y
    const raio = raioVisualPx(planeta, escala)
    const selecionado = op.selecionadoId === planeta.id
    posicoes.set(planeta.id, paraTela(px, py, Math.max(raio, 4)))

    if (op.mostrarTrilhas) {
      const total = 16
      for (let i = 1; i <= total; i++) {
        const diasAntes = dias - (planeta.periodoDias / 40) * i * 0.35
        const antes = posicaoOrbital(planeta, diasAntes, escala, RAIO_MAX)
        ctx.fillStyle = planeta.cor + Math.round((1 - i / total) * 110).toString(16).padStart(2, '0')
        ctx.beginPath(); ctx.arc(CENTRO.x + antes.x, CENTRO.y + antes.y, Math.max(0.8, raio * (1 - i / total) * 0.8), 0, 6.29); ctx.fill()
      }
    }

    const desenharCorpo = () => {
      const vetorSolX = CENTRO.x - px; const vetorSolY = CENTRO.y - py
      const norma = Math.hypot(vetorSolX, vetorSolY) || 1
      const gx = px + (vetorSolX / norma) * raio * 0.45
      const gy = py + (vetorSolY / norma) * raio * 0.45
      const gradiente = ctx.createRadialGradient(gx, gy, raio * 0.15, px, py, raio * 1.55)
      gradiente.addColorStop(0, planeta.cor); gradiente.addColorStop(0.55, planeta.cor); gradiente.addColorStop(1, planeta.cor2)
      ctx.fillStyle = gradiente; ctx.beginPath(); ctx.arc(px, py, raio, 0, 6.29); ctx.fill()
      if (planeta.id === 'jupiter') {
        ctx.save(); ctx.beginPath(); ctx.arc(px, py, raio, 0, 6.29); ctx.clip()
        ctx.fillStyle = 'rgba(255,255,255,.16)'
        ctx.fillRect(px - raio, py - raio * 0.45, raio * 2, raio * 0.28)
        ctx.fillRect(px - raio, py + raio * 0.18, raio * 2, raio * 0.22)
        ctx.fillStyle = 'rgba(200,80,50,.45)'
        ctx.beginPath(); ctx.ellipse(px + raio * 0.25, py + raio * 0.3, raio * 0.28, raio * 0.16, 0, 0, 6.29); ctx.fill()
        ctx.restore()
      }
      if (planeta.id === 'terra' && raio > 3.5) {
        ctx.fillStyle = 'rgba(120,220,150,.5)'
        ctx.beginPath(); ctx.arc(px - raio * 0.3, py - raio * 0.25, raio * 0.34, 0, 6.29); ctx.fill()
        ctx.beginPath(); ctx.arc(px + raio * 0.35, py + raio * 0.35, raio * 0.26, 0, 6.29); ctx.fill()
      }
    }

    if (planeta.anel) {
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.32)
      ctx.strokeStyle = 'rgba(227,211,163,.65)'; ctx.lineWidth = Math.max(1.5, raio * 0.32)
      ctx.beginPath(); ctx.ellipse(0, 0, raio * 2.15, raio * 0.55, 0, Math.PI, Math.PI * 2); ctx.stroke()
      ctx.restore()
      desenharCorpo()
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.32)
      ctx.strokeStyle = 'rgba(227,211,163,.9)'
      ctx.beginPath(); ctx.ellipse(0, 0, raio * 2.15, raio * 0.55, 0, 0, Math.PI); ctx.stroke()
      ctx.restore()
    } else {
      desenharCorpo()
    }

    if (selecionado) {
      ctx.strokeStyle = '#ffc61a'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.arc(px, py, raio + 7, 0, 6.29); ctx.stroke(); ctx.lineWidth = 1
    }

    // Lua orbitando a Terra
    if (planeta.id === 'terra' && escala === 'visual') {
      const angLua = anguloLua(dias)
      const raioLua = raio + 9
      const mx = px + Math.cos(angLua) * raioLua; const my = py + Math.sin(angLua) * raioLua
      ctx.strokeStyle = 'rgba(207,212,218,.35)'
      ctx.beginPath(); ctx.arc(px, py, raioLua, 0, 6.29); ctx.stroke()
      ctx.fillStyle = '#cfd4da'; ctx.beginPath(); ctx.arc(mx, my, 2.2, 0, 6.29); ctx.fill()
      posicoes.set('lua', paraTela(mx, my, 5))
    }

    if (op.mostrarRotulos) {
      ctx.font = selecionado ? 'bold 13px "Space Grotesk", sans-serif' : '12px "Space Grotesk", sans-serif'
      ctx.fillStyle = selecionado ? '#ffc61a' : '#d9d6ce'
      ctx.textAlign = 'center'
      ctx.fillText(planeta.nome, px, py - raio - (planeta.anel ? raio * 0.6 : 9))
      ctx.textAlign = 'left'
    }
  }

  // cometa Halley (núcleo + cauda longe do Sol)
  {
    const pos = posicaoCometa(dias)
    const px = CENTRO.x + pos.x; const py = CENTRO.y + pos.y
    const vetorX = px - CENTRO.x; const vetorY = py - CENTRO.y
    const norma = Math.hypot(vetorX, vetorY) || 1
    const ux = vetorX / norma; const uy = vetorY / norma
    const dist = Math.hypot(pos.x, pos.y)
    const comprimentoCauda = Math.max(10, comprimentoCaudaCometa(dist))
    const cauda = ctx.createLinearGradient(px, py, px + ux * comprimentoCauda, py + uy * comprimentoCauda)
    cauda.addColorStop(0, 'rgba(180,240,255,.85)'); cauda.addColorStop(1, 'rgba(120,200,255,0)')
    ctx.strokeStyle = cauda; ctx.lineWidth = 5; ctx.lineCap = 'round'
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + ux * comprimentoCauda, py + uy * comprimentoCauda); ctx.stroke()
    ctx.lineWidth = 1
    ctx.fillStyle = '#eafcff'; ctx.beginPath(); ctx.arc(px, py, 3.4, 0, 6.29); ctx.fill()
    posicoes.set('cometa-halley', paraTela(px, py, 9))
    if (op.mostrarRotulos) {
      ctx.font = op.selecionadoId === 'cometa-halley' ? 'bold 12px "Space Grotesk", sans-serif' : '11px "Space Grotesk", sans-serif'
      ctx.fillStyle = op.selecionadoId === 'cometa-halley' ? '#8af0ff' : '#bfe9ff'
      ctx.textAlign = 'center'; ctx.fillText('Cometa Halley', px, py - 12); ctx.textAlign = 'left'
    }
  }
}

function comprimentoCaudaCometa(dist: number): number {
  // cauda maior perto do Sol (a 10 px do centro, cauda cheia; longe, cauda curta)
  return Math.max(12, 52 - dist * 0.14)
}

export function SistemaSolar() {
  const [dias, setDias] = useState(0)
  const [tocando, setTocando] = useState(true)
  // Multiplicador do tempo (0–3×); 1× = VELOCIDADE_BASE_DIAS_POR_SEGUNDO na lib.
  const [multiplicadorTempo, setMultiplicadorTempo] = useState(1)
  const [escala, setEscala] = useState<EscalaOrbital>('visual')
  const [mostrarOrbitas, setMostrarOrbitas] = useState(true)
  const [mostrarRotulos, setMostrarRotulos] = useState(true)
  const [mostrarTrilhas, setMostrarTrilhas] = useState(true)
  const [mostrarCinturao, setMostrarCinturao] = useState(true)
  const [selecionadoId, setSelecionadoId] = useState('terra')
  const [aba, setAba] = useState<AbaDetalhe>('resumo')
  const [zoom, setZoom] = useState(1)
  const [seguirFoco, setSeguirFoco] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const posicoesRef = useRef(new Map<string, { px: number; py: number; raio: number }>())
  const estadoRef = useRef({ tocando, multiplicadorTempo })
  useEffect(() => {
    estadoRef.current = { tocando, multiplicadorTempo }
  }, [tocando, multiplicadorTempo])

  const info = useMemo(() => infoCorpo(selecionadoId, Math.floor(dias)), [selecionadoId, dias])
  const planetaSelecionado = PLANETAS.find((p) => p.id === selecionadoId)
  const textoAoVivo = planetaSelecionado
    ? `Em ${info.nome}: ${formatarCurto(idadeNoPlaneta(planetaSelecionado, dias))} anos · ${aniversariosCompletos(planetaSelecionado, dias)} aniversário(s) · próximo em ${formatarCurto(diasAteProximoAniversario(planetaSelecionado, dias))} dias terrestres · já percorreu ${distanciaTexto(planetaSelecionado, dias)}`
    : selecionadoId === 'lua'
      ? `A Lua já deu ${formatarCurto(dias / 27.3)} voltas ao redor da Terra.`
      : selecionadoId === 'cometa-halley'
        ? `O Halley já percorreu ${formatarCurto(dias / (76 * 365.25))} da sua volta de ~76 anos — a cauda cresce perto do Sol.`
        : null

  const selecionar = (id: string) => {
    setSelecionadoId(id)
    setAba('resumo')
  }

  // Lista de corpos por teclado: ↑/↓ trocam de corpo, Home/End vão ao primeiro/último.
  // (Tab + Enter também funciona: cada corpo é um botão nativo.)
  const aoNavegarCorpos = (evento: React.KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(evento.key)) return
    const botoes = Array.from(
      evento.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]'),
    )
    if (botoes.length === 0) return
    evento.preventDefault()
    const indiceAtual = ORDEM_CORPOS.indexOf(selecionadoId)
    let proximoIndice = indiceAtual
    if (evento.key === 'ArrowDown') proximoIndice = Math.min(botoes.length - 1, indiceAtual + 1)
    if (evento.key === 'ArrowUp') proximoIndice = Math.max(0, indiceAtual - 1)
    if (evento.key === 'Home') proximoIndice = 0
    if (evento.key === 'End') proximoIndice = botoes.length - 1
    selecionar(ORDEM_CORPOS[proximoIndice])
    botoes[proximoIndice]?.focus()
  }

  useEffect(() => {
    let raf = 0
    let ultimo = performance.now()
    const passo = (agora: number) => {
      const dt = (agora - ultimo) / 1000
      ultimo = agora
      if (estadoRef.current.tocando) {
        // Um só relógio (`dias`): o multiplicador vale igual para planetas e asteroides.
        const velocidade = velocidadeEfetivaDiasPorSegundo(estadoRef.current.multiplicadorTempo)
        setDias((anterior) => anterior + dt * velocidade)
      }
      raf = requestAnimationFrame(passo)
    }
    raf = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    desenharSistema(
      ctx,
      { escala, mostrarOrbitas, mostrarRotulos, mostrarTrilhas, mostrarCinturao, selecionadoId, dias, zoom, seguirFoco },
      posicoesRef.current,
    )
  }, [dias, escala, mostrarOrbitas, mostrarRotulos, mostrarTrilhas, mostrarCinturao, selecionadoId, zoom, seguirFoco])

  const corpoNoClique = (evento: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const caixa = canvas.getBoundingClientRect()
    const x = ((evento.clientX - caixa.left) / caixa.width) * LARGURA
    const y = ((evento.clientY - caixa.top) / caixa.height) * ALTURA
    let melhor: string | null = null
    let melhorDistancia = Infinity
    for (const [id, pos] of posicoesRef.current) {
      const distancia = Math.hypot(x - pos.px, y - pos.py)
      if (distancia <= Math.max(pos.raio + 6, 16) && distancia < melhorDistancia) {
        melhor = id; melhorDistancia = distancia
      }
    }
    return melhor
  }

  const aoClicar = (evento: React.MouseEvent<HTMLCanvasElement>) => {
    const id = corpoNoClique(evento)
    if (id) selecionar(id)
  }

  const aoMover = (evento: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (canvas) canvas.style.cursor = corpoNoClique(evento) ? 'pointer' : 'default'
  }

  const opcoesEscala: { id: EscalaOrbital; rotulo: string; ajuda: string }[] = [
    { id: 'visual', rotulo: 'Visual compacto', ajuda: 'órbitas comprimidas — dá pra ver todos' },
    { id: 'proporcional', rotulo: 'Proporcional real', ajuda: 'distâncias em linha reta — a Terra colada no Sol' },
  ]

  return (
    <section className="simulador" aria-labelledby="titulo-sistema">
      <h2 id="titulo-sistema">Sistema Solar</h2>
      <p className="simulador-desc">
        Os 8 planetas orbitando o Sol em tempo real simulado — clique num planeta (ou escolha um corpo da
        lista, com Tab e ↑/↓) para abrir o painel dele. <strong>Velocidade do tempo:</strong> slider de 0–3×
        (e pausa) — vale igual para planetas e asteroides. Na Lua, Mercúrio voa; em Netuno, mal se move.
        Trocar para <strong>escala proporcional</strong> mostra como o espaço é imenso de verdade: a Terra
        vira um pontinho colado no Sol.
      </p>

      <div className="layout-simulador">
        <div className="painel">
          <p className="painel-titulo">Corpos do sistema</p>
          <p className="painel-ajuda">Clique — ou Tab até a lista e ↑/↓ para trocar de corpo.</p>
          <div className="corpos-lista" role="listbox" aria-label="Corpos do Sistema Solar" onKeyDown={aoNavegarCorpos}>
            {ORDEM_CORPOS.map((id) => {
              const corpo = infoCorpo(id)
              return (
                <button key={id} type="button" role="option" aria-selected={id === selecionadoId}
                  className={`formula-item${id === selecionadoId ? ' formula-item--ativo' : ''}`}
                  onClick={() => selecionar(id)}>
                  <span className="formula-item__nome">
                    <span className="corpo-bolinha" style={{ background: corpo.cor }} aria-hidden="true" /> {corpo.nome}
                  </span>
                  <span className="formula-item__meta">{corpo.subtitulo}</span>
                </button>
              )
            })}
          </div>

          <div className="botoes">
            <button type="button" className="botao botao--principal" onClick={() => setTocando((t) => !t)}>
              {tocando ? 'Pausar' : 'Reproduzir'}
            </button>
            <button type="button" className="botao" onClick={() => setDias(0)}>Reiniciar</button>
          </div>

          <div className="controle" style={{ marginTop: '1.2rem' }}>
            <label htmlFor="velocidade-orbita">
              Velocidade do tempo
              <span className="controle-valor">
                {formatar(multiplicadorTempo, 1)}× · {formatarCurto(velocidadeEfetivaDiasPorSegundo(multiplicadorTempo))} dias/s
                {!tocando ? ' · pausado' : ''}
              </span>
            </label>
            <input id="velocidade-orbita" type="range" min={MULTIPLICADOR_TEMPO_MIN} max={MULTIPLICADOR_TEMPO_MAX} step={0.1}
              value={multiplicadorTempo} aria-describedby="velocidade-ajuda"
              onChange={(e) => setMultiplicadorTempo(Number(e.target.value))} />
            <p id="velocidade-ajuda" className="controle-ajuda">
              0× para o tempo; 1× = ritmo padrão; até 3×. Vale para planetas, Lua, cometa e asteroides.
            </p>
          </div>

          <div className="controle" style={{ marginTop: '1rem' }}>
            <label htmlFor="zoom-orbita">
              Zoom da câmera
              <span className="controle-valor">{formatarCurto(zoom)}×</span>
            </label>
            <input id="zoom-orbita" type="range" min={1} max={4} step={0.25} value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))} />
          </div>

          <div className="alternancias" style={{ marginTop: '.6rem' }}>
            <label className="alternancia">
              <input type="checkbox" checked={seguirFoco} onChange={(e) => setSeguirFoco(e.target.checked)} />
              Seguir o corpo selecionado 🎥 (com zoom, a câmera acompanha o planeta)
            </label>
          </div>

          <fieldset className="escala-grupo">
            <legend>Escala das órbitas</legend>
            {opcoesEscala.map((opcao) => (
              <label key={opcao.id} className="escala-opcao">
                <input type="radio" name="escala" checked={escala === opcao.id}
                  onChange={() => setEscala(opcao.id)} />
                <span><strong>{opcao.rotulo}</strong><br /><small>{opcao.ajuda}</small></span>
              </label>
            ))}
          </fieldset>

          <div className="alternancias">
            {[
              { rotulo: 'Mostrar órbitas', valor: mostrarOrbitas, mudar: setMostrarOrbitas },
              { rotulo: 'Mostrar nomes', valor: mostrarRotulos, mudar: setMostrarRotulos },
              { rotulo: 'Mostrar trilhas', valor: mostrarTrilhas, mudar: setMostrarTrilhas },
              { rotulo: 'Cinturão de asteroides', valor: mostrarCinturao, mudar: setMostrarCinturao },
            ].map((item) => (
              <label key={item.rotulo} className="alternancia">
                <input type="checkbox" checked={item.valor} onChange={(e) => item.mudar(e.target.checked)} />
                {item.rotulo}
              </label>
            ))}
          </div>

          <p className="formula">
            v = 2π·r / T
            <br />ω = 2π / T · F = G·M·m / r²
            <br />T = 365,25 · a^1,5 (Kepler — planetas e cinturão)
          </p>
          <p className="substituicao">
            📅 Data simulada: <strong>{formatarDataSimulada(dias)}</strong>
            <br />
            {formatarTempoDecorrido(dias)} · a idade em cada planeta aparece na ficha (aba Dados)
          </p>
          {textoAoVivo && <p className="substituicao ficha-vivo">🎂 {textoAoVivo}</p>}
        </div>

        <div>
          <canvas ref={canvasRef} className="simulacao" width={LARGURA} height={ALTURA} role="img"
            onClick={aoClicar} onMouseMove={aoMover}
            aria-label="Animação do Sistema Solar com os planetas orbitando o Sol. Clique num planeta para abrir o painel dele; pela lista lateral (Tab e setas) dá para selecionar cada corpo pelo teclado." />

          <article className="ficha" aria-labelledby="ficha-nome">
            <header className="ficha-cabecalho">
              <span className="corpo-bolinha corpo-bolinha--grande" style={{ background: info.cor }} aria-hidden="true" />
              <div>
                <h3 id="ficha-nome">{info.nome}</h3>
                <p>{info.subtitulo}</p>
              </div>
            </header>
            {textoAoVivo && <p className="ficha-vivo">🎂 {textoAoVivo} · 📅 {formatarDataSimulada(dias)}</p>}
            <div className="abas abas--ficha" role="tablist" aria-label={`Ficha do corpo ${info.nome}`}>
              {(['resumo', 'dados', 'curiosidade'] as AbaDetalhe[]).map((nomeAba) => (
                <button key={nomeAba} type="button" role="tab" aria-selected={aba === nomeAba}
                  className="aba" onClick={() => setAba(nomeAba)}>
                  {nomeAba === 'resumo' ? 'Resumo' : nomeAba === 'dados' ? 'Dados' : 'Curiosidade'}
                </button>
              ))}
            </div>
            {aba === 'resumo' && (
              <>
                <p className="ficha-texto">{info.resumo}</p>
                {planetaSelecionado && (
                  <>
                    <dl
                      className="ficha-dados ficha-dados--principal"
                      aria-label={`Dados principais de ${planetaSelecionado.nome}`}
                    >
                      <div className="ficha-dado">
                        <dt>Diâmetro</dt>
                        <dd>{formatar(planetaSelecionado.raioKm * 2, 0)} km</dd>
                      </div>
                      <div className="ficha-dado">
                        <dt>Distância do Sol</dt>
                        <dd>
                          {formatarCurto(planetaSelecionado.distanciaUA)} UA ·{' '}
                          {formatar(planetaSelecionado.distanciaKm / 1e6, 1)} milhões de km
                        </dd>
                      </div>
                      <div className="ficha-dado">
                        <dt>Período orbital</dt>
                        <dd>{formatarPeriodo(planetaSelecionado.periodoDias)}</dd>
                      </div>
                      <div className="ficha-dado">
                        <dt>Duração do dia</dt>
                        <dd>{formatarRotacao(planetaSelecionado.rotacaoHoras)}</dd>
                      </div>
                    </dl>
                    <p className="ficha-texto ficha-curiosidade ficha-curiosidade--resumo">
                      <strong>Curiosidade:</strong> {planetaSelecionado.curiosidade}
                    </p>
                  </>
                )}
              </>
            )}
            {aba === 'curiosidade' && <p className="ficha-texto ficha-curiosidade">{info.curiosidade}</p>}
            {aba === 'dados' && (
              <dl className="ficha-dados">
                {info.dados.map((dado) => (
                  <div key={dado.rotulo} className="ficha-dado">
                    <dt>{dado.rotulo}</dt>
                    <dd>{dado.valor}</dd>
                  </div>
                ))}
              </dl>
            )}
          </article>
        </div>
      </div>
    </section>
  )
}
