import { describe, expect, it } from 'vitest'
import {
  PLANETAS,
  idadeNoPlaneta,
  aniversariosCompletos,
  diasAteProximoAniversario,
  dataSimulada,
  distanciaPercorridaKm,
  formatarDataSimulada,
  formatarMassa,
  formatarPeriodo,
  posicaoOrbital,
  progressoDoAno,
  raioOrbitalPx,
  raioVisualPx,
  velocidadeOrbitalMediaKmh,
  anguloOrbital,
} from './sistema'

const terra = PLANETAS.find((p) => p.id === 'terra')!
const netuno = PLANETAS[PLANETAS.length - 1]

describe('dados dos planetas', () => {
  it('tem os 8 planetas em ordem crescente de distância ao Sol', () => {
    expect(PLANETAS).toHaveLength(8)
    for (let i = 1; i < PLANETAS.length; i++) {
      expect(PLANETAS[i].distanciaKm).toBeGreaterThan(PLANETAS[i - 1].distanciaKm)
      expect(PLANETAS[i].periodoDias).toBeGreaterThan(PLANETAS[i - 1].periodoDias)
    }
  })

  it('Terra está a 1 UA, ano de 365,25 dias e tem 1 lua', () => {
    expect(terra.distanciaUA).toBe(1)
    expect(terra.periodoDias).toBeCloseTo(365.25)
    expect(terra.luas).toBe(1)
  })

  it('Júpiter é o maior planeta; Mercúrio, o menor', () => {
    const raios = PLANETAS.map((p) => p.raioKm)
    expect(Math.max(...raios)).toBe(69_911)
    expect(Math.min(...raios)).toBe(2439)
  })
})

describe('escalas', () => {
  it('na escala visual, Netuno toca a borda e Mercúrio não encosta no Sol', () => {
    expect(raioOrbitalPx(netuno, 'visual', 300)).toBeCloseTo(300)
    expect(raioOrbitalPx(PLANETAS[0], 'visual', 300)).toBeGreaterThan(80)
  })

  it('na escala proporcional, órbitas crescem em linha reta com a distância', () => {
    const rMercurio = raioOrbitalPx(PLANETAS[0], 'proporcional', 300)
    const rTerra = raioOrbitalPx(terra, 'proporcional', 300)
    expect(rTerra / rMercurio).toBeCloseTo(149.6 / 57.9, 1)
    expect(raioOrbitalPx(netuno, 'proporcional', 300)).toBeCloseTo(300)
  })

  it('raio visual: Terra = 6 px; Júpiter maior, Mercúrio menor', () => {
    expect(raioVisualPx(terra, 'visual')).toBeCloseTo(6)
    expect(raioVisualPx(PLANETAS[4], 'visual')).toBeGreaterThan(raioVisualPx(terra, 'visual'))
    expect(raioVisualPx(PLANETAS[0], 'visual')).toBeLessThan(raioVisualPx(terra, 'visual'))
  })
})

describe('movimento orbital', () => {
  it('após meia volta, a Terra está do lado oposto', () => {
    const inicio = posicaoOrbital(terra, 0, 'visual', 300)
    const metade = posicaoOrbital(terra, terra.periodoDias / 2, 'visual', 300)
    expect(metade.x).toBeCloseTo(-inicio.x, 3)
    expect(metade.y).toBeCloseTo(-inicio.y, 3)
  })

  it('após um ano completo, volta ao mesmo ponto', () => {
    const inicio = posicaoOrbital(terra, 0, 'visual', 300)
    const anoDepois = posicaoOrbital(terra, 365.25, 'visual', 300)
    expect(anoDepois.x).toBeCloseTo(inicio.x, 3)
    expect(anoDepois.y).toBeCloseTo(inicio.y, 3)
  })

  it('Mercúrio dá muito mais voltas que Netuno no mesmo tempo', () => {
    const voltas = (p: (typeof PLANETAS)[number]) => Math.abs(anguloOrbital(p, 365.25) - p.faseInicial) / (2 * Math.PI)
    expect(voltas(PLANETAS[0])).toBeGreaterThan(4)
    expect(voltas(netuno)).toBeLessThan(0.02)
  })
})

describe('formatação', () => {
  it('massa em notação científica amigável', () => {
    expect(formatarMassa(5.97e24)).toContain('×10^24')
    expect(formatarMassa(3.3e23)).toContain('×10^23')
  })

  it('período em dias ou anos conforme a duração', () => {
    expect(formatarPeriodo(88)).toContain('dias')
    expect(formatarPeriodo(4333)).toContain('anos')
  })
})

describe('relógio da simulação', () => {
  it('data simulada parte de 15 de dez. de 2026 e avança dias', () => {
    expect(formatarDataSimulada(0)).toBe('15 de dez. de 2026')
    expect(dataSimulada(365.25).getUTCFullYear()).toBe(2027)
    expect(formatarDataSimulada(365.25)).toContain('de 2027')
  })

  it('idade na Terra: 365,25 dias = 1 ano terrestre, 1 aniversário', () => {
    expect(idadeNoPlaneta(terra, 365.25)).toBeCloseTo(1)
    expect(aniversariosCompletos(terra, 365.25)).toBe(1)
    expect(progressoDoAno(terra, 365.25)).toBeCloseTo(0)
  })

  it('Mercúrio faz aniversário ~4× por ano terrestre; Netuno, nenhum no 1º ano', () => {
    expect(aniversariosCompletos(PLANETAS[0], 365.25)).toBe(4)
    expect(aniversariosCompletos(netuno, 365.25)).toBe(0)
    expect(aniversariosCompletos(netuno, netuno.periodoDias)).toBe(1)
  })

  it('próximo aniversário está sempre entre 0 e um ano do planeta', () => {
    for (const p of PLANETAS) {
      const d = diasAteProximoAniversario(p, 1000)
      expect(d).toBeGreaterThan(0)
      expect(d).toBeLessThanOrEqual(p.periodoDias)
    }
    expect(diasAteProximoAniversario(terra, 0)).toBeCloseTo(365.25)
  })

  it('Terra orbita a ~107 mil km/h e percorre ~940 milhões de km por ano', () => {
    expect(velocidadeOrbitalMediaKmh(terra)).toBeGreaterThan(100_000)
    expect(velocidadeOrbitalMediaKmh(terra)).toBeLessThan(115_000)
    expect(distanciaPercorridaKm(terra, 365.25) / 1e6).toBeGreaterThan(900)
    expect(distanciaPercorridaKm(terra, 365.25) / 1e6).toBeLessThan(980)
  })
})
