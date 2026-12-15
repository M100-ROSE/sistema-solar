/** Catálogo do céu profundo: galáxias, estrelas, nebulosas e exoplanetas já descobertos. */

export type TipoCeu = 'Galáxia' | 'Estrela' | 'Nebulosa' | 'Exoplaneta'

export type FormaCeu = 'espiral' | 'espiral-barrada' | 'eliptica' | 'irregular' | 'estrela' | 'nebulosa' | 'planeta'

export interface ObjetoCeleste {
  id: string
  nome: string
  tipo: TipoCeu
  subtipo: string
  /** Distância em anos-luz (0 = nossa galáxia / o próprio Sol). */
  distanciaAnosLuz: number
  distanciaTexto: string
  diametroTexto: string
  cor1: string
  cor2: string
  forma: FormaCeu
  descricao: string
  curiosidade: string
  dados: { rotulo: string; valor: string }[]
}

export const GALAXIAS: ObjetoCeleste[] = [
  {
    id: 'via-lactea', nome: 'Via Láctea', tipo: 'Galáxia', subtipo: 'Espiral barrada',
    distanciaAnosLuz: 0, distanciaTexto: 'nossa galáxia — estamos dentro dela',
    diametroTexto: '≈ 100 mil anos-luz', cor1: '#cfd8ff', cor2: '#8aa0e8', forma: 'espiral-barrada',
    descricao: 'A galáxia onde vivemos: uma espiral barrada com o Sol num braço menor chamado Braço de Órion. No centro, o buraco negro Sagittarius A* tem 4,3 milhões de massas solares.',
    curiosidade: 'O Sol leva ~230 milhões de anos para dar uma volta completa ao redor do centro — ou seja, já orbitou mais de 20 vezes desde que nasceu.',
    dados: [
      { rotulo: 'Estrelas', valor: '100–400 bilhões' },
      { rotulo: 'Idade', valor: '≈ 13,6 bilhões de anos' },
      { rotulo: 'Centro', valor: 'Sagittarius A* (buraco negro de 4,3 milhões de massas solares)' },
      { rotulo: 'Nossa velocidade', valor: '≈ 828 mil km/h ao redor do centro' },
      { rotulo: 'Constelação do centro', valor: 'Sagitário' },
    ],
  },
  {
    id: 'andromeda', nome: 'Andrômeda (M31)', tipo: 'Galáxia', subtipo: 'Espiral',
    distanciaAnosLuz: 2_540_000, distanciaTexto: '2,54 milhões de anos-luz',
    diametroTexto: '≈ 220 mil anos-luz', cor1: '#e8dcff', cor2: '#a78bdb', forma: 'espiral',
    descricao: 'A galáxia espiral mais próxima de nós e a maior do Grupo Local. É visível a olho nu em céus escuros — é o objeto “deep sky” mais distante que se vê sem telescópio.',
    curiosidade: 'Andrômeda se aproxima da Via Láctea a ~110 km/s: daqui a ~4,5 bilhões de anos as duas vão colidir e formar uma nova galáxia (apelidada de “Milkomeda”).',
    dados: [
      { rotulo: 'Estrelas', valor: '≈ 1 trilhão' },
      { rotulo: 'Idade', valor: '≈ 10 bilhões de anos' },
      { rotulo: 'Constelação', valor: 'Andrômeda' },
      { rotulo: 'Grupo', valor: 'Grupo Local (com a Via Láctea e o Triângulo)' },
      { rotulo: 'Descoberta', valor: 'Descrita em 964 por Abd al-Rahman al-Sufi' },
    ],
  },
  {
    id: 'triangulo', nome: 'Triângulo (M33)', tipo: 'Galáxia', subtipo: 'Espiral',
    distanciaAnosLuz: 2_730_000, distanciaTexto: '2,73 milhões de anos-luz',
    diametroTexto: '≈ 61 mil anos-luz', cor1: '#bfe3ff', cor2: '#6fa8dc', forma: 'espiral',
    descricao: 'A terceira maior galáxia do Grupo Local, uma espiral vista quase de frente, sem barra central bem definida e com formação de estrelas intensa no braço norte.',
    curiosidade: 'M33 não tem (aparentemente) um buraco negro supermassivo no centro — um fato que intriga os astrônomos.',
    dados: [
      { rotulo: 'Estrelas', valor: '≈ 40 bilhões' },
      { rotulo: 'Constelação', valor: 'Triângulo' },
      { rotulo: 'Destaque', valor: 'NGC 604, uma das maiores regiões de formação de estrelas' },
      { rotulo: 'Grupo', valor: 'Grupo Local' },
    ],
  },
  {
    id: 'grande-nuvem-magallhaes', nome: 'Grande Nuvem de Magalhães', tipo: 'Galáxia', subtipo: 'Irregular (ex-espiral barrada)',
    distanciaAnosLuz: 163_000, distanciaTexto: '163 mil anos-luz',
    diametroTexto: '≈ 14 mil anos-luz', cor1: '#ffd9c2', cor2: '#e88a5a', forma: 'irregular',
    descricao: 'Galáxia satélite da Via Láctea, visível do Hemisfério Sul. Abriga a Nebulosa da Tarântula, a maior região de formação de estrelas do Grupo Local.',
    curiosidade: 'Foi batizada em homenagem a Fernão de Magalhães, que a registrou na viagem de circunavegação (1519–1522) — e ela é visível sem telescópio no céu austral.',
    dados: [
      { rotulo: 'Estrelas', valor: '≈ 10 bilhões' },
      { rotulo: 'Constelação', valor: 'Dourado (Dorado)' },
      { rotulo: 'Relação com a Via Láctea', valor: 'Galáxia satélite, em órbita ao redor dela' },
      { rotulo: 'Destaque', valor: 'Nebulosa da Tarântula' },
    ],
  },
  {
    id: 'pequena-nuvem-magallhaes', nome: 'Pequena Nuvem de Magalhães', tipo: 'Galáxia', subtipo: 'Irregular anã',
    distanciaAnosLuz: 200_000, distanciaTexto: '≈ 200 mil anos-luz',
    diametroTexto: '≈ 7 mil anos-luz', cor1: '#c2f0d9', cor2: '#5ab88a', forma: 'irregular',
    descricao: 'Pequena galáxia satélite da Via Láctea, companheira da Grande Nuvem de Magalhães, rica em estrelas jovens e aglomerados estelares brilhantes.',
    curiosidade: 'As Nuvens de Magalhães são, na prática, visíveis a olho nu como “manchas” no céu do Hemisfério Sul — são o melhor exemplo de galáxia sem telescópio do sul.',
    dados: [
      { rotulo: 'Estrelas', valor: '≈ 1 bilhão' },
      { rotulo: 'Constelação', valor: 'Tucano' },
      { rotulo: 'Relação com a Via Láctea', valor: 'Galáxia satélite' },
    ],
  },
  {
    id: 'redemoinho', nome: 'Redemoinho (M51)', tipo: 'Galáxia', subtipo: 'Espiral de grande desenho',
    distanciaAnosLuz: 23_000_000, distanciaTexto: '23 milhões de anos-luz',
    diametroTexto: '≈ 76 mil anos-luz', cor1: '#d9c8ff', cor2: '#9a7bd8', forma: 'espiral',
    descricao: 'O arquétipo de galáxia espiral perfeita, com braços bem definidos interagindo com a galáxia companheira NGC 5195. Foi a primeira galáxia com estrutura espiral identificada (1845).',
    curiosidade: 'Os braços da M51 são “ondas de densidade”: estrelas entram e saem deles, mas a onda gira como um engarrafamento persiste mesmo com carros passando.',
    dados: [
      { rotulo: 'Constelação', valor: 'Cães de Caça (Canes Venatici)' },
      { rotulo: 'Companheira', valor: 'NGC 5195 (interagindo)' },
      { rotulo: 'Descoberta da espiral', valor: '1845, por Lord Rosse' },
    ],
  },
  {
    id: 'sombreiro', nome: 'Sombreiro (M104)', tipo: 'Galáxia', subtipo: 'Espiral (quase de perfil)',
    distanciaAnosLuz: 29_000_000, distanciaTexto: '≈ 29 milhões de anos-luz',
    diametroTexto: '≈ 49 mil anos-luz', cor1: '#ffe9c4', cor2: '#d8a95a', forma: 'espiral',
    descricao: 'Vista quase de perfil, lembra um chapéu: um disco brilhante com uma faixa escura de poeira e um núcleo enorme e brilhante, com um buraco negro de ~1 bilhão de massas solares.',
    curiosidade: 'O buraco negro central da Sombreiro é um dos maiores conhecidos em galáxias próximas — cerca de 230× mais massivo que o da Via Láctea.',
    dados: [
      { rotulo: 'Constelação', valor: 'Virgem' },
      { rotulo: 'Buraco negro central', valor: '≈ 1 bilhão de massas solares' },
      { rotulo: 'Grupo', valor: 'Grupo de M104, na borda do Aglomerado de Virgem' },
    ],
  },
  {
    id: 'carroca', nome: 'Galáxia da Roda de Carroça', tipo: 'Galáxia', subtipo: 'Irregular em anel (colisão)',
    distanciaAnosLuz: 500_000_000, distanciaTexto: '≈ 500 milhões de anos-luz',
    diametroTexto: '≈ 150 mil anos-luz', cor1: '#ffc4e1', cor2: '#e86aa8', forma: 'irregular',
    descricao: 'Uma galáxia em forma de anel formada pela colisão com uma galáxia menor há ~300 milhões de anos. A onda de choque criou um anel de estrelas jovens azuis ao redor de um núcleo antigo.',
    curiosidade: 'Uma imagem famosa do Telescópio Espacial James Webb (2022) mostrou a Roda de Carroça com detalhes que o Hubble não alcançava no infravermelho.',
    dados: [
      { rotulo: 'Constelação', valor: 'Escultor' },
      { rotulo: 'Formação', valor: 'Colisão galáctica há ~300 milhões de anos' },
      { rotulo: 'Galáxia intrusa', valor: 'Pequena galáxia espiral (está atrás dela)' },
    ],
  },
  {
    id: 'gn-z11', nome: 'GN-z11', tipo: 'Galáxia', subtipo: 'Proto-galáxia irregular',
    distanciaAnosLuz: 13_400_000_000, distanciaTexto: '13,4 bilhões de anos-luz (luz)',
    diametroTexto: '≈ 4 mil anos-luz', cor1: '#ffb8a8', cor2: '#e85a3c', forma: 'irregular',
    descricao: 'Uma das galáxias mais distantes já observadas: sua luz viajou 13,4 bilhões de anos até nós. Hoje ela está muito mais longe devido à expansão do Universo — a vemos como era só ~400 milhões de anos após o Big Bang.',
    curiosidade: 'A GN-z11 já é grande e ativa surpreendentemente cedo: existia quando o Universo tinha só 3% da idade atual, o que desafia modelos de formação de galáxias.',
    dados: [
      { rotulo: 'Constelação', valor: 'Ursa Maior' },
      { rotulo: 'Época observada', valor: '≈ 13,3 bilhões de anos atrás (infância do Universo)' },
      { rotulo: 'Instrumento', valor: 'Hubble (e reforçada pelo James Webb)' },
    ],
  },
]

export const ESTRELAS: ObjetoCeleste[] = [
  {
    id: 'sol-estrela', nome: 'Sol', tipo: 'Estrela', subtipo: 'Anã amarela (G2V)',
    distanciaAnosLuz: 0, distanciaTexto: 'a nossa estrela — 8 minutos-luz',
    diametroTexto: '1,39 milhão de km (109× a Terra)', cor1: '#ffe27a', cor2: '#ff9a3c', forma: 'estrela',
    descricao: 'Estrela anã amarela no centro do Sistema Solar, fundindo 600 milhões de toneladas de hidrogênio por segundo. É 99,86% da massa do sistema.',
    curiosidade: 'A luz que você vê do Sol agora saiu do núcleo há dezenas de milhares de anos e viajou ~8 minutos até você.',
    dados: [
      { rotulo: 'Temperatura da superfície', valor: '5.505 °C' },
      { rotulo: 'Idade', valor: '4,6 bilhões de anos' },
      { rotulo: 'Massa', valor: '333 mil Terras' },
      { rotulo: 'Planetas', valor: '8 (mais planetas anões, asteroides e cometas)' },
    ],
  },
  {
    id: 'sirius', nome: 'Sirius', tipo: 'Estrela', subtipo: 'Anã branca-azulada (A1V) + anã branca',
    distanciaAnosLuz: 8.6, distanciaTexto: '8,6 anos-luz',
    diametroTexto: '≈ 1,7 milhão de km', cor1: '#d6e6ff', cor2: '#7aa8ff', forma: 'estrela',
    descricao: 'A estrela mais brilhante do céu noturno, no Cão Maior. É um sistema duplo: Sirius A e a anã branca Sirius B, resto de uma estrela que já foi maior que o Sol.',
    curiosidade: 'O brilho extra de Sirius vem em parte do fato de estar “recém-chegada”: ela se aproxima do Sistema Solar desde que entrou no bairro cósmico, há ~120 mil anos.',
    dados: [
      { rotulo: 'Temperatura', valor: '9.940 °C' },
      { rotulo: 'Companheira', valor: 'Sirius B (anã branca descoberta em 1862)' },
      { rotulo: 'Constelação', valor: 'Cão Maior' },
      { rotulo: 'Brilho aparente', valor: '−1,46 (a maior do céu)' },
    ],
  },
  {
    id: 'proxima-centauri', nome: 'Proxima Centauri', tipo: 'Estrela', subtipo: 'Anã vermelha (M5.5)',
    distanciaAnosLuz: 4.246, distanciaTexto: '4,246 anos-luz — a estrela mais próxima',
    diametroTexto: '≈ 200 mil km (0,14× o Sol)', cor1: '#ffb08a', cor2: '#e85a3c', forma: 'estrela',
    descricao: 'A estrela mais próxima do Sol (no sistema Alfa Centauri), uma anã vermelha pequena e econômica: dura trilhões de anos queimando hidrogênio devagar.',
    curiosidade: 'Proxima tem explosões (flares) que podem ser vistas até do espaço: a radiação chega aos seus planetas com força muito maior que a do Sol na Terra.',
    dados: [
      { rotulo: 'Temperatura', valor: '≈ 3.040 °C' },
      { rotulo: 'Massa', valor: '0,12× o Sol' },
      { rotulo: 'Constelação', valor: 'Centauro' },
      { rotulo: 'Planeta famoso', valor: 'Proxima Centauri b (zona habitável)' },
    ],
  },
  {
    id: 'betelgeuse', nome: 'Betelgeuse', tipo: 'Estrela', subtipo: 'Supergigante vermelha (M1-M2)',
    distanciaAnosLuz: 548, distanciaTexto: '≈ 548 anos-luz',
    diametroTexto: '≈ 764× o Sol (≈ 1 bilhão de km)', cor1: '#ffc09a', cor2: '#e86a3c', forma: 'estrela',
    descricao: 'A supergigante vermelha no ombro de Órion: se fosse colocada no lugar do Sol, engoliria Júpiter. Está no fim da vida e vai explodir como supernova.',
    curiosidade: 'Em 2019–2020 Betelgeuse “piscou” e escureceu muito (a Grande Escurecida) — foi poeira ejetada, não o colapso final. A supernova ainda pode demorar dezenas de milhares de anos.',
    dados: [
      { rotulo: 'Temperatura', valor: '≈ 3.600 °C' },
      { rotulo: 'Luminosidade', valor: '≈ 100 mil× o Sol' },
      { rotulo: 'Constelação', valor: 'Órion' },
      { rotulo: 'Destino', valor: 'Supernova (e a Terra terá um “segundo Sol” por meses)' },
    ],
  },
  {
    id: 'rigel', nome: 'Rigel', tipo: 'Estrela', subtipo: 'Supergigante azul (B8)',
    distanciaAnosLuz: 863, distanciaTexto: '≈ 863 anos-luz',
    diametroTexto: '≈ 79× o Sol', cor1: '#cfe4ff', cor2: '#5a8ae8', forma: 'estrela',
    descricao: 'A estrela azul-branca no pé de Órion, uma das mais luminosas da nossa vizinhança: brilha como ~120 mil sóis, mesmo a quase 900 anos-luz.',
    curiosidade: 'A luz que vemos hoje de Rigel saiu dela na época em que o Império Romano ainda construía estradas.',
    dados: [
      { rotulo: 'Temperatura', valor: '≈ 12.100 °C' },
      { rotulo: 'Luminosidade', valor: '≈ 120 mil× o Sol' },
      { rotulo: 'Constelação', valor: 'Órion' },
      { rotulo: 'Sistema', valor: 'Na verdade são 3 estrelas em órbita' },
    ],
  },
  {
    id: 'trappist-1', nome: 'TRAPPIST-1', tipo: 'Estrela', subtipo: 'Anã vermelha ultracopia (M8)',
    distanciaAnosLuz: 39.5, distanciaTexto: '≈ 39,5 anos-luz',
    diametroTexto: '≈ 120 mil km (0,09× o Sol)', cor1: '#ff9a7a', cor2: '#d84a2a', forma: 'estrela',
    descricao: 'Estrela anã vermelha minúscula e fria que abriga 7 planetas do tamanho da Terra — o sistema planetário mais parecido com o nosso em número de mundos rochosos.',
    curiosidade: 'Nos 7 planetas de TRAPPIST-1, dá pra ver os outros 6 a olho nu no céu: eles estão mais próximos uns dos outros que a Lua está da Terra.',
    dados: [
      { rotulo: 'Temperatura', valor: '≈ 2.560 °C' },
      { rotulo: 'Massa', valor: '0,09× o Sol' },
      { rotulo: 'Constelação', valor: 'Aquário' },
      { rotulo: 'Planetas', valor: '7 planetas rochosos (3 na zona habitável)' },
    ],
  },
]

export const NEBULOSAS: ObjetoCeleste[] = [
  {
    id: 'nebulosa-orion', nome: 'Nebulosa de Órion (M42)', tipo: 'Nebulosa', subtipo: 'Emissão / berçário estelar',
    distanciaAnosLuz: 1344, distanciaTexto: '≈ 1.344 anos-luz',
    diametroTexto: '≈ 24 anos-luz', cor1: '#ffb8d9', cor2: '#7a5ad8', forma: 'nebulosa',
    descricao: 'A nebulosa mais famosa do céu, visível a olho nu como uma mancha borrada na espada de Órion. É uma maternidade de estrelas: dentro dela, estrelas estão nascendo agora.',
    curiosidade: 'No “Trapézio” de Órion há 4 estrelas jovens massivas cuja radiação escava a nuvem e impede que todo o gás vire estrela.',
    dados: [
      { rotulo: 'Constelação', valor: 'Órion' },
      { rotulo: 'Estrelas em formação', valor: '≈ 2.000' },
      { rotulo: 'Destaque', valor: 'Aglomerado do Trapézio' },
      { rotulo: 'Descoberta', valor: '1610, por Nicolas-Claude Fabri de Peiresc' },
    ],
  },
  {
    id: 'nebulosa-carina', nome: 'Nebulosa de Carina', tipo: 'Nebulosa', subtipo: 'Emisão (região HII)',
    distanciaAnosLuz: 8500, distanciaTexto: '≈ 8.500 anos-luz',
    diametroTexto: '≈ 300 anos-luz', cor1: '#ff9ab8', cor2: '#e84a7a', forma: 'nebulosa',
    descricao: 'Uma das maiores nebulosas de emissão conhecidas, 4× maior e muito mais brilhante que Órion. Abriga η Carinae, uma das estrelas mais massivas e instáveis da Via Láctea.',
    curiosidade: 'η Carinae explodiu em 1843 numa erupção visível a olho nu de dia!, ejetando toneladas de gás que hoje formam os lobos “Homúnculo” fotografados pelo Hubble.',
    dados: [
      { rotulo: 'Constelação', valor: 'Carina (Quilha)' },
      { rotulo: 'Estrela principal', valor: 'Eta Carinae (≈ 100 massas solares)' },
      { rotulo: 'Destaque', valor: 'Pilares da Criação 2 — versão gigante do Hubble' },
    ],
  },
  {
    id: 'pilares-criacao', nome: 'Pilares da Criação', tipo: 'Nebulosa', subtipo: 'Emissão dentro da Nebulosa da Águia (M16)',
    distanciaAnosLuz: 6500, distanciaTexto: '≈ 6.500–7.000 anos-luz',
    diametroTexto: 'pilares de 4–5 anos-luz de altura', cor1: '#ffb88a', cor2: '#a83c3c', forma: 'nebulosa',
    descricao: 'Colunas de gás e poeira fria na Nebulosa da Águia, fotografadas pelo Hubble em 1995 — uma das imagens mais famosas da astronomia. Estrelas estão nascendo nas pontas dos pilares.',
    curiosidade: 'Um estudo posterior (2015) mostrou que os pilares talvez já tenham sido destruídos pela onda de choque de uma supernova próxima: só vemos a foto de algo que pode não existir mais.',
    dados: [
      { rotulo: 'Constelação', valor: 'Serpente' },
      { rotulo: 'Fotografia famosa', valor: 'Hubble, 1995 (e nova versão infravermelha em 2015)' },
      { rotulo: 'Altura dos pilares', valor: '4–5 anos-luz (≈ 40 trilhões de km)' },
    ],
  },
  {
    id: 'olho-de-gato', nome: 'Nebulosa Olho de Gato (NGC 6543)', tipo: 'Nebulosa', subtipo: 'Planetária',
    distanciaAnosLuz: 3300, distanciaTexto: '≈ 3.300 anos-luz',
    diametroTexto: '≈ 0,2 ano-luz (núcleo denso)', cor1: '#8af0ff', cor2: '#3c7ae8', forma: 'nebulosa',
    descricao: 'Uma nebulosa planetária: o invólucro de gás ejetado por uma estrela moribunda como o Sol. Tem 11 anéis concêntricos de gás, provavelmente de episódios periódicos de ejeção.',
    curiosidade: 'O Olho de Gato é uma das nebulosas planetárias mais complexas conhecidas — os anéis parecem ter sido soprados a cada ~1.500 anos, como bolhas de uma chaleira cósmica.',
    dados: [
      { rotulo: 'Constelação', valor: 'Dragão' },
      { rotulo: 'Tipo', valor: 'Planetária (estrela central tipo Sol, no fim da vida)' },
      { rotulo: 'Anéis', valor: '11 cascas concêntricas de gás' },
    ],
  },
  {
    id: 'nebulosa-caranguejo', nome: 'Nebulosa do Caranguejo (M1)', tipo: 'Nebulosa', subtipo: 'Remanescente de supernova',
    distanciaAnosLuz: 6500, distanciaTexto: '≈ 6.500 anos-luz',
    diametroTexto: '≈ 11 anos-luz', cor1: '#ffb88a', cor2: '#e86a3c', forma: 'nebulosa',
    descricao: 'Os destroços da supernova de 1054 — registrada por astrônomos chineses e japoneses como uma “estrela convidada” visível de dia por semanas. No centro, um pulsar gira 30× por segundo.',
    curiosidade: 'Os chineses anotaram a estrela de 1054 com precisão; o objeto só foi identificado como remanescente em 1928. Hoje sabemos que ela brilhava como a Lua cheia.',
    dados: [
      { rotulo: 'Constelação', valor: 'Touro' },
      { rotulo: 'Evento original', valor: 'Supernova de 1054 d.C.' },
      { rotulo: 'Objeto central', valor: 'Pulsar do Caranguejo (30 rotações/s)' },
    ],
  },
]

export const EXOPLANETAS: ObjetoCeleste[] = [
  {
    id: '51-pegasi-b', nome: '51 Pegasi b (Dimidium)', tipo: 'Exoplaneta', subtipo: 'Júpiter quente',
    distanciaAnosLuz: 50, distanciaTexto: '≈ 50 anos-luz',
    diametroTexto: '≈ 1,2× Júpiter', cor1: '#ffd28a', cor2: '#c47a3c', forma: 'planeta',
    descricao: 'O primeiro exoplaneta confirmado orbitando uma estrela parecida com o Sol (1995) — rendeu o Nobel de Física de 2019. É um Júpiter quente colado na estrela, com ano de só 4,2 dias.',
    curiosidade: 'Quando foi descoberto, ninguém tinha um nome pra esse tipo de planeta: astrônomos criaram a categoria “Júpiter quente” por causa dele.',
    dados: [
      { rotulo: 'Descoberta', valor: '1995 (Mayor & Queloz — Nobel 2019)' },
      { rotulo: 'Ano', valor: '4,23 dias' },
      { rotulo: 'Temperatura', valor: '≈ 1.250 °C' },
      { rotulo: 'Estrela', valor: '51 Pegasi (tipo Sol)' },
    ],
  },
  {
    id: 'proxima-b', nome: 'Proxima Centauri b', tipo: 'Exoplaneta', subtipo: 'Rochoso (super-Terra)',
    distanciaAnosLuz: 4.246, distanciaTexto: '4,246 anos-luz — o exoplaneta mais próximo',
    diametroTexto: '≈ 1,1× a Terra (estimado)', cor1: '#8ad8ff', cor2: '#3c6ae8', forma: 'planeta',
    descricao: 'O exoplaneta mais próximo de nós, orbitando nossa estrela vizinha na zona habitável: um mundo rochoso com massa parecida com a da Terra e ano de 11,2 dias.',
    curiosidade: 'É o alvo nº 1 da iniciativa Breakthrough Starshot, que quer mandar micro-sondas a vela solar até lá — a 20% da velocidade da luz, em ~20 anos.',
    dados: [
      { rotulo: 'Descoberta', valor: '2016' },
      { rotulo: 'Massa mínima', valor: '≈ 1,07× a Terra' },
      { rotulo: 'Zona habitável', valor: 'Sim — água líquida é plausível na superfície' },
      { rotulo: 'Ano', valor: '11,2 dias' },
    ],
  },
  {
    id: 'trappist-1e', nome: 'TRAPPIST-1e', tipo: 'Exoplaneta', subtipo: 'Rochoso (tipo Terra)',
    distanciaAnosLuz: 39.5, distanciaTexto: '≈ 39,5 anos-luz',
    diametroTexto: '≈ 0,92× a Terra', cor1: '#7ae8c2', cor2: '#2a8a6a', forma: 'planeta',
    descricao: 'O planeta mais promissor do sistema TRAPPIST-1: rochoso, com tamanho e densidade parecidos com os da Terra, orbitando na zona habitável da sua anã vermelha ultra-fria.',
    curiosidade: 'Na TRAPPIST-1e, a estrela pareceria ~3× maior que o Sol no nosso céu — e os outros 6 planetas seriam visíveis a olho nu, cada um com fases como a nossa Lua.',
    dados: [
      { rotulo: 'Descoberta', valor: '2017 (anúncio completo do sistema)' },
      { rotulo: 'Ano', valor: '6,1 dias' },
      { rotulo: 'Zona habitável', valor: 'Sim — o “melhor candidato” do sistema' },
      { rotulo: 'Estrela', valor: 'TRAPPIST-1 (anã vermelha M8)' },
    ],
  },
  {
    id: 'kepler-186f', nome: 'Kepler-186f', tipo: 'Exoplaneta', subtipo: 'Rochoso (tipo Terra)',
    distanciaAnosLuz: 582, distanciaTexto: '≈ 582 anos-luz',
    diametroTexto: '≈ 1,17× a Terra', cor1: '#a8c8ff', cor2: '#5a7ad8', forma: 'planeta',
    descricao: 'O primeiro planeta de tamanho terrestre confirmado orbitando na zona habitável de outra estrela (2014), ao redor de uma anã vermelha bem menor e mais fria que o Sol.',
    curiosidade: 'Ao meio-dia em Kepler-186f, o Sol pareceria bem menor e bem mais avermelhado — a luz é só ~1/3 da que recebemos aqui, mas ainda permitiria fotossíntese.',
    dados: [
      { rotulo: 'Descoberta', valor: '2014 (telescópio Kepler)' },
      { rotulo: 'Ano', valor: '≈ 130 dias' },
      { rotulo: 'Zona habitável', valor: 'Sim (borda externa)' },
      { rotulo: 'Estrela', valor: 'Kepler-186 (anã vermelha)' },
    ],
  },
  {
    id: 'hd209458b', nome: 'HD 209458 b (Osíris)', tipo: 'Exoplaneta', subtipo: 'Júpiter quente evaporando',
    distanciaAnosLuz: 159, distanciaTexto: '≈ 159 anos-luz',
    diametroTexto: '≈ 1,4× Júpiter', cor1: '#ffb88a', cor2: '#d86a3c', forma: 'planeta',
    descricao: 'Um Júpiter quente tão perto da estrela que sua atmosfera escapa para o espaço, formando uma cauda de gás como a de um cometa — daí o apelido “Osíris”.',
    curiosidade: 'Foi o primeiro planeta em que astrônomos detectaram atmosfera fora do Sistema Solar (2001) e o primeiro com cauda de escape observada.',
    dados: [
      { rotulo: 'Descoberta', valor: '1999' },
      { rotulo: 'Ano', valor: '3,5 dias' },
      { rotulo: 'Temperatura', valor: '≈ 1.100 °C' },
      { rotulo: 'Atmosfera', valor: 'Escapando a ~10 milhões de kg/s' },
    ],
  },
  {
    id: 'kepler-16b', nome: 'Kepler-16b', tipo: 'Exoplaneta', subtipo: 'Circumbinário (“Tatooine”)',
    distanciaAnosLuz: 245, distanciaTexto: '≈ 245 anos-luz',
    diametroTexto: '≈ 0,75× Júpiter', cor1: '#ffe08a', cor2: '#c48a3c', forma: 'planeta',
    descricao: 'Um planeta com dois sóis no céu, orbitando um par de estrelas. O primeiro planeta circumbinário confirmado orbitando duas estrelas (2011) — Luke Skywalker aprovaria.',
    curiosidade: 'Em Kepler-16b, o pôr do Sol seria duplo: duas estrelas se pondo em ângulos ligeiramente diferentes — exatamente como em Tatooine, no episódio IV de Star Wars.',
    dados: [
      { rotulo: 'Descoberta', valor: '2011 (telescópio Kepler)' },
      { rotulo: 'Ano', valor: '≈ 229 dias' },
      { rotulo: 'Estrelas', valor: 'Par binário (K + M)' },
      { rotulo: 'Temperatura', valor: '≈ −100 °C a −73 °C' },
    ],
  },
]

/** Todos os objetos do céu profundo, por tipo. */
export const CEU_COMPLETO: ObjetoCeleste[] = [...GALAXIAS, ...ESTRELAS, ...NEBULOSAS, ...EXOPLANETAS]

/** Posição 0–1 numa escala logarítmica de distâncias (para o mapa de distâncias). */
export function posicaoEscalaLog(distanciaAnosLuz: number, minLy = 1e4, maxLy = 1.5e10): number {
  const d = Math.max(minLy, Math.min(maxLy, distanciaAnosLuz))
  return (Math.log10(d) - Math.log10(minLy)) / (Math.log10(maxLy) - Math.log10(minLy))
}
