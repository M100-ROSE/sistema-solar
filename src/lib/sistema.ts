/** Dados dos planetas e matemática orbital — funções puras, testadas em sistema.test.ts. */

export interface Planeta {
  id: string
  nome: string
  cor: string
  cor2: string
  /** Raio equatorial, em km. */
  raioKm: number
  /** Massa, em kg. */
  massaKg: number
  /** Distância média ao Sol, em km. */
  distanciaKm: number
  /** Distância ao Sol em unidades astronômicas (1 UA ≈ 149,6 milhões de km). */
  distanciaUA: number
  /** Período orbital (ano), em dias terrestres. */
  periodoDias: number
  /** Duração do dia (rotação), em horas. Negativo = rotação retrógrada. */
  rotacaoHoras: number
  /** Temperatura média da superfície, em °C. */
  temperaturaC: number
  /** Número de luas conhecidas. */
  luas: number
  /** Ângulo inicial da órbita em t=0, em radianos (posições variadas na largada). */
  faseInicial: number
  anel?: boolean
  descricao: string
  curiosidade: string
}

export const SOL = {
  nome: 'Sol',
  raioKm: 696_000,
  massaKg: 1.989e30,
  temperaturaC: 5505,
  descricao:
    'Estrela anã amarela no centro do Sistema Solar. É 99,86% de toda a massa do sistema — massa, aliás, suficiente para segurar 8 planetas em órbita só com a gravidade.',
  curiosidade: 'A luz do Sol leva cerca de 8 minutos e 20 segundos para chegar à Terra.',
} as const

export const PLANETAS: Planeta[] = [
  {
    id: 'mercurio', nome: 'Mercúrio', cor: '#b8a89a', cor2: '#6e6259',
    raioKm: 2439, massaKg: 3.30e23, distanciaKm: 57.9e6, distanciaUA: 0.387,
    periodoDias: 88, rotacaoHoras: 4222.6, temperaturaC: 167, luas: 0, faseInicial: 0.8,
    descricao: 'O menor planeta e o mais próximo do Sol. Sem atmosfera para guardar calor, sua temperatura vai de −173 °C à noite a 427 °C de dia.',
    curiosidade: 'Um ano em Mercúrio dura 88 dias, mas um único dia (do nascer ao pôr do Sol) dura 176 dias terrestres.',
  },
  {
    id: 'venus', nome: 'Vênus', cor: '#e8c07a', cor2: '#a87848',
    raioKm: 6052, massaKg: 4.87e24, distanciaKm: 108.2e6, distanciaUA: 0.723,
    periodoDias: 224.7, rotacaoHoras: -2802, temperaturaC: 464, luas: 0, faseInicial: 2.9,
    descricao: 'O planeta mais quente do Sistema Solar, envolto num cobertor de CO₂ e nuvens de ácido sulfúrico que dispara o efeito estufa.',
    curiosidade: 'Vênus gira ao contrário (rotação retrógrada): lá, o Sol nasce no oeste — e um dia venusiano dura mais que um ano.',
  },
  {
    id: 'terra', nome: 'Terra', cor: '#4d9de0', cor2: '#1c4e80',
    raioKm: 6371, massaKg: 5.97e24, distanciaKm: 149.6e6, distanciaUA: 1,
    periodoDias: 365.25, rotacaoHoras: 24, temperaturaC: 15, luas: 1, faseInicial: 4.4,
    descricao: 'Nosso lar: o único planeta conhecido com vida, oceanos líquidos estáveis e uma atmosfera com oxigênio respirável.',
    curiosidade: 'A Lua se afasta da Terra cerca de 3,8 cm por ano — daqui a milhões de anos, os eclipses solares totais vão acabar.',
  },
  {
    id: 'marte', nome: 'Marte', cor: '#d97b4f', cor2: '#8a3d1f',
    raioKm: 3389, massaKg: 6.42e23, distanciaKm: 227.9e6, distanciaUA: 1.524,
    periodoDias: 687, rotacaoHoras: 24.6, temperaturaC: -65, luas: 2, faseInicial: 5.6,
    descricao: 'O planeta vermelho, corado pelo óxido de ferro (ferrugem) da superfície. Tem o maior vulcão do Sistema Solar, o Monte Olimpo.',
    curiosidade: 'Robôs exploram Marte desde 1976 — hoje, sondas e rovers da NASA e de outros países trabalham lá em tempo real.',
  },
  {
    id: 'jupiter', nome: 'Júpiter', cor: '#d8b48f', cor2: '#8a6a4a',
    raioKm: 69_911, massaKg: 1.898e27, distanciaKm: 778.5e6, distanciaUA: 5.203,
    periodoDias: 4333, rotacaoHoras: 9.9, temperaturaC: -110, luas: 95, faseInicial: 1.7,
    descricao: 'O gigante gasoso: caberiam mais de 1.300 Terras dentro dele. Sua Grande Mancha Vermelha é uma tempestade maior que a Terra.',
    curiosidade: 'Júpiter age como um escudo gravitacional, desviando cometas e asteroides que poderiam vir em nossa direção.',
  },
  {
    id: 'saturno', nome: 'Saturno', cor: '#e3d3a3', cor2: '#a38a5e',
    raioKm: 58_232, massaKg: 5.68e26, distanciaKm: 1434e6, distanciaUA: 9.537,
    periodoDias: 10_759, rotacaoHoras: 10.7, temperaturaC: -140, luas: 274, faseInicial: 3.8,
    descricao: 'Famoso pelos anéis de gelo e rocha que vão de 7.000 a 136.000 km de largura — e têm só uns 10 metros de espessura!',
    curiosidade: 'Saturno é tão pouco denso que, se existisse uma banheira gigante, ele flutuaria nela.',
  },
  {
    id: 'urano', nome: 'Urano', cor: '#8fd1d4', cor2: '#4a8a90',
    raioKm: 25_362, massaKg: 8.68e25, distanciaKm: 2871e6, distanciaUA: 19.19,
    periodoDias: 30_687, rotacaoHoras: -17.2, temperaturaC: -195, luas: 28, faseInicial: 0.3,
    descricao: 'Um gigante de gelo que gira praticamente deitado: seu eixo é inclinado 98°, então ele “rola” ao redor do Sol.',
    curiosidade: 'Urano tem as estações mais extremas: cada estação dura mais de 20 anos terrestres.',
  },
  {
    id: 'netuno', nome: 'Netuno', cor: '#5a7fe0', cor2: '#2c3f8a',
    raioKm: 24_622, massaKg: 1.02e26, distanciaKm: 4495e6, distanciaUA: 30.07,
    periodoDias: 60_190, rotacaoHoras: 16.1, temperaturaC: -200, luas: 16, faseInicial: 2.2,
    descricao: 'O planeta mais distante do Sol: um gigante de gelo azul profundo com os ventos mais rápidos do Sistema Solar (até 2.100 km/h).',
    curiosidade: 'Netuno foi descoberto “na ponta do lápis” em 1846: astrônomos calcularam sua posição estudando as perturbações da órbita de Urano.',
  },
]

/* ---------------- escala e posições ---------------- */

export type EscalaOrbital = 'visual' | 'proporcional'

/**
 * Raio da órbita na tela, em px, cabendo num canvas de raio máximo `maxPx`.
 * - visual: escala logarítmica na distância (dá pra ver todos os planetas);
 * - proporcional: distância real em linha reta (Netuno na borda, Terra colada no Sol).
 */
export function raioOrbitalPx(planeta: Planeta, escala: EscalaOrbital, maxPx: number): number {
  return raioPorDistanciaPx(planeta.distanciaKm, planeta.distanciaUA, escala, maxPx)
}

/** Raio na tela (px) para uma distância qualquer ao Sol — fonte única das órbitas e do cinturão. */
export function raioPorDistanciaPx(
  distanciaKm: number,
  distanciaUA: number,
  escala: EscalaOrbital,
  maxPx: number,
): number {
  if (escala === 'proporcional') {
    const netuno = PLANETAS[PLANETAS.length - 1]
    return (distanciaKm / netuno.distanciaKm) * maxPx
  }
  return maxPx * (0.22 + 0.78 * (Math.log10(1 + distanciaUA) / Math.log10(1 + 30.07)))
}

/** Raio visual do planeta: proporcional à raiz do raio real (Terra = 6 px), com teto. */
export function raioVisualPx(planeta: Planeta, escala: EscalaOrbital): number {
  if (escala === 'proporcional') {
    // Sol com 34 px: a Terra teria 0,3 px — por isso o mínimo de 1,5 px (um pontinho)
    return Math.max(1.5, (planeta.raioKm / SOL.raioKm) * 34)
  }
  return Math.min(18, Math.max(3, 6 * Math.sqrt(planeta.raioKm / 6371)))
}

/** Ângulo orbital após `dias` dias simulados, a partir da fase inicial. */
export function anguloOrbital(planeta: Planeta, dias: number): number {
  return planeta.faseInicial + (2 * Math.PI * dias) / planeta.periodoDias
}

export function posicaoOrbital(
  planeta: Planeta,
  dias: number,
  escala: EscalaOrbital,
  maxPx: number,
): { x: number; y: number; angulo: number; raioPx: number } {
  const raioPx = raioOrbitalPx(planeta, escala, maxPx)
  const angulo = anguloOrbital(planeta, dias)
  return { x: Math.cos(angulo) * raioPx, y: Math.sin(angulo) * raioPx, angulo, raioPx }
}

/** Ângulo da Lua ao redor da Terra (período sideral de 27,3 dias). */
export function anguloLua(dias: number): number {
  return (2 * Math.PI * dias) / 27.3
}

/* ---------------- cinturão de asteroides (determinístico, Lei de Kepler) ---------------- */

/** 1 UA em km — mesma convenção dos dados de PLANETAS (Terra a 149,6 milhões de km). */
export const KM_POR_UA = 149.6e6

/** Faixa do cinturão principal, em UA: entre Marte (1,524 UA) e Júpiter (5,203 UA). */
export const CINTURAO_MIN_UA = 2.1
export const CINTURAO_MAX_UA = 3.3

/** Poucas centenas de pontos: visível no canvas sem custo alto por frame. */
export const QUANTIDADE_ASTEROIDES = 340

/** Seed fixa: o cinturão é o mesmo a cada abertura (e a cada teste). */
export const SEMENTE_CINTURAO = 42

/** Ritmo padrão da simulação, em dias terrestres por segundo real (multiplicador 1×). */
export const VELOCIDADE_BASE_DIAS_POR_SEGUNDO = 8

/** Limites do controle de velocidade do tempo, em multiplicador (0× = parado; 3× = o triplo). */
export const MULTIPLICADOR_TEMPO_MIN = 0
export const MULTIPLICADOR_TEMPO_MAX = 3

/**
 * Dias terrestres por segundo real para um multiplicador do controle (0–3×),
 * limitado à faixa do slider. Vale igual para planetas, Lua, cometa e asteroides,
 * porque todos são derivados do mesmo relógio (`dias`).
 */
export function velocidadeEfetivaDiasPorSegundo(multiplicador: number): number {
  const limitado = Math.min(
    MULTIPLICADOR_TEMPO_MAX,
    Math.max(MULTIPLICADOR_TEMPO_MIN, multiplicador),
  )
  return limitado * VELOCIDADE_BASE_DIAS_POR_SEGUNDO
}

export interface Asteroide {
  /** Distância média ao Sol, em UA (2,1–3,3). */
  distanciaUA: number
  /** Distância média ao Sol, em km. */
  distanciaKm: number
  /** Ângulo inicial em t=0, em radianos. */
  anguloInicial: number
  /** Período orbital derivado da Lei de Kepler: T = 365,25 · a^1,5 dias (a em UA). */
  periodoDias: number
  /** Velocidade angular = 2π / T, em radianos por dia simulado (decresce com a distância). */
  velocidadeAngularRadPorDia: number
  /** Tamanho visual base, em px (antes do zoom da câmera). */
  tamanho: number
}

/**
 * Período orbital pela Terceira Lei de Kepler simplificada, a mesma relação
 * que os planetas seguem (Terra: 1 UA → 365,25 dias; Marte → ~687; Júpiter → ~4.333).
 */
export function periodoOrbitalDias(distanciaUA: number): number {
  return 365.25 * distanciaUA ** 1.5
}

/** Gerador pseudoaleatório determinístico (mulberry32): mesma seed, mesmos números. */
export function criarGeradorAleatorio(semente: number): () => number {
  let estado = semente >>> 0
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0
    let t = estado
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Gera o cinturão de asteroides de forma pura e determinística.
 * Cada asteroide sorteia distância (2,1–3,3 UA), fase e tamanho da seed;
 * o período NÃO é sorteado — vem de Kepler, então quem está mais longe
 * anda mais devagar, como os planetas.
 */
export function gerarCinturaoAsteroides(
  semente = SEMENTE_CINTURAO,
  quantidade = QUANTIDADE_ASTEROIDES,
): Asteroide[] {
  const aleatorio = criarGeradorAleatorio(semente)
  const total = Math.max(0, Math.floor(quantidade))
  return Array.from({ length: total }, () => {
    const distanciaUA = CINTURAO_MIN_UA + aleatorio() * (CINTURAO_MAX_UA - CINTURAO_MIN_UA)
    const periodoDias = periodoOrbitalDias(distanciaUA)
    return {
      distanciaUA,
      distanciaKm: distanciaUA * KM_POR_UA,
      anguloInicial: aleatorio() * Math.PI * 2,
      periodoDias,
      velocidadeAngularRadPorDia: (2 * Math.PI) / periodoDias,
      tamanho: 0.6 + aleatorio() * 1.5,
    }
  })
}

/** Ângulo de um asteroide após `dias` dias simulados (fase inicial + ω·t). */
export function anguloAsteroide(asteroide: Asteroide, dias: number): number {
  return asteroide.anguloInicial + asteroide.velocidadeAngularRadPorDia * dias
}

/** Posição de um asteroide em relação ao Sol, na mesma convenção de posicaoOrbital. */
export function posicaoAsteroide(
  asteroide: Asteroide,
  dias: number,
  escala: EscalaOrbital,
  maxPx: number,
): { x: number; y: number; angulo: number; raioPx: number } {
  const raioPx = raioPorDistanciaPx(asteroide.distanciaKm, asteroide.distanciaUA, escala, maxPx)
  const angulo = anguloAsteroide(asteroide, dias)
  return { x: Math.cos(angulo) * raioPx, y: Math.sin(angulo) * raioPx, angulo, raioPx }
}

/* ---------------- formatação ---------------- */

/** Formata número no padrão pt-BR (1.234,56). */
export function formatar(valor: number, casas = 2): string {
  return valor.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })
}

export function formatarCurto(valor: number): string {
  return valor.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
}

/** Massa em notação amigável: 5,97×10²⁴ kg. */
export function formatarMassa(massaKg: number): string {
  const expoente = Math.floor(Math.log10(massaKg))
  const mantissa = massaKg / 10 ** expoente
  return `${formatarCurto(mantissa)}×10^${expoente} kg`
}

/** Duração legível a partir de dias: "88 dias", "11,9 anos". */
export function formatarPeriodo(dias: number): string {
  return dias < 730 ? `${formatarCurto(dias)} dias` : `${formatarCurto(dias / 365.25)} anos`
}

/** Tempo de rotação legível: "24 h/dia", "17,2 h/dia (retrógrada)". */
export function formatarRotacao(horas: number): string {
  const retrograda = horas < 0
  const abs = Math.abs(horas)
  const texto = abs >= 48 ? `${formatarCurto(abs / 24)} dias/dia` : `${formatarCurto(abs)} h/dia`
  return retrograda ? `${texto} (retrógrada)` : texto
}

/* ---------------- relógio da simulação: data, idade e aniversários ---------------- */

/** Data em que a simulação começa (15 de dezembro de 2026, UTC). */
export const DATA_BASE_MS = Date.UTC(2026, 11, 15)

const MESES_PT = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.']

/** Instante simulado após `dias` dias terrestres desde a data base. */
export function dataSimulada(dias: number): Date {
  return new Date(DATA_BASE_MS + dias * 86_400_000)
}

/** Data simulada legível: "15 de dez. de 2026". */
export function formatarDataSimulada(dias: number): string {
  const d = dataSimulada(dias)
  return `${d.getUTCDate()} de ${MESES_PT[d.getUTCMonth()]} de ${d.getUTCFullYear()}`
}

/** Idade "neste planeta": quantos anos dele cabem nos dias terrestres simulados. */
export function idadeNoPlaneta(planeta: Planeta, diasTerrestres: number): number {
  return diasTerrestres / planeta.periodoDias
}

/** Voltas completas ao redor do Sol (aniversários do planeta) desde o início. */
export function aniversariosCompletos(planeta: Planeta, diasTerrestres: number): number {
  return Math.max(0, Math.floor(idadeNoPlaneta(planeta, diasTerrestres)))
}

/** Fração do ano atual já percorrida (0–1). */
export function progressoDoAno(planeta: Planeta, diasTerrestres: number): number {
  const idade = idadeNoPlaneta(planeta, diasTerrestres)
  return idade - Math.floor(idade)
}

/** Dias terrestres até o próximo aniversário (volta completa). */
export function diasAteProximoAniversario(planeta: Planeta, diasTerrestres: number): number {
  const resto = diasTerrestres % planeta.periodoDias
  return resto === 0 ? planeta.periodoDias : planeta.periodoDias - resto
}

/** Velocidade orbital média: v = 2π·r / T, em km/h. */
export function velocidadeOrbitalMediaKmh(planeta: Planeta): number {
  return (2 * Math.PI * planeta.distanciaKm) / (planeta.periodoDias * 24)
}

/** Distância já percorrida na órbita após `diasTerrestres`, em km. */
export function distanciaPercorridaKm(planeta: Planeta, diasTerrestres: number): number {
  return 2 * Math.PI * planeta.distanciaKm * idadeNoPlaneta(planeta, diasTerrestres)
}

/** Dias simulados acumulados -> "≈ 2,4 anos decorridos". */
export function formatarTempoDecorrido(dias: number): string {
  if (dias < 60) return `${formatarCurto(dias)} dias decorridos`
  if (dias < 730) return `${formatarCurto(dias / 30.44)} meses decorridos`
  return `${formatarCurto(dias / 365.25)} anos decorridos`
}
