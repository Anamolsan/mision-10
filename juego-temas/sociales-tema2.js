// =============================================================
//  SOCIALES · TEMA 2 · NECESITAMOS EL AGUA PARA VIVIR
//  3º de Primaria · Por partes
// =============================================================
TEMAS.push({
  id: 'sociales-t2',
  asignatura: 'Ciencias Sociales',
  titulo: 'Tema 2 · El agua',
  evaluacion: 1,
  emoji: '💧',
  color: '#2f8fd8',
  examen: '3ºA: viernes 4 dic · 3ºB: jueves 3 dic',
  fecha: '2026-12-04',

  // Lo que la profesora ha dicho que entra (se ve en la pantalla del tema)
  contenidosExamen: [
    ['Dónde hay agua en la Tierra', 1],
    ['Usos del agua salada', 1],
    ['Qué es un río y un afluente', 2],
    ['Qué es el cauce, el caudal y el curso de un río', 2],
    ['Usos del agua dulce', 2],
    ['Partes del curso de un río', 3],
    ['Cómo contaminamos el agua', 4],
    ['Acciones para cuidar el agua', 4],
    ['Lago, iceberg, ríos subterráneos y acuíferos', 4],
    ['Principales ríos de España en un mapa', 5],
    ['Algún río de Aragón', 5]
  ],

  // ---------------- MAPA DE ESPAÑA (longitud, latitud) ----------------
  mapa: {
    espana: [
      [-7.7,43.78],[-7.0,43.55],[-6.0,43.57],[-5.3,43.55],[-4.5,43.4],[-3.8,43.47],[-3.0,43.37],[-1.8,43.38],
      [-1.4,43.05],[-0.7,42.85],[0.0,42.7],[0.7,42.85],[1.5,42.45],[2.5,42.35],[3.2,42.43],
      [3.3,42.3],[3.15,41.85],[2.2,41.4],[1.0,41.05],[0.8,40.7],[0.0,40.0],[-0.3,39.45],[0.2,38.75],[-0.5,38.3],
      [-0.75,37.6],[-1.6,37.35],[-2.2,36.73],[-3.5,36.72],[-4.5,36.6],[-5.3,36.1],[-5.6,36.0],[-6.2,36.4],[-6.4,36.8],[-7.0,37.2],
      [-7.4,37.2],[-7.5,37.6],[-7.3,38.2],[-7.0,38.9],[-7.5,39.6],[-6.9,40.2],[-6.8,41.0],[-6.3,41.6],[-6.6,41.95],[-7.5,41.85],[-8.2,41.85],[-8.9,41.87],
      [-8.9,42.3],[-9.3,42.9],[-9.2,43.2],[-8.4,43.45]
    ],
    portugal: [
      [-7.4,37.2],[-7.5,37.6],[-7.3,38.2],[-7.0,38.9],[-7.5,39.6],[-6.9,40.2],[-6.8,41.0],[-6.3,41.6],[-6.6,41.95],[-7.5,41.85],[-8.2,41.85],[-8.9,41.87],
      [-8.8,41.0],[-8.9,40.2],[-9.4,39.4],[-9.5,38.8],[-9.0,38.6],[-8.8,38.5],[-8.8,37.95],[-8.9,37.0],[-8.0,37.0]
    ],
    francia: [[-1.8,43.38],[-1.4,43.05],[-0.7,42.85],[0.0,42.7],[0.7,42.85],[1.5,42.45],[2.5,42.35],[3.2,42.43],[3.1,43.1],[3.6,43.4],[4.6,43.4],[4.6,44.3],[-1.6,44.3]],
    islas: [
      [[2.35,39.55],[2.7,39.95],[3.15,39.95],[3.45,39.72],[3.25,39.35],[2.75,39.5]],
      [[3.82,40.0],[4.3,39.88],[4.25,39.8],[3.85,39.93]],
      [[1.2,38.95],[1.6,39.1],[1.55,38.85]]
    ],
    aragon: [[-0.75,42.85],[0.0,42.7],[0.7,42.8],[0.75,42.4],[0.4,41.75],[0.35,41.3],[0.2,40.75],[-0.3,40.15],[-0.85,39.9],[-1.5,40.15],[-1.75,40.6],[-2.15,41.05],[-1.95,41.6],[-1.45,41.95],[-1.2,42.4],[-1.0,42.65]],
    ciudades: [{ n: 'Zaragoza', p: [-0.88,41.65] }],
    rios: [
      { id:'mino', n:'Miño', v:'atl', p:[[-7.6,43.25],[-7.55,42.8],[-7.9,42.35],[-8.3,42.1],[-8.88,41.87]] },
      { id:'duero', n:'Duero', v:'atl', p:[[-2.85,41.95],[-2.45,41.75],[-3.2,41.6],[-3.7,41.65],[-4.7,41.55],[-5.4,41.5],[-5.75,41.5],[-6.3,41.3],[-6.8,41.05],[-7.6,41.15],[-8.65,41.14]] },
      { id:'tajo', n:'Tajo', v:'atl', p:[[-1.75,40.35],[-2.3,40.6],[-2.9,40.4],[-3.6,40.03],[-4.0,39.86],[-4.8,39.96],[-5.8,39.75],[-7.0,39.67],[-8.0,39.45],[-8.6,39.05],[-9.1,38.72]] },
      { id:'guadiana', n:'Guadiana', v:'atl', p:[[-2.8,39.0],[-3.4,39.15],[-3.95,39.0],[-4.8,39.05],[-5.6,38.95],[-6.35,38.92],[-6.97,38.85],[-7.25,38.4],[-7.45,37.9],[-7.42,37.2]] },
      { id:'guadalquivir', n:'Guadalquivir', v:'atl', p:[[-2.85,37.85],[-3.4,38.0],[-3.8,37.95],[-4.3,37.95],[-4.78,37.88],[-5.4,37.65],[-5.95,37.35],[-6.15,37.05],[-6.36,36.8]] },
      { id:'ebro', n:'Ebro', v:'med', p:[[-4.1,43.0],[-3.6,42.75],[-3.0,42.65],[-2.45,42.47],[-1.95,42.3],[-1.6,42.06],[-1.25,41.85],[-0.88,41.65],[-0.4,41.4],[0.0,41.25],[0.35,41.1],[0.52,40.82],[0.85,40.72]] },
      { id:'jucar', n:'Júcar', v:'med', p:[[-1.85,40.45],[-2.1,40.1],[-2.0,39.6],[-1.75,39.3],[-1.2,39.2],[-0.5,39.15],[-0.25,39.17]] },
      { id:'segura', n:'Segura', v:'med', p:[[-2.55,38.1],[-2.05,38.2],[-1.55,38.15],[-1.13,37.98],[-0.65,38.1]] },
      { id:'nalon', n:'Nalón', v:'can', p:[[-5.45,43.1],[-5.75,43.3],[-5.95,43.45],[-6.08,43.56]] },
      { id:'navia', n:'Navia', v:'can', p:[[-6.95,42.75],[-6.95,43.1],[-6.8,43.35],[-6.72,43.55]] },
      { id:'gallego', n:'Gállego', v:'ara', p:[[-0.35,42.75],[-0.4,42.3],[-0.7,41.95],[-0.88,41.66]] },
      { id:'cinca', n:'Cinca', v:'ara', p:[[0.1,42.7],[0.15,42.2],[0.15,41.8],[0.27,41.14]] },
      { id:'jalon', n:'Jalón', v:'ara', p:[[-2.45,41.15],[-1.95,41.3],[-1.64,41.35],[-1.3,41.55],[-1.15,41.78]] }
    ]
  },

  // ---------------- DIBUJO DEL RECORRIDO DE UN RÍO ----------------
  dibujos: {
    rio: {
      svg: `
<svg viewBox="0 0 600 380" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="380" fill="#bfe6ff"/>
  <path d="M0,140 L0,380 L600,380 L600,230 C480,200 300,170 0,140Z" fill="#9fd67a"/>
  <path d="M0,200 L70,40 L110,75 L160,18 L240,130 L300,175 L0,230Z" fill="#8c9aa3"/>
  <path d="M55,75 L70,40 L88,60 L80,72Z M140,45 L160,18 L182,50 L165,48 L152,58Z" fill="#fff"/>
  <path d="M0,215 L60,120 L120,150 L200,120 L270,180 L0,260Z" fill="#7cbf5a"/>
  <path d="M430,380 C490,340 540,322 600,300 L600,380Z" fill="#3a8ee6"/>
  <g fill="#e6c76a" opacity=".8"><rect x="300" y="250" width="40" height="22" transform="rotate(-8 320 260)"/><rect x="345" y="290" width="44" height="22" transform="rotate(-8 360 300)"/><rect x="250" y="270" width="38" height="20" transform="rotate(-8 270 280)"/></g>
  <g><rect x="470" y="235" width="14" height="12" fill="#fff"/><path d="M468,236 L477,228 L486,236Z" fill="#d9534f"/><rect x="490" y="245" width="14" height="12" fill="#fff"/><path d="M488,246 L497,238 L506,246Z" fill="#d9534f"/></g>
  <path d="M25,240 C80,228 150,212 246,193" fill="none" stroke="#3a8ee6" stroke-width="5" stroke-linecap="round"/>
  <path d="M95,55 C110,80 128,95 140,115 S175,160 200,174 M232,186 C265,203 285,215 300,215 C330,214 350,200 360,225 C372,258 402,272 412,246 C420,226 442,238 452,262 L470,285 C492,305 520,320 548,335" fill="none" stroke="#3a8ee6" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="216" cy="180" rx="26" ry="12" fill="#3a8ee6"/>
  <rect x="238" y="176" width="6" height="18" fill="#666"/>
  <path d="M520,360 L532,330 L536,360Z" fill="#fff"/>
</svg>`,
      puntos: {
        nacimiento:     { x: 95,  y: 55,  n: 'Nacimiento' },
        alto:           { x: 135, y: 112, n: 'Curso alto' },
        afluente:       { x: 85,  y: 226, n: 'Afluente' },
        embalse:        { x: 214, y: 158, n: 'Embalse' },
        medio:          { x: 300, y: 214, n: 'Curso medio' },
        meandro:        { x: 386, y: 262, n: 'Meandro' },
        bajo:           { x: 478, y: 292, n: 'Curso bajo' },
        desembocadura:  { x: 552, y: 340, n: 'Desembocadura' }
      }
    }
  },

  // =============================================================
  //  LOS 5 DÍAS
  // =============================================================
  dias: [
  // ------------------------------------------------ DÍA 1
  {
    titulo: 'El agua de la Tierra y el mar',
    emoji: '🌊',
    pasos: [
      { t:'learn', e:'🌍', h:'El planeta azul', x:'La Tierra se llama <b>el planeta azul</b> porque casi toda está cubierta de agua. Los <b>mares</b> y los <b>océanos</b> forman las <b>aguas marinas</b> y ocupan <b>tres cuartas partes</b> de la superficie de la Tierra.' },
      { t:'learn', e:'🧮', h:'¿Cuánta agua salada hay?', x:'Imagina que tienes <b>100 litros</b> de toda el agua de la Tierra.<br><b>97 litros</b> serían de <b>agua salada</b> 🌊 y solo <b>3 litros</b> de <b>agua dulce</b> 💧.<br>¡Casi toda el agua es salada!' },
      { t:'learn', e:'🗺️', h:'¿Dónde hay agua en la Tierra?', x:'🌊 <b>Agua salada</b>: en los <b>mares</b> y <b>océanos</b>.<br>💧 <b>Agua dulce</b>: en los <b>ríos</b>, arroyos, <b>lagos</b> y torrentes; en los <b>hielos</b> de los Polos y de las montañas; y <b>bajo tierra</b> (aguas subterráneas).' },
      { t:'learn', e:'🧂', h:'¿Cómo son las aguas marinas?', x:'Son <b>saladas</b> porque tienen muchos <b>minerales disueltos</b>.<br>Además, siempre están <b>en movimiento</b> por las <b>olas</b> y las <b>mareas</b>.' },
      { t:'learn', e:'🌬️', h:'Olas y mareas', x:'🌊 Las <b>olas</b> son movimientos del agua del mar producidos por el <b>viento</b>.<br>↕️ Las <b>mareas</b> son <b>subidas y bajadas</b> del nivel del mar. Hay <b>marea alta</b> y <b>marea baja</b>.' },
      { t:'learn', e:'🐬', h:'La vida marina', x:'En los mares viven muchos seres vivos: <b>peces</b>, <b>moluscos</b>, <b>corales</b> y <b>ballenas</b>.<br>En el fondo crecen <b>algas</b> y plantas como la <b>posidonia</b>.' },
      { t:'learn', e:'🚢', h:'Usos del agua salada', x:'Usamos el mar para:<br>🚢 <b>Transporte</b> (barcos)<br>🏖️ <b>Ocio</b> (playa, bañarnos)<br>🎣 <b>Pesca</b><br>Y del mar también sacamos <b>sal</b>, <b>petróleo</b>, <b>energía</b> y sustancias para hacer <b>medicamentos</b>.' },
      { t:'learn', e:'🐋', h:'¡Cuidado con el mar!', x:'Cada día tiramos al mar <b>miles de plásticos</b> y sustancias peligrosas que lo <b>contaminan</b> y hacen daño a los animales. Una ballena se puede comer los plásticos y enfermar.<br>¡Tenemos que <b>proteger</b> el mar!' },

      { t:'sort', q:'¿Agua salada o agua dulce? Toca la caja correcta.', cajas:['🌊 Agua salada','💧 Agua dulce'],
        items:[['Mar',0],['Río',1],['Océano',0],['Lago',1],['Iceberg',1],['Arroyo',1],['Hielo de las montañas',1],['Agua bajo tierra',1]],
        why:'Solo los mares y océanos son de agua salada. ¡Los icebergs son de agua dulce helada!' },
      { t:'quiz', q:'¿Qué parte de la superficie de la Tierra ocupan los mares y océanos?', o:['Tres cuartas partes','La mitad','Una cuarta parte'], a:0, why:'Las aguas marinas ocupan tres cuartas partes de la Tierra.' },
      { t:'quiz', q:'De cada 100 litros de agua de la Tierra, ¿cuántos son de agua dulce?', o:['Solo 3','50','97'], a:0, why:'97 litros son de agua salada y solo 3 de agua dulce.' },
      { t:'quiz', q:'¿Por qué es salada el agua del mar?', o:['Porque tiene muchos minerales disueltos','Porque los peces sueltan sal','Porque llueve agua salada'], a:0, why:'El agua del mar tiene muchos minerales disueltos.' },
      { t:'match', q:'Une cada palabra con lo que significa.', pares:[
        ['Olas','Movimientos del agua producidos por el viento'],
        ['Mareas','Subidas y bajadas del nivel del mar'],
        ['Aguas marinas','Los mares y los océanos'],
        ['Posidonia','Planta que crece en el fondo del mar']] },
      { t:'tf', q:'En la Tierra hay más agua dulce que agua salada.', a:false, why:'¡Al revés! Casi toda el agua (97 de cada 100 litros) es salada.' },
      { t:'quiz', q:'¿Cuál de estas cosas NO es un uso del agua del mar?', o:['Beberla del grifo','Pescar','Transportar cosas en barco','Bañarnos en la playa'], a:0, why:'El agua del mar es salada: no la bebemos. Del mar sacamos pesca, transporte, ocio, sal, petróleo, energía y medicamentos.' },
      { t:'quiz', q:'¿Qué obtenemos también del mar?', o:['Sal, petróleo y energía','Madera y papel','Lana y algodón'], a:0, why:'Del mar sacamos sal, petróleo, energía y sustancias para medicamentos.' },
      { t:'tf', q:'Tirar plásticos al mar lo contamina y hace daño a animales como las ballenas.', a:true, why:'Por eso tenemos que proteger el mar y su vida.' },
      { t:'say', q:'¿Dónde hay agua en la Tierra? Dilo en voz alta.', a:'Agua salada en los mares y océanos. Agua dulce en ríos, lagos, arroyos, en los hielos de los Polos y montañas, y bajo tierra (aguas subterráneas).' },
      { t:'say', q:'Di tres usos del agua salada.', a:'Transporte (barcos), ocio (playa), pesca. También sacamos sal, petróleo, energía y medicamentos.' },
      { t:'say', q:'¿Qué son las olas? ¿Y las mareas?', a:'Olas: movimientos del agua del mar producidos por el viento. Mareas: subidas y bajadas del nivel del mar.' }
    ]
  },

  // ------------------------------------------------ DÍA 2
  {
    titulo: 'Los ríos y el agua dulce',
    emoji: '🏞️',
    pasos: [
      { t:'learn', e:'🏔️', h:'Aguas continentales', x:'Sobre la tierra (los continentes) hay <b>agua dulce</b> en los <b>ríos</b>, <b>arroyos</b>, <b>lagos</b> y <b>torrentes</b>. Se llaman <b>aguas continentales</b>.' },
      { t:'learn', e:'🏞️', h:'¿Qué es un río?', x:'Un <b>río</b> es una <b>corriente de agua dulce</b> que corre <b>sin parar</b> por la superficie de la Tierra <b>hasta llegar al mar</b>.' },
      { t:'learn', e:'🔀', h:'¿Qué es un afluente?', x:'Algunos ríos no llegan al mar: desembocan <b>en otro río</b>.<br>Se llaman <b>afluentes</b>.<br>🧠 Truco: el afluente <b>"fluye a"</b> otro río.' },
      { t:'learn', e:'🛤️', h:'El cauce', x:'El <b>cauce</b> es el <b>terreno hundido</b> por el que corre el agua del río. Es como el "camino" del río.<br>Puede ser <b>muy ancho</b> (como el del río Amazonas) o <b>muy estrecho</b>.' },
      { t:'learn', e:'🪣', h:'El caudal', x:'El <b>caudal</b> es la <b>cantidad de agua</b> que lleva el río.<br>☀️ En <b>verano</b> llueve poco → el río lleva <b>menos caudal</b>.<br>🌸 En <b>primavera</b> llueve más y se derrite la nieve de las montañas → <b>más caudal</b>.<br>🧠 Truco: <b>caudal</b> = <b>cantidad</b> (las dos empiezan por <b>"ca"</b> y hablan de cuánta agua hay).' },
      { t:'learn', e:'🚤', h:'¿Cómo aprovechamos los ríos?', x:'🚤 <b>Transporte</b>: algunos ríos son <b>navegables</b>.<br>🧱 <b>Embalses</b>: se construyen para <b>almacenar agua</b> para las personas y para <b>regar los campos</b>.<br>🛶 <b>Ocio y deporte</b>: como el <b>piragüismo</b>.' },
      { t:'learn', e:'🦦', h:'Los ríos, fuente de vida', x:'En los ríos viven animales como la <b>trucha</b> y la <b>nutria</b>, y crecen plantas como los <b>juncos</b> y los <b>fresnos</b>.<br>Las orillas son muy fértiles: hay <b>campos de cultivo</b>.<br>¡No debemos ensuciar sus aguas ni sus orillas!' },
      { t:'learn', e:'🚿', h:'Usos del agua dulce', x:'Con el agua dulce:<br>🥛 <b>bebemos</b> y <b>cocinamos</b><br>🚿 nos <b>duchamos</b> y nos lavamos<br>🧺 lavamos la ropa y los platos<br>🌾 <b>regamos los campos</b><br>🐄 damos de beber a los animales<br>⚡ producimos <b>energía</b>' },

      { t:'match', q:'Une cada palabra con su significado.', pares:[
        ['Río','Corriente de agua dulce que llega hasta el mar'],
        ['Afluente','Río que desemboca en otro río'],
        ['Cauce','Terreno hundido por donde corre el río'],
        ['Caudal','Cantidad de agua que lleva el río']] },
      { t:'quiz', q:'¿En qué estación del año suelen llevar los ríos MÁS caudal?', o:['En primavera','En verano'], a:0, why:'En primavera llueve más y se derrite la nieve de las montañas.' },
      { t:'quiz', q:'Un río que no llega al mar, sino que desemboca en otro río, se llama...', o:['Afluente','Embalse','Arroyo'], a:0 },
      { t:'tf', q:'El cauce es la cantidad de agua que lleva el río.', a:false, why:'¡Cuidado! Eso es el CAUDAL. El cauce es el terreno por donde corre el agua.' },
      { t:'tf', q:'El agua de los ríos es agua dulce.', a:true, why:'Los ríos, lagos y arroyos son aguas continentales de agua dulce.' },
      { t:'quiz', q:'¿Para qué construimos los embalses?', o:['Para almacenar agua y regar los campos','Para que los peces duerman','Para hacer el río más salado'], a:0, why:'Los embalses almacenan agua para las personas y para regar.' },
      { t:'sort', q:'¿Usamos agua dulce o agua salada para...?', cajas:['💧 Agua dulce','🌊 Agua salada'],
        items:[['Beber',0],['Regar los campos',0],['Ducharnos',0],['Cocinar',0],['Sacar sal',1],['Pescar ballenas y atunes',1]] },
      { t:'quiz', q:'¿Qué animal vive en los ríos?', o:['La nutria','La ballena','El coral'], a:0, why:'En los ríos viven truchas y nutrias. Ballenas y corales viven en el mar.' },
      { t:'quiz', q:'¿Qué deporte se hace en algunos ríos?', o:['Piragüismo','Esquí','Baloncesto'], a:0 },
      { t:'say', q:'¿Qué es un río? ¿Y un afluente?', a:'Río: corriente de agua dulce que corre de forma continua por la superficie de la Tierra hasta llegar al mar. Afluente: río que desemboca en otro río.' },
      { t:'say', q:'¿Qué diferencia hay entre el cauce y el caudal?', a:'El cauce es el terreno hundido por el que corre el agua. El caudal es la cantidad de agua que lleva el río.' },
      { t:'say', q:'Di tres usos del agua dulce.', a:'Beber, cocinar, ducharnos/lavarnos, regar los campos, dar de beber a los animales, embalses, transporte por ríos, ocio (piragüismo)...' }
    ]
  },

  // ------------------------------------------------ DÍA 3
  {
    titulo: 'El recorrido de un río',
    emoji: '〰️',
    pasos: [
      { t:'learn', e:'🧭', h:'El curso de un río', x:'El <b>curso</b> es el <b>recorrido</b> que hace un río desde su <b>nacimiento</b> hasta su <b>desembocadura</b>.<br>Se divide en tres partes:<br>⛰️ <b>curso alto</b> · 🌾 <b>curso medio</b> · 🏖️ <b>curso bajo</b>' },
      { t:'learn', e:'⛰️', h:'Curso alto', x:'Va desde el <b>nacimiento</b> (en las <b>montañas</b>) hasta los terrenos llanos.<br>• Paisaje de <b>montaña</b><br>• Cauce <b>estrecho</b> y poco profundo<br>• Lleva <b>poca agua</b><br>• Corre <b>muy rápido</b> porque hay mucha <b>pendiente</b>' },
      { t:'learn', e:'🌾', h:'Curso medio', x:'El río llega a la <b>llanura</b>.<br>• Recibe muchos <b>afluentes</b><br>• Cauce <b>más ancho</b> y profundo<br>• Su <b>caudal aumenta</b><br>• El agua va <b>lenta</b><br>• Hace curvas que se llaman <b>meandros</b> 〰️' },
      { t:'learn', e:'🏖️', h:'Curso bajo', x:'Es el <b>último tramo</b>, cerca de la <b>costa</b>.<br>• Cauce <b>muy ancho</b> y profundo<br>• Caudal <b>abundante</b> (mucha agua)<br>• Casi no hay pendiente<br>• Termina en la <b>desembocadura</b>, donde el río vierte sus aguas <b>al mar</b>.' },
      { t:'learn', e:'🖼️', h:'Mira el dibujo', dibujo:'rio', x:'Fíjate dónde está cada parte del río. ¡Luego te lo preguntaré!' },
      { t:'learn', e:'🧩', h:'Cuenca y vertiente', x:'<b>Cuenca</b>: el terreno por el que corren un río y sus afluentes.<br><b>Vertiente</b>: todas las cuencas de los ríos que desembocan en el <b>mismo mar u océano</b>.' },

      { t:'order', q:'Ordena el recorrido del río, desde que nace hasta que llega al mar.', items:['Nacimiento','Curso alto','Curso medio','Curso bajo','Desembocadura'] },
      { t:'spot', q:'Toca en el dibujo:', dibujo:'rio', pide:['nacimiento','meandro','desembocadura','afluente','embalse'] },
      { t:'sort', q:'¿En qué curso del río pasa esto?', cajas:['⛰️ Alto','🌾 Medio','🏖️ Bajo'],
        items:[['Paisaje de montaña',0],['Cauce estrecho',0],['Corre muy rápido',0],['Paisaje de llanura',1],['Forma meandros',1],['Recibe muchos afluentes',1],['Está cerca de la costa',2],['Caudal abundante',2],['Llega al mar',2]] },
      { t:'quiz', q:'Las curvas que hace el río en el curso medio se llaman...', o:['Meandros','Mareas','Afluentes'], a:0 },
      { t:'quiz', q:'¿En qué curso corre el agua MÁS rápido?', o:['Curso alto','Curso medio','Curso bajo'], a:0, why:'En el curso alto hay mucha pendiente (cuesta abajo) y el agua corre muy rápido.' },
      { t:'quiz', q:'¿En qué curso lleva el río MÁS agua?', o:['Curso bajo','Curso alto'], a:0, why:'En el curso bajo el caudal es abundante porque ha recibido el agua de todos sus afluentes.' },
      { t:'tf', q:'En la desembocadura el río vierte sus aguas al mar.', a:true },
      { t:'tf', q:'El río nace en la playa.', a:false, why:'Los ríos nacen en las montañas y desembocan en el mar.' },
      { t:'spot', q:'Toca en el dibujo:', dibujo:'rio', pide:['alto','medio','bajo'] },
      { t:'match', q:'Une cada palabra con su significado.', pares:[
        ['Curso','Recorrido del río desde que nace hasta el mar'],
        ['Desembocadura','Lugar donde el río llega al mar'],
        ['Cuenca','Terreno por el que corren el río y sus afluentes'],
        ['Meandro','Curva que hace el río']] },
      { t:'say', q:'¿Qué es el curso de un río y en qué partes se divide?', a:'Es el recorrido del río desde su nacimiento hasta su desembocadura. Se divide en curso alto, curso medio y curso bajo.' },
      { t:'say', q:'Explica cómo es el curso alto de un río.', a:'Está en las montañas. El cauce es estrecho y poco profundo, lleva poca agua y corre muy rápido porque hay pendiente.' }
    ]
  },

  // ------------------------------------------------ DÍA 4
  {
    titulo: 'Otras aguas y cuidar el agua',
    emoji: '🧊',
    pasos: [
      { t:'learn', e:'🏝️', h:'Los lagos', x:'Un <b>lago</b> es una extensión de agua <b>rodeada de tierra por todas partes</b>.<br>Ocupan zonas hundidas que se llenan de agua.<br>Si es <b>pequeño</b>, se llama <b>laguna</b>.' },
      { t:'learn', e:'🧊', h:'Los hielos de la Tierra', x:'¡La <b>mayor parte del agua dulce</b> de la Tierra está en forma de <b>hielo</b>!<br>Está en los <b>Polos</b> (Norte y Sur) y en las <b>cumbres de las montañas</b>.<br>Cuando sube la temperatura, el hielo de las montañas se derrite y va a los ríos.' },
      { t:'learn', e:'🏔️', h:'Los icebergs', x:'Un <b>iceberg</b> es un <b>gran trozo de agua helada</b> que se desprende de los continentes y <b>flota en el mar</b>.<br>¡Ojo! Es de <b>agua dulce</b>, aunque flote en el mar.' },
      { t:'learn', e:'⬇️', h:'Las aguas subterráneas', x:'Parte del agua de la <b>lluvia</b> y de la <b>nieve</b> se <b>filtra por el terreno</b> y se guarda <b>bajo tierra</b>. Son las <b>aguas subterráneas</b>.<br>Las usamos para <b>beber</b> y <b>regar</b>. Salen por <b>manantiales</b> o se sacan con <b>pozos</b>.' },
      { t:'learn', e:'🧽', h:'Acuíferos y ríos subterráneos', x:'<b>Acuífero</b>: agua acumulada dentro de <b>rocas porosas</b>, que se empapan como una <b>esponja gigante</b>.<br><b>Río subterráneo</b>: corriente de agua que fluye por el <b>interior de cuevas</b>.' },
      { t:'learn', e:'🚰', h:'El viaje del agua hasta casa', x:'1️⃣ <b>Embalse</b>: se guarda el agua.<br>2️⃣ <b>Potabilizadora</b>: se limpia para poder beberla (agua <b>potable</b>).<br>3️⃣ <b>Tuberías</b>: llevan el agua a las casas.<br>4️⃣ <b>Alcantarillas</b>: recogen el agua sucia.<br>5️⃣ <b>Depuradora</b>: limpia el agua y la devuelve al río o al mar.' },
      { t:'learn', e:'🚯', h:'¿Cómo contaminamos el agua?', x:'• Tirando <b>plásticos</b> y basura al mar y a los ríos<br>• Echando <b>sustancias peligrosas</b> (de fábricas, aceite...)<br>• <b>Ensuciando las orillas</b> de los ríos<br>• Usando el <b>inodoro como papelera</b>' },
      { t:'learn', e:'💚', h:'¿Cómo cuidamos el agua?', x:'• <b>Ducharnos</b> en vez de bañarnos, y rápido<br>• <b>Cerrar el grifo</b> al lavarnos los dientes<br>• <b>Cerrar bien</b> los grifos<br>• No tirar basura al inodoro, a los ríos ni al mar<br>• Regar las plantas con el agua que sobra del vaso<br>¡Hay niños en el mundo que no tienen agua potable en casa!' },

      { t:'match', q:'Une cada palabra con su significado.', pares:[
        ['Lago','Agua rodeada de tierra por todas partes'],
        ['Iceberg','Gran trozo de hielo que flota en el mar'],
        ['Acuífero','Agua guardada en rocas porosas, como una esponja'],
        ['Río subterráneo','Corriente de agua por el interior de cuevas']] },
      { t:'quiz', q:'¿Dónde está la mayor parte del agua dulce de la Tierra?', o:['En forma de hielo','En los ríos','En los lagos'], a:0, why:'La mayor parte del agua dulce está helada, en los Polos y en las cumbres de las montañas.' },
      { t:'tf', q:'Los icebergs son de agua salada porque flotan en el mar.', a:false, why:'Los icebergs son de agua DULCE helada, aunque floten en el mar.' },
      { t:'quiz', q:'Un lago pequeño se llama...', o:['Laguna','Charco','Arroyo'], a:0 },
      { t:'quiz', q:'¿Cómo se forman las aguas subterráneas?', o:['El agua de lluvia y nieve se filtra por el terreno','El mar entra en las cuevas','Las hacen las personas con mangueras'], a:0 },
      { t:'order', q:'Ordena el viaje del agua hasta nuestra casa y de vuelta al río.', items:['Embalse','Potabilizadora','Tuberías','Alcantarillas','Depuradora'] },
      { t:'quiz', q:'¿Qué hace la potabilizadora?', o:['Limpia el agua para que podamos beberla','Recoge el agua sucia de las casas','Guarda el agua de los ríos'], a:0 },
      { t:'quiz', q:'¿Qué hace la depuradora?', o:['Limpia el agua usada y la devuelve al río o al mar','Hace que el agua sea salada','Lleva el agua por las tuberías'], a:0 },
      { t:'sort', q:'¿Cuida el agua o la malgasta/contamina?', cajas:['👍 Cuida el agua','👎 Malgasta o contamina'],
        items:[['Cerrar el grifo al lavarme los dientes',0],['Ducharme rápido',0],['Tirar plásticos a la playa',1],['Dejar el grifo abierto',1],['Usar el inodoro como papelera',1],['Regar plantas con el agua del vaso',0],['Tirar aceite al río',1],['Cerrar bien los grifos',0]] },
      { t:'say', q:'Di dos formas en las que contaminamos el agua.', a:'Tirando plásticos y basura al mar y a los ríos, echando sustancias peligrosas o aceite, ensuciando las orillas, usando el inodoro como papelera.' },
      { t:'say', q:'Di dos acciones para cuidar el agua.', a:'Ducharse en vez de bañarse, cerrar el grifo al lavarse los dientes, cerrar bien los grifos, no tirar basura al agua...' },
      { t:'say', q:'¿Qué es un acuífero? ¿Y un iceberg?', a:'Acuífero: acumulación de agua que se filtra por las rocas porosas, que se empapan como una esponja. Iceberg: gran trozo de agua helada que se desprende de los continentes y flota en el mar.' }
    ]
  },

  // ------------------------------------------------ DÍA 5
  {
    titulo: 'Los ríos de España y Aragón',
    emoji: '🇪🇸',
    repasoFinal: 10,
    pasos: [
      { t:'learn', e:'🧭', h:'Las tres vertientes', x:'Los ríos de España desembocan en <b>tres</b> sitios. Por eso hay <b>tres vertientes</b>:<br>🟧 <b>Atlántica</b> (océano Atlántico)<br>🟪 <b>Mediterránea</b> (mar Mediterráneo)<br>🟩 <b>Cantábrica</b> (mar Cantábrico)' },
      { t:'learn', e:'🟧', h:'Vertiente atlántica', mapa:'atl', x:'De arriba a abajo: <b>Miño, Duero, Tajo, Guadiana y Guadalquivir</b>. Son ríos <b>largos</b>.<br>🧠 Truco: <b>"Mi Duende Tiene Gafas Grandes"</b> (<b>Mi</b>ño, <b>Du</b>ero, <b>T</b>ajo, <b>G</b>uadiana, <b>G</b>uadalquivir).' },
      { t:'learn', e:'🟪', h:'Vertiente mediterránea', mapa:'med', x:'<b>Ebro, Júcar y Segura</b>.<br>El <b>Ebro</b> es el río <b>más caudaloso</b> de España.<br>🧠 Truco: <b>"El Jamón Sabroso"</b> (<b>E</b>bro, <b>J</b>úcar, <b>S</b>egura).' },
      { t:'learn', e:'🟩', h:'Vertiente cantábrica', mapa:'can', x:'<b>Nalón y Navia</b>. Son ríos <b>cortos</b>, porque las montañas están muy cerca del mar.<br>🧠 Truco: los dos empiezan por <b>"Na"</b>: <b>Na</b>lón y <b>Na</b>via... ¡y <b>na</b>dan hacia el norte!' },
      { t:'learn', e:'🦁', h:'Los ríos de Aragón', mapa:'ara', x:'¡El río <b>Ebro</b> atraviesa <b>Aragón</b> y pasa por <b>Zaragoza</b>!<br>Otros ríos de Aragón son el <b>Gállego</b>, el <b>Cinca</b> y el <b>Jalón</b>, que son <b>afluentes del Ebro</b>.' },

      { t:'coloca', q:'🗺️ Coloca los ríos de la vertiente atlántica: toca un nombre y después toca su río.', rios:['mino','duero','tajo','guadiana','guadalquivir'] },
      { t:'map', q:'Toca en el mapa el río:', pide:['ebro','tajo','guadalquivir','duero'] },
      { t:'sort', q:'¿En qué vertiente desemboca cada río?', cajas:['🟧 Atlántica','🟪 Mediterránea','🟩 Cantábrica'],
        items:[['Miño',0],['Duero',0],['Tajo',0],['Guadiana',0],['Guadalquivir',0],['Ebro',1],['Júcar',1],['Segura',1],['Nalón',2],['Navia',2]] },
      { t:'quiz', q:'¿Qué gran río pasa por Zaragoza?', o:['El Ebro','El Tajo','El Duero'], a:0 },
      { t:'quiz', q:'¿Dónde desemboca el río Ebro?', o:['En el mar Mediterráneo','En el océano Atlántico','En el mar Cantábrico'], a:0 },
      { t:'map', q:'Toca en el mapa el río:', pide:['mino','guadiana','jucar','segura'] },
      { t:'coloca', q:'🗺️ Coloca los ríos del Mediterráneo y del Cantábrico: toca un nombre y después su río.', rios:['ebro','jucar','segura','nalon','navia'] },
      { t:'tf', q:'El río Tajo desemboca en el mar Mediterráneo.', a:false, why:'El Tajo es de la vertiente atlántica: desemboca en el océano Atlántico (en Lisboa, Portugal).' },
      { t:'quiz', q:'¿Cuál de estos es un río de Aragón?', o:['El Gállego','El Nalón','El Guadalquivir'], a:0, why:'El Gállego, el Cinca y el Jalón son ríos de Aragón, afluentes del Ebro.' },
      { t:'map', q:'Toca en el mapa el río:', pide:['nalon','navia','ebro'] },
      { t:'map', q:'Ríos de Aragón. Toca el río:', pide:['ebro','gallego','cinca','jalon'], ara:true },
      { t:'coloca', q:'🦁 Ríos de Aragón: coloca cada nombre en su río.', rios:['ebro','gallego','cinca','jalon'], ara:true },
      { t:'quiz', q:'¿De qué río son afluentes el Gállego, el Cinca y el Jalón?', o:['Del Ebro','Del Tajo','Del Duero'], a:0 },
      { t:'map', q:'🏆 ¡Reto de los 10 ríos! Toca el río:', pide:['mino','duero','tajo','guadiana','guadalquivir','ebro','jucar','segura','nalon','navia'] },
      { t:'coloca', q:'🏆 ¡Gran reto! Coloca los 10 ríos de España en el mapa.', rios:['mino','duero','tajo','guadiana','guadalquivir','ebro','jucar','segura','nalon','navia'] },
      { t:'quiz', q:'¿Por qué los ríos de la vertiente cantábrica son cortos?', o:['Porque las montañas están muy cerca del mar','Porque llueve muy poco','Porque son afluentes'], a:0 },
      { t:'say', q:'Di los ríos de la vertiente atlántica (Mi Duende Tiene Gafas Grandes).', a:'Miño, Duero, Tajo, Guadiana y Guadalquivir.' },
      { t:'say', q:'Di un río de Aragón.', a:'El Ebro (pasa por Zaragoza). También el Gállego, el Cinca y el Jalón.' }
    ]
  }
  ]
});
