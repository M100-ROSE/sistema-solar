import { useEffect, useRef, useState } from 'react'
import { posicaoEscalaLog, type ObjetoCeleste } from '../lib/ceu'

type AbaDetalhe = 'resumo' | 'dados' | 'curiosidade'

function aleatorio(semente: number): number {
  const x = Math.sin(semente * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function sementeDe(texto: string): number {
  return Array.from(texto).reduce((acc, letra) => acc + letra.charCodeAt(0) * 7, 13)
}

/** Desenha uma miniatura estilizada do objeto conforme a sua forma. */
function desenharMini(ctx: CanvasRenderingContext2D, objeto: ObjetoCeleste, largura: number, altura: number) {
  ctx.clearRect(0, 0, largura, altura)
  const cx = largura / 2
  const cy = altura / 2
  const semente = sementeDe(objeto.id)

  // estrelinhas de fundo
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(244,242,236,${0.25 + aleatorio(semente + i) * 0.55})`
    ctx.fillRect(aleatorio(semente + i + 100) * largura, aleatorio(semente + i + 200) * altura, 1.4, 1.4)
  }

  if (objeto.forma === 'espiral' || objeto.forma === 'espiral-barrada') {
    const raioMax = Math.min(largura, altura) * 0.42
    const nucleo = ctx.createRadialGradient(cx, cy, 2, cx, cy, raioMax * 0.5)
    nucleo.addColorStop(0, '#ffffff'); nucleo.addColorStop(0.35, objeto.cor1); nucleo.addColorStop(1, 'transparent')
    ctx.fillStyle = nucleo; ctx.beginPath(); ctx.arc(cx, cy, raioMax * 0.5, 0, 6.29); ctx.fill()
    const pontos = objeto.forma === 'espiral-barrada' ? 520 : 460
    for (let i = 0; i < pontos; i++) {
      const rnd = aleatorio(semente + i * 3)
      const braco = i % 2
      const t = Math.pow(rnd, 1.4)
      const angulo = braco * Math.PI + t * 4.2 + (aleatorio(semente + i * 5) - 0.5) * 0.5
      const distancia = 6 + t * raioMax
      const px = cx + Math.cos(angulo) * distancia
      const py = cy + Math.sin(angulo) * distancia * 0.82
      ctx.fillStyle = i % 5 === 0 ? objeto.cor1 : objeto.cor2
      ctx.globalAlpha = 0.35 + aleatorio(semente + i * 7) * 0.65
      ctx.beginPath(); ctx.arc(px, py, 0.8 + aleatorio(semente + i * 11) * 1.6, 0, 6.29); ctx.fill()
    }
    ctx.globalAlpha = 1
    if (objeto.forma === 'espiral-barrada') {
      ctx.strokeStyle = objeto.cor1; ctx.lineWidth = 5; ctx.lineCap = 'round'
      ctx.beginPath(); ctx.moveTo(cx - raioMax * 0.45, cy - raioMax * 0.1); ctx.lineTo(cx + raioMax * 0.45, cy + raioMax * 0.1); ctx.stroke()
      ctx.lineWidth = 1
    }
    return
  }

  if (objeto.forma === 'eliptica') {
    const raioMax = Math.min(largura, altura) * 0.44
    const brilho = ctx.createRadialGradient(cx, cy, 2, cx, cy, raioMax)
    brilho.addColorStop(0, '#ffffff'); brilho.addColorStop(0.4, objeto.cor1); brilho.addColorStop(1, 'transparent')
    ctx.fillStyle = brilho
    ctx.beginPath(); ctx.ellipse(cx, cy, raioMax, raioMax * 0.62, -0.3, 0, 6.29); ctx.fill()
    for (let i = 0; i < 320; i++) {
      const angulo = aleatorio(semente + i) * Math.PI * 2
      const distancia = Math.sqrt(aleatorio(semente + i + 50)) * raioMax
      ctx.fillStyle = objeto.cor2; ctx.globalAlpha = 0.5
      ctx.beginPath()
      ctx.arc(cx + Math.cos(angulo) * distancia, cy + Math.sin(angulo) * distancia * 0.62, 1.1, 0, 6.29); ctx.fill()
    }
    ctx.globalAlpha = 1
    return
  }

  if (objeto.forma === 'irregular') {
    for (let i = 0; i < 16; i++) {
      const px = cx + (aleatorio(semente + i * 3) - 0.5) * largura * 0.62
      const py = cy + (aleatorio(semente + i * 5) - 0.5) * altura * 0.55
      const raio = 12 + aleatorio(semente + i * 7) * 34
      const brilho = ctx.createRadialGradient(px, py, 1, px, py, raio)
      brilho.addColorStop(0, objeto.cor1); brilho.addColorStop(1, 'transparent')
      ctx.fillStyle = brilho; ctx.globalAlpha = 0.5
      ctx.beginPath(); ctx.arc(px, py, raio, 0, 6.29); ctx.fill()
    }
    ctx.globalAlpha = 1
    return
  }

  if (objeto.forma === 'estrela') {
    const raio = Math.min(largura, altura) * 0.16
    const brilho = ctx.createRadialGradient(cx, cy, 1, cx, cy, raio * 3.4)
    brilho.addColorStop(0, '#ffffff'); brilho.addColorStop(0.3, objeto.cor1); brilho.addColorStop(1, 'transparent')
    ctx.fillStyle = brilho; ctx.beginPath(); ctx.arc(cx, cy, raio * 3.4, 0, 6.29); ctx.fill()
    ctx.strokeStyle = objeto.cor1; ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(cx - raio * 2.6, cy); ctx.lineTo(cx + raio * 2.6, cy)
    ctx.moveTo(cx, cy - raio * 2.6); ctx.lineTo(cx, cy + raio * 2.6)
    ctx.stroke(); ctx.lineWidth = 1
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, cy, raio * 0.55, 0, 6.29); ctx.fill()
    return
  }

  if (objeto.forma === 'nebulosa') {
    for (let i = 0; i < 22; i++) {
      const px = cx + (aleatorio(semente + i * 3) - 0.5) * largura * 0.7
      const py = cy + (aleatorio(semente + i * 5) - 0.5) * altura * 0.6
      const raio = 18 + aleatorio(semente + i * 7) * 52
      const brilho = ctx.createRadialGradient(px, py, 1, px, py, raio)
      brilho.addColorStop(0, i % 2 === 0 ? objeto.cor1 : objeto.cor2); brilho.addColorStop(1, 'transparent')
      ctx.fillStyle = brilho; ctx.globalAlpha = 0.42
      ctx.beginPath(); ctx.arc(px, py, raio, 0, 6.29); ctx.fill()
    }
    ctx.globalAlpha = 1
    // estrelas jovens brilhantes no meio da nuvem
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(cx + (aleatorio(semente + i * 13) - 0.5) * largura * 0.5, cy + (aleatorio(semente + i * 17) - 0.5) * altura * 0.45, 1.5, 0, 6.29); ctx.fill()
    }
    return
  }

  // planeta (exoplaneta): corpo sombreado com atmosfera e faixas se for gigante
  {
    const raio = Math.min(largura, altura) * 0.27
    const gradiente = ctx.createRadialGradient(cx - raio * 0.45, cy - raio * 0.45, raio * 0.2, cx, cy, raio * 1.5)
    gradiente.addColorStop(0, objeto.cor1); gradiente.addColorStop(0.6, objeto.cor1); gradiente.addColorStop(1, objeto.cor2)
    ctx.fillStyle = gradiente; ctx.beginPath(); ctx.arc(cx, cy, raio, 0, 6.29); ctx.fill()
    if (objeto.id.includes('pegasi') || objeto.id.includes('hd209458')) {
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, raio, 0, 6.29); ctx.clip()
      ctx.fillStyle = 'rgba(255,255,255,.18)'
      ctx.fillRect(cx - raio, cy - raio * 0.4, raio * 2, raio * 0.26)
      ctx.fillRect(cx - raio, cy + raio * 0.2, raio * 2, raio * 0.2)
      ctx.restore()
    }
    ctx.strokeStyle = objeto.cor1; ctx.globalAlpha = 0.65; ctx.lineWidth = 2
    ctx.beginPath(); ctx.arc(cx, cy, raio + 5, 0, 6.29); ctx.stroke()
    ctx.globalAlpha = 1; ctx.lineWidth = 1
  }
}

function MiniCeu({ objeto }: { objeto: ObjetoCeleste }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (ctx) desenharMini(ctx, objeto, 340, 190)
  }, [objeto])
  return <canvas ref={ref} className="ceu-mini" width={340} height={190} role="img" aria-label={`Ilustração de ${objeto.nome}`} />
}

interface CatalogoProps {
  titulo: string
  descricao: string
  objetos: ObjetoCeleste[]
  mostrarEscalaDistancias?: boolean
}

export function CatalogoCeu({ titulo, descricao, objetos, mostrarEscalaDistancias = false }: CatalogoProps) {
  const [selecionadoId, setSelecionadoId] = useState(objetos[0]?.id ?? '')
  const [aba, setAba] = useState<AbaDetalhe>('resumo')
  const objeto = objetos.find((o) => o.id === selecionadoId) ?? objetos[0]

  const selecionar = (id: string) => {
    setSelecionadoId(id)
    setAba('resumo')
  }

  if (!objeto) return null

  return (
    <section className="simulador" aria-labelledby={`titulo-${objeto.tipo.toLowerCase()}`}>
      <h2 id={`titulo-${objeto.tipo.toLowerCase()}`}>{titulo} <span className="badge">{objetos.length} objetos</span></h2>
      <p className="simulador-desc">{descricao}</p>

      {mostrarEscalaDistancias && (
        <div className="escala-distancias" aria-label="Mapa de distâncias das galáxias em escala logarítmica">
          <p className="escala-distancias__titulo">Onde elas estão? (distância da Terra, escala logarítmica)</p>
          <div className="escala-trilha">
            {objetos.map((galaxia) => {
              const esquerda = galaxia.distanciaAnosLuz === 0 ? 0 : posicaoEscalaLog(galaxia.distanciaAnosLuz) * 100
              return (
                <button key={galaxia.id} type="button" className="escala-marcador"
                  style={{ left: `${esquerda}%` }} aria-label={`${galaxia.nome} — ${galaxia.distanciaTexto}`}
                  aria-pressed={objeto.id === galaxia.id} onClick={() => selecionar(galaxia.id)}>
                  <span className="escala-ponto" style={{ background: galaxia.cor1 }} />
                  <span className="escala-rotulo">{galaxia.nome.split(' (')[0]}</span>
                </button>
              )
            })}
          </div>
          <div className="escala-eixos" aria-hidden="true">
            <span>casa (0)</span><span>100 mil al</span><span>1 mi</span><span>10 mi</span><span>100 mi</span><span>1 bi</span><span>10 bi de anos-luz</span>
          </div>
          <p className="substituicao">Em escala linear, a Grande Nuvem de Magalhães ficaria colada em nós e a GN-z11, inimaginavelmente longe — por isso a escala logarítmica.</p>
        </div>
      )}

      <div className="ceu-grade" role="listbox" aria-label={`${titulo} disponíveis`}>
        {objetos.map((item) => (
          <button key={item.id} type="button" role="option" aria-selected={objeto.id === item.id}
            className={`ceu-card${objeto.id === item.id ? ' ceu-card--ativo' : ''}`} onClick={() => selecionar(item.id)}>
            <MiniCeu objeto={item} />
            <span className="ceu-card__nome">{item.nome}</span>
            <span className="ceu-card__meta">{item.subtipo} · {item.distanciaTexto}</span>
          </button>
        ))}
      </div>

      <article className="ficha" aria-labelledby="ceu-ficha-nome">
        <header className="ficha-cabecalho">
          <span className="corpo-bolinha corpo-bolinha--grande" style={{ background: objeto.cor1 }} aria-hidden="true" />
          <div>
            <h3 id="ceu-ficha-nome">{objeto.nome}</h3>
            <p>{objeto.tipo} · {objeto.subtipo} · a {objeto.distanciaTexto}</p>
          </div>
        </header>
        <div className="abas abas--ficha" role="tablist" aria-label={`Ficha de ${objeto.nome}`}>
          {(['resumo', 'dados', 'curiosidade'] as AbaDetalhe[]).map((nomeAba) => (
            <button key={nomeAba} type="button" role="tab" aria-selected={aba === nomeAba}
              className="aba" onClick={() => setAba(nomeAba)}>
              {nomeAba === 'resumo' ? 'Resumo' : nomeAba === 'dados' ? 'Dados' : 'Curiosidade'}
            </button>
          ))}
        </div>
        {aba === 'resumo' && <p className="ficha-texto">{objeto.descricao}</p>}
        {aba === 'curiosidade' && <p className="ficha-texto ficha-curiosidade">{objeto.curiosidade}</p>}
        {aba === 'dados' && (
          <dl className="ficha-dados">
            <div className="ficha-dado"><dt>Distância</dt><dd>{objeto.distanciaTexto}</dd></div>
            <div className="ficha-dado"><dt>Diâmetro / tamanho</dt><dd>{objeto.diametroTexto}</dd></div>
            {objeto.dados.map((dado) => (
              <div key={dado.rotulo} className="ficha-dado"><dt>{dado.rotulo}</dt><dd>{dado.valor}</dd></div>
            ))}
          </dl>
        )}
      </article>
    </section>
  )
}
