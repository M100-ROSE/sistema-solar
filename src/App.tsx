import { useState } from 'react'
import { CatalogoCeu } from './componentes/CatalogoCeu'
import { SistemaSolar } from './componentes/SistemaSolar'
import { ESTRELAS, EXOPLANETAS, GALAXIAS, NEBULOSAS } from './lib/ceu'
import { PLANETAS } from './lib/sistema'

type VisaoId = 'sistema' | 'galaxias' | 'estrelas' | 'nebulosas' | 'exoplanetas'

const VISOES: { id: VisaoId; rotulo: string }[] = [
  { id: 'sistema', rotulo: 'Sistema Solar' },
  { id: 'galaxias', rotulo: `Galáxias (${GALAXIAS.length})` },
  { id: 'estrelas', rotulo: `Estrelas (${ESTRELAS.length})` },
  { id: 'nebulosas', rotulo: `Nebulosas (${NEBULOSAS.length})` },
  { id: 'exoplanetas', rotulo: `Exoplanetas (${EXOPLANETAS.length})` },
]

const TECNOLOGIAS = ['React', 'TypeScript', 'Vite', 'Canvas', 'Vitest']

export default function App() {
  const [visao, setVisao] = useState<VisaoId>('sistema')

  return (
    <div className="pagina">
      <header className="cabecalho">
        <p className="marca">M-1000 · Astronomia</p>
        <h1>Sistema Solar &amp; Céu Profundo</h1>
        <p className="subtitulo">
          Um simulador astronômico: orbite os {PLANETAS.length} planetas ao redor do Sol, abra a ficha de cada
          corpo (e da Lua, do cinturão de asteroides e do cometa Halley) e viaje para outras galáxias,
          estrelas, nebulosas e exoplanetas já descobertos — sem sair do navegador.
        </p>
        <ul className="chips" aria-label="Tecnologias utilizadas">
          {TECNOLOGIAS.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </header>

      <nav className="abas" role="tablist" aria-label="Visões do simulador astronômico">
        {VISOES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`aba-${item.id}`}
            aria-selected={visao === item.id}
            aria-controls={`painel-${item.id}`}
            className="aba"
            onClick={() => setVisao(item.id)}
          >
            {item.rotulo}
          </button>
        ))}
      </nav>

      <main>
        {visao === 'sistema' && (
          <div role="tabpanel" id="painel-sistema" aria-labelledby="aba-sistema">
            <SistemaSolar />
          </div>
        )}
        {visao === 'galaxias' && (
          <div role="tabpanel" id="painel-galaxias" aria-labelledby="aba-galaxias">
            <CatalogoCeu
              titulo="Galáxias descobertas"
              descricao="Do nosso quintal cósmico (as Nuvens de Magalhães, a 163 mil anos-luz) até a borda do Universo observável (a GN-z11, cuja luz viajou 13,4 bilhões de anos). Toque numa galáxia para abrir a ficha — e repare na escala de distâncias: o Universo é absurdamente grande."
              objetos={GALAXIAS}
              mostrarEscalaDistancias
            />
          </div>
        )}
        {visao === 'estrelas' && (
          <div role="tabpanel" id="painel-estrelas" aria-labelledby="aba-estrelas">
            <CatalogoCeu
              titulo="Estrelas"
              descricao="As estrelas não são todas iguais: há anãs vermelhas econômicas que duram trilhões de anos, gigantes azuis que brilham como 120 mil sóis e supergigantes vermelhas do tamanho da órbita de Júpiter. Clique numa estrela para ver a ficha."
              objetos={ESTRELAS}
            />
          </div>
        )}
        {visao === 'nebulosas' && (
          <div role="tabpanel" id="painel-nebulosas" aria-labelledby="aba-nebulosas">
            <CatalogoCeu
              titulo="Nebulosas"
              descricao="Nuvens gigantes de gás e poeira: algumas estão dando à luz estrelas agora (Órion, os Pilares da Criação), outras são os restos de estrelas mortas (o Olho de Gato, o Caranguejo). Clique numa nuvem para explorar."
              objetos={NEBULOSAS}
            />
          </div>
        )}
        {visao === 'exoplanetas' && (
          <div role="tabpanel" id="painel-exoplanetas" aria-labelledby="aba-exoplanetas">
            <CatalogoCeu
              titulo="Exoplanetas"
              descricao="Mundos ao redor de outras estrelas: Júpiteres quentes colados no Sol, rochosos na zona habitável, um com dois sóis no céu (Tatooine de verdade) e um perdendo a atmosfera para o espaço. Clique num planeta para ver a ficha."
              objetos={EXOPLANETAS}
            />
          </div>
        )}
      </main>

      <footer className="rodape">
        <p>
          Feito por{' '}
          <a href="https://github.com/M100-ROSE" target="_blank" rel="noopener noreferrer">
            Kaike Guerlinguer (@M100-ROSE)
          </a>{' '}
          · Dados orbitais e do catálogo em <code>src/lib/sistema.ts</code> e <code>src/lib/ceu.ts</code>, testados com Vitest
        </p>
      </footer>
    </div>
  )
}
