// =============================================================
//  CIENCIAS NATURALES · TEMA 2 · LOS ANIMALES
//  3º de Primaria · Por partes
// =============================================================
TEMAS.push({
  id: 'naturales-t2',
  asignatura: 'Ciencias Naturales',
  titulo: 'Tema 2 · Los animales',
  evaluacion: 1,
  emoji: '🐞',
  color: '#3aa34a',
  examen: 'jueves 10 de diciembre',
  fecha: '2026-12-10',

  contenidosExamen: [
    ['Las funciones vitales de los animales', 1],
    ['Definición de animales vertebrados e invertebrados', 2],
    ['Los seis grupos de invertebrados y sus características', 3],
    ['Los moluscos: características y grupos', 4],
    ['Los insectos: características y grupos', 5]
  ],

  dibujos: {
    raton: {
      svg: `
<svg viewBox="0 0 600 380" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="380" fill="#eaf7e1"/>
  <rect y="310" width="600" height="70" fill="#b9dd9a"/>
  <path d="M420,215 C480,240 520,120 585,140" fill="none" stroke="#d98c8c" stroke-width="9" stroke-linecap="round"/>
  <rect x="205" y="255" width="22" height="50" rx="10" fill="#9a6a45"/><rect x="250" y="262" width="22" height="46" rx="10" fill="#9a6a45"/>
  <rect x="350" y="258" width="24" height="50" rx="10" fill="#9a6a45"/><rect x="392" y="250" width="24" height="54" rx="10" fill="#9a6a45"/>
  <ellipse cx="315" cy="210" rx="125" ry="78" fill="#b07a50"/>
  <circle cx="165" cy="185" r="62" fill="#b07a50"/>
  <circle cx="170" cy="120" r="32" fill="#b07a50"/><circle cx="170" cy="120" r="20" fill="#e9a3a3"/>
  <circle cx="140" cy="172" r="9" fill="#1d3346"/><circle cx="143" cy="169" r="3" fill="#fff"/>
  <circle cx="104" cy="200" r="9" fill="#e07b7b"/>
  <path d="M100,206 L60,198 M100,210 L58,215 M102,214 L64,230" stroke="#444" stroke-width="2"/>
</svg>`,
      puntos: {
        cabeza:       { x: 170, y: 195, n: 'Cabeza' },
        tronco:       { x: 320, y: 200, n: 'Tronco' },
        cola:         { x: 525, y: 160, n: 'Cola' },
        extremidades: { x: 262, y: 290, n: 'Extremidades' }
      }
    },
    insecto: {
      svg: `
<svg viewBox="0 0 600 380" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="380" fill="#fff6d9"/>
  <g stroke="#3a2a10" stroke-width="6" fill="none" stroke-linecap="round">
    <path d="M235,220 L205,280 L180,320"/><path d="M262,228 L262,290 L250,335"/><path d="M290,222 L325,285 L345,325"/>
    <path d="M235,165 L200,120 L170,95" opacity=".45"/><path d="M262,160 L268,110 L258,75" opacity=".45"/><path d="M290,165 L330,120 L355,95" opacity=".45"/>
    <path d="M150,165 C130,120 110,95 85,80"/><path d="M162,160 C155,115 150,90 135,62"/>
  </g>
  <ellipse cx="330" cy="105" rx="110" ry="34" fill="#cfe9ff" stroke="#7aa8c9" stroke-width="3" opacity=".85" transform="rotate(-18 330 105)"/>
  <ellipse cx="350" cy="140" rx="95" ry="26" fill="#cfe9ff" stroke="#7aa8c9" stroke-width="3" opacity=".85" transform="rotate(-6 350 140)"/>
  <ellipse cx="420" cy="200" rx="105" ry="55" fill="#f7c600" stroke="#3a2a10" stroke-width="4"/>
  <path d="M360,152 C370,190 370,215 360,250 M405,147 C418,190 418,215 405,253 M450,150 C462,190 462,215 450,250 M492,162 C500,190 500,215 492,240" stroke="#2b2116" stroke-width="16" fill="none"/>
  <ellipse cx="265" cy="193" rx="55" ry="44" fill="#2b2116"/>
  <circle cx="172" cy="190" r="40" fill="#f7c600" stroke="#3a2a10" stroke-width="4"/>
  <ellipse cx="160" cy="180" rx="16" ry="22" fill="#2b2116"/>
</svg>`,
      puntos: {
        cabeza:   { x: 185, y: 205, n: 'Cabeza' },
        torax:    { x: 265, y: 193, n: 'Tórax' },
        abdomen:  { x: 430, y: 200, n: 'Abdomen' },
        antenas:  { x: 100, y: 88,  n: 'Antenas' },
        patas:    { x: 325, y: 290, n: 'Patas' },
        alas:     { x: 390, y: 80,  n: 'Alas' }
      }
    }
  },

  dias: [
  // ------------------------------------------------ DÍA 1
  {
    titulo: 'Las funciones vitales',
    emoji: '🦊',
    pasos: [
      { t:'learn', e:'🔄', h:'Las funciones vitales', x:'Todos los animales hacen tres <b>funciones vitales</b>:<br>🍎 <b>Nutrición</b><br>👀 <b>Relación</b><br>🥚 <b>Reproducción</b><br>🧠 Truco: <b>"N-R-R"</b> → "<b>N</b>unca <b>R</b>ompas <b>R</b>anas".' },
      { t:'learn', e:'🍎', h:'La nutrición', x:'Con la <b>nutrición</b> los animales consiguen la <b>energía</b> y las sustancias que necesitan para vivir.<br>El primer paso es <b>tomar alimentos</b>.' },
      { t:'learn', e:'🥕', h:'Según lo que comen', x:'🐛 <b>Herbívoros</b>: comen <b>plantas</b> (oruga, vaca, conejo).<br>🦈 <b>Carnívoros</b>: comen <b>otros animales</b> (tiburón, león).<br>🦊 <b>Omnívoros</b>: comen <b>de todo</b>, plantas y animales (zorro, oso... ¡y las personas!).' },
      { t:'learn', e:'🫁', h:'La respiración', x:'Los animales necesitan <b>oxígeno</b>, un gas que está en el aire y en el agua.<br>🐭 Unos lo toman del <b>aire</b> con los <b>pulmones</b> (dentro del cuerpo).<br>🐟 Otros lo toman del <b>agua</b> con las <b>branquias</b> (unas láminas que tocan el agua).' },
      { t:'learn', e:'👀', h:'La relación', x:'Los animales reciben información de lo que pasa a su alrededor con los <b>órganos de los sentidos</b>.<br>El <b>cerebro</b> recibe esa información y da una <b>respuesta</b>.<br>🦌 Si una gacela ve un guepardo, su cerebro le dice: ¡<b>huye</b>!' },
      { t:'learn', e:'🥚', h:'La reproducción', x:'Con la <b>reproducción</b> los animales tienen <b>crías</b> parecidas a ellos. En la mayoría intervienen una <b>hembra</b> y un <b>macho</b>.<br>🥚 <b>Ovíparos</b>: ponen <b>huevos</b> y de ellos nacen las crías (aves, peces...).<br>🐻 <b>Vivíparos</b>: las crías crecen en el <b>vientre de la madre</b> y nacen de ella (mamíferos).' },

      { t:'order', q:'Toca las tres funciones vitales en el orden del libro.', items:['Nutrición','Relación','Reproducción'] },
      { t:'sort', q:'¿Herbívoro, carnívoro u omnívoro?', cajas:['🌿 Herbívoro','🥩 Carnívoro','🍽️ Omnívoro'],
        items:[['Oruga',0],['Vaca',0],['Conejo',0],['Tiburón',1],['León',1],['Águila',1],['Zorro',2],['Oso',2],['Persona',2]] },
      { t:'match', q:'Une cada palabra con su significado.', pares:[
        ['Herbívoros','Comen plantas'],['Carnívoros','Comen otros animales'],['Omnívoros','Comen plantas y animales'],['Oxígeno','Gas que necesitan para respirar']] },
      { t:'quiz', q:'¿Con qué respiran los peces?', o:['Con branquias','Con pulmones','Con la piel'], a:0, why:'Los peces toman el oxígeno del agua con las branquias.' },
      { t:'quiz', q:'¿Con qué respira un ratón?', o:['Con pulmones','Con branquias'], a:0, why:'El ratón toma el oxígeno del aire con los pulmones.' },
      { t:'quiz', q:'¿Qué función vital hace la gacela cuando ve al guepardo y huye?', o:['Relación','Nutrición','Reproducción'], a:0, why:'Recibe información con los sentidos, el cerebro la interpreta y responde: ¡huir!' },
      { t:'sort', q:'Clasifica: ¿ovíparo o vivíparo?', cajas:['🥚 Ovíparo','🤰 Vivíparo'],
        items:[['Avestruz',0],['Tigre',1],['Caballo',1],['Merluza',0],['Mariquita',0],['Paloma',0],['Buitre',0],['Ciervo',1]] },
      { t:'tf', q:'Los animales vivíparos ponen huevos.', a:false, why:'Los que ponen huevos son los OVÍPAROS. Las crías de los vivíparos crecen en el vientre de la madre.' },
      { t:'tf', q:'Las personas somos omnívoras.', a:true, why:'Comemos alimentos de origen vegetal y animal.' },
      { t:'say', q:'¿Cuáles son las tres funciones vitales?', a:'Nutrición, relación y reproducción.' },
      { t:'say', q:'¿Qué diferencia hay entre un animal ovíparo y uno vivíparo? Pon un ejemplo de cada.', a:'Los ovíparos ponen huevos y de ellos nacen las crías (gallina, pez). Los vivíparos: las crías crecen en el vientre de la madre y nacen de ella (perro, caballo).' }
    ]
  },

  // ------------------------------------------------ DÍA 2
  {
    titulo: 'Los vertebrados',
    emoji: '🦎',
    pasos: [
      { t:'learn', e:'🦴', h:'¿Qué son los vertebrados?', x:'Los <b>vertebrados</b> tienen un <b>esqueleto interno de huesos</b> con una <b>columna vertebral</b>.<br>Por ejemplo: gatos, conejos, delfines, palomas, gallinas, lagartijas, cocodrilos, ranas, sardinas, tiburones...' },
      { t:'learn', e:'🐭', h:'Las partes de su cuerpo', dibujo:'raton', x:'🧠 <b>Cabeza</b>: tiene la boca y muchos órganos de los sentidos. Dentro está el <b>cráneo</b>.<br>💪 <b>Tronco</b>: lo recorre la <b>columna vertebral</b>. De él salen las <b>extremidades</b> (patas, aletas o alas).<br>〰️ <b>Cola</b>: también la recorre la columna vertebral.' },
      { t:'learn', e:'🧥', h:'¿Cómo es su piel?', x:'Algunos tienen la <b>piel desnuda</b> (como la rana).<br>Otros la tienen cubierta de <b>pelos</b>, <b>plumas</b> o <b>escamas</b>.' },
      { t:'learn', e:'🖐️', h:'Los 5 grupos de vertebrados', x:'🐟 <b>Peces</b>: escamas, aletas, respiran con branquias.<br>🐸 <b>Anfibios</b>: piel desnuda (rana, sapo).<br>🦎 <b>Reptiles</b>: escamas (lagarto, cocodrilo, serpiente).<br>🐦 <b>Aves</b>: plumas, pico y alas.<br>🐻 <b>Mamíferos</b>: pelo, y son vivíparos.<br>🧠 Truco: <b>"Pepe Anda Rápido A Madrid"</b> (Peces, Anfibios, Reptiles, Aves, Mamíferos).' },
      { t:'learn', e:'🐌', h:'¿Y los invertebrados?', x:'Los <b>invertebrados</b> <b>no tienen esqueleto de huesos</b> (no tienen columna vertebral).<br>Son muy distintos entre sí, pero todos son <b>ovíparos</b>.<br>¡Los estudiamos en la siguiente parte!' },

      { t:'spot', q:'Toca en el ratón:', dibujo:'raton', pide:['cabeza','tronco','cola','extremidades'] },
      { t:'quiz', q:'¿Qué tienen todos los animales vertebrados?', o:['Un esqueleto de huesos con columna vertebral','Una concha','Seis patas'], a:0 },
      { t:'quiz', q:'¿En qué parte del cuerpo está el cráneo?', o:['En la cabeza','En el tronco','En la cola'], a:0 },
      { t:'quiz', q:'¿De qué parte del cuerpo salen las extremidades?', o:['Del tronco','De la cabeza','De la cola'], a:0, why:'Del tronco salen las extremidades: patas, aletas o alas.' },
      { t:'sort', q:'¿A qué grupo de vertebrados pertenece?', cajas:['🐟 Peces','🐸 Anfibios','🦎 Reptiles','🐦 Aves','🐻 Mamíferos'],
        items:[['Sardina',0],['Tiburón',0],['Rana',1],['Sapo',1],['Lagartija',2],['Cocodrilo',2],['Paloma',3],['Gallina',3],['Gato',4],['Delfín',4],['Conejo',4]],
        why:'¡Ojo! El delfín parece un pez, pero es un mamífero.' },
      { t:'match', q:'Une cada grupo con cómo es su piel.', pares:[
        ['Aves','Plumas'],['Mamíferos','Pelo'],['Anfibios','Piel desnuda'],['Reptiles','Escamas']] },
      { t:'tf', q:'Los invertebrados tienen columna vertebral.', a:false, why:'Los INvertebrados NO tienen esqueleto de huesos ni columna vertebral.' },
      { t:'tf', q:'El delfín es un mamífero.', a:true, why:'Aunque vive en el mar, es un mamífero: tiene crías vivíparas y respira con pulmones.' },
      { t:'say', q:'Di los cinco grupos de vertebrados (Pepe Anda Rápido A Madrid).', a:'Peces, anfibios, reptiles, aves y mamíferos.' },
      { t:'say', q:'¿En qué tres partes se divide el cuerpo de los vertebrados?', a:'Cabeza, tronco y cola. Del tronco salen las extremidades.' }
    ]
  },

  // ------------------------------------------------ DÍA 3
  {
    titulo: 'Los invertebrados',
    emoji: '🐚',
    pasos: [
      { t:'learn', e:'🐚', h:'Los invertebrados', x:'Hay muchos grupos de invertebrados, muy distintos entre sí.<br>Solo tienen dos cosas en común:<br>❌🦴 <b>No tienen esqueleto de huesos</b><br>🥚 Son <b>ovíparos</b>.' },
      { t:'learn', e:'🧽', h:'Esponjas y medusas', x:'🧽 <b>Esponjas</b>: son <b>acuáticas</b>, tienen forma de <b>saco</b> (cuerpo irregular), <b>no se mueven</b>: viven <b>pegadas a las rocas</b> del fondo del mar.<br>🎐 <b>Medusas</b>: son <b>acuáticas</b>, su cuerpo es <b>gelatinoso</b> con forma de <b>paraguas</b> y tienen <b>tentáculos con aguijones venenosos</b> que pican.' },
      { t:'learn', e:'🐛', h:'Gusanos y moluscos', x:'🐛 <b>Gusanos</b>: los hay <b>acuáticos y terrestres</b>. Son <b>alargados</b> y <b>no tienen patas</b>.<br>🐌 <b>Moluscos</b>: la mayoría son <b>acuáticos</b>. Su cuerpo es <b>blando</b> y muchos están protegidos por <b>una o dos conchas</b>.' },
      { t:'learn', e:'🐞', h:'Artrópodos y equinodermos', x:'🐞 <b>Artrópodos</b>: la mayoría son <b>terrestres</b>. Tienen una <b>cubierta dura articulada</b> (caparazón) y <b>patas articuladas</b>; algunos tienen <b>alas y antenas</b>. El grupo más abundante son los <b>insectos</b>.<br>⭐ <b>Equinodermos</b>: son <b>acuáticos</b>, muchos tienen <b>espinas</b> y tienen <b>placas duras bajo la piel</b> formando un esqueleto (estrella de mar, erizo).' },
      { t:'learn', e:'🧠', h:'Truco para recordarlos', x:'Los 6 grupos de invertebrados:<br><b>E</b>sponjas · <b>M</b>edusas · <b>G</b>usanos · <b>M</b>oluscos · <b>A</b>rtrópodos · <b>E</b>quinodermos<br>🧠 <b>"Esa Mona Gorda Mira A Elena"</b>' },

      { t:'match', q:'Une cada invertebrado con cómo es.', pares:[
        ['Esponjas','Cuerpo irregular, fijas en el fondo del mar'],
        ['Medusas','Forma de paraguas, sus tentáculos pican'],
        ['Gusanos','Cuerpo alargado y sin patas'],
        ['Moluscos','Cuerpo blando, casi siempre con concha'],
        ['Artrópodos','Caparazón duro'],
        ['Equinodermos','Placas duras bajo la piel y espinas']] },
      { t:'sort', q:'¿Vertebrado o invertebrado?', cajas:['🦴 Vertebrado','🐌 Invertebrado'],
        items:[['Caracol',1],['Perro',0],['Mariquita',1],['Sardina',0],['Medusa',1],['Estrella de mar',1],['Rana',0],['Lombriz',1],['Paloma',0],['Araña',1]] },
      { t:'quiz', q:'¿Qué tienen en común todos los invertebrados?', o:['No tienen esqueleto de huesos y son ovíparos','Todos tienen concha','Todos viven en el mar'], a:0 },
      { t:'quiz', q:'¿A qué grupo pertenece la estrella de mar?', o:['Equinodermos','Moluscos','Medusas'], a:0, why:'Tiene placas duras bajo la piel y espinas: es un equinodermo.' },
      { t:'quiz', q:'¿A qué grupo pertenece la araña?', o:['Artrópodos','Gusanos','Esponjas'], a:0, why:'La araña tiene caparazón duro y patas con articulaciones: es un artrópodo.' },
      { t:'quiz', q:'¿Cuál es el grupo de artrópodos más abundante?', o:['Los insectos','Las arañas','Los cangrejos'], a:0 },
      { t:'tf', q:'Las esponjas nadan por el mar.', a:false, why:'Las esponjas no se mueven: están fijas sobre el fondo del mar.' },
      { t:'tf', q:'Los gusanos no tienen patas.', a:true },
      { t:'quiz', q:'¿Qué invertebrados tienen tentáculos con aguijones venenosos?', o:['Las medusas','Las esponjas','Los gusanos'], a:0 },
      { t:'sort', q:'¿Acuáticos o la mayoría terrestres?', cajas:['🌊 Acuáticos','🌱 La mayoría terrestres'], items:[['Esponjas',0],['Medusas',0],['Equinodermos',0],['Artrópodos',1]] },
      { t:'say', q:'¿Qué es un animal vertebrado? ¿Y uno invertebrado?', a:'Vertebrado: tiene un esqueleto interno de huesos con columna vertebral. Invertebrado: no tiene esqueleto formado por huesos.' },
      { t:'say', q:'Di los 6 grupos de invertebrados (Esa Mona Gorda Mira A Elena).', a:'Esponjas, medusas, gusanos, moluscos, artrópodos y equinodermos.' },
      { t:'say', q:'Haz una frase con: equinodermos – placas – espinas.', a:'Por ejemplo: Los equinodermos tienen un esqueleto de placas duras bajo la piel y suelen tener espinas.' },
      { t:'say', q:'Haz una frase con: esponjas – irregular – fijas.', a:'Por ejemplo: Las esponjas tienen un cuerpo irregular y están fijas sobre el fondo del mar.' }
    ]
  },

  // ------------------------------------------------ DÍA 4
  {
    titulo: 'Los moluscos',
    emoji: '🐙',
    pasos: [
      { t:'learn', e:'🐚', h:'¿Cómo son los moluscos?', x:'Todos son invertebrados de <b>cuerpo blando</b>.<br>🦪 La mayoría tienen <b>una o dos conchas</b> que protegen su cuerpo (almeja).<br>🦑 Algunos tienen una <b>concha interna</b> (sepia).<br>🐙 Otros tienen <b>tentáculos</b> (pulpo).' },
      { t:'learn', e:'🌊', h:'¿Dónde viven?', x:'Muchos viven <b>en el agua</b>:<br>💧 de agua <b>dulce</b>, como la almeja de río.<br>🌊 de agua <b>salada</b>, como el mejillón.<br>🌱 Otros viven <b>en la tierra</b>, como muchos caracoles.' },
      { t:'learn', e:'🥚', h:'¿Cómo se reproducen?', x:'Son <b>ovíparos</b>.<br>• En algunos, del huevo sale una cría <b>parecida al adulto</b>.<br>• En la mayoría, las crías son <b>muy diferentes</b> del adulto y se llaman <b>larvas</b>.' },
      { t:'learn', e:'🦪', h:'Bivalvos', x:'Tienen el cuerpo protegido por <b>dos conchas</b> ("bi" = dos).<br>Todos son <b>acuáticos</b>; casi todos viven en el mar.<br>Ejemplos: <b>mejillones, almejas, ostras, coquinas, vieiras</b>.' },
      { t:'learn', e:'🐌', h:'Gasterópodos', x:'Casi todos tienen <b>una concha enrollada en espiral</b>.<br>Algunos, como las <b>babosas</b>, <b>no tienen concha</b>.<br>Pueden ser <b>terrestres</b> (caracol) o <b>acuáticos</b> (caracol marino).' },
      { t:'learn', e:'🐙', h:'Cefalópodos', x:'Son todos <b>marinos</b> y tienen <b>tentáculos con ventosas</b> para capturar su comida.<br>El <b>calamar</b> y la <b>sepia</b> tienen una <b>concha interna</b>. ¡El <b>pulpo no</b> tiene!' },

      { t:'sort', q:'¿A qué grupo de moluscos pertenece?', cajas:['🦪 Bivalvos','🐌 Gasterópodos','🐙 Cefalópodos'],
        items:[['Mejillón',0],['Almeja',0],['Ostra',0],['Vieira',0],['Caracol',1],['Babosa',1],['Caracol marino',1],['Pulpo',2],['Calamar',2],['Sepia',2]] },
      { t:'match', q:'Une cada grupo con cómo es.', pares:[
        ['Bivalvos','Dos conchas y viven en el agua'],
        ['Gasterópodos','Una concha en espiral (o ninguna)'],
        ['Cefalópodos','Tentáculos con ventosas, viven en el mar']] },
      { t:'quiz', q:'¿Cómo es el cuerpo de todos los moluscos?', o:['Blando','Duro como una armadura','Con huesos'], a:0 },
      { t:'quiz', q:'¿Qué molusco NO tiene concha?', o:['La babosa','El caracol','El mejillón'], a:0 },
      { t:'quiz', q:'¿Qué cefalópodo NO tiene concha interna?', o:['El pulpo','El calamar','La sepia'], a:0 },
      { t:'quiz', q:'Las crías de molusco que son muy diferentes del adulto se llaman...', o:['Larvas','Orugas','Renacuajos'], a:0 },
      { t:'tf', q:'Todos los moluscos viven en el mar.', a:false, why:'Hay moluscos de agua dulce (almeja de río), de agua salada (mejillón) y de tierra (caracol).' },
      { t:'tf', q:'Los moluscos son ovíparos.', a:true },
      { t:'say', q:'Haz una frase con: moluscos – blando – concha.', a:'Por ejemplo: Los moluscos tienen el cuerpo blando y la mayoría está protegido por una concha.' },
      { t:'say', q:'Di los tres grupos de moluscos y un ejemplo de cada uno.', a:'Bivalvos (mejillón, almeja), gasterópodos (caracol, babosa) y cefalópodos (pulpo, calamar, sepia).' }
    ]
  },

  // ------------------------------------------------ DÍA 5
  {
    titulo: 'Los insectos y artrópodos',
    emoji: '🦋',
    repasoFinal: 10,
    pasos: [
      { t:'learn', e:'🐝', h:'¿Cómo son los insectos?', dibujo:'insecto', x:'Su cuerpo tiene <b>tres partes</b>: <b>cabeza</b>, <b>tórax</b> y <b>abdomen</b>.<br>Tienen <b>2 antenas</b> y <b>6 patas</b>.<br>Muchos tienen además <b>2 o 4 alas</b>.' },
      { t:'learn', e:'🦋', h:'Grupos de insectos', x:'🦋 <b>Mariposas</b>: cuatro alas <b>iguales</b> para volar.<br>🦟 <b>Moscas y mosquitos</b>: cuatro alas, <b>dos para volar</b> y dos para el <b>equilibrio</b>.<br>🐞 <b>Escarabajos</b>: dos alas <b>duras</b> que protegen otras dos <b>finas</b> con las que vuelan.' },
      { t:'learn', e:'🐛', h:'La metamorfosis', x:'Los insectos son <b>ovíparos</b>.<br>🥚 Del huevo sale una <b>larva</b> (en la mariposa se llama <b>oruga</b>) 🐛<br>➡️ tras varios cambios se convierte en <b>adulto</b> 🦋<br>Esa transformación se llama <b>metamorfosis</b>.' },
      { t:'learn', e:'🕷️', h:'Los artrópodos', x:'Los insectos son un grupo de <b>artrópodos</b>. Todos los artrópodos:<br>🛡️ están cubiertos por <b>piezas unidas por articulaciones</b>, como una <b>armadura</b>.<br>🦵 tienen <b>patas con articulaciones</b>.<br>Ejemplos: insectos, arañas, ciempiés, cangrejos.' },
      { t:'learn', e:'🍯', h:'¡Cuidemos a las abejas!', x:'Las abejas son muy importantes y están <b>protegidas</b>. Tienen problemas: enfermedades, insecticidas y la avispa asiática.<br>Si ves una colmena, <b>no la toques</b>: hay que llamar al <b>112</b>.' },

      { t:'spot', q:'Toca en el insecto:', dibujo:'insecto', pide:['cabeza','torax','abdomen','antenas','patas','alas'] },
      { t:'quiz', q:'¿Cuántas patas tienen los insectos?', o:['6','8','4'], a:0, why:'Los insectos tienen 6 patas. (Las arañas tienen 8: ¡no son insectos!)' },
      { t:'quiz', q:'¿Cuántas antenas tienen los insectos?', o:['2','4','Ninguna'], a:0 },
      { t:'order', q:'Ordena las partes del cuerpo de un insecto, de delante a atrás.', items:['Cabeza','Tórax','Abdomen'] },
      { t:'match', q:'Une cada insecto con sus alas.', pares:[
        ['Mariposa','Cuatro alas iguales para volar'],
        ['Mosca','Dos alas para volar y dos para el equilibrio'],
        ['Escarabajo','Dos alas duras que protegen otras dos finas']] },
      { t:'order', q:'Ordena la metamorfosis de la mariposa.', items:['Huevo','Oruga','Capullo','Mariposa'] },
      { t:'quiz', q:'¿Cómo se llama la transformación de larva a insecto adulto?', o:['Metamorfosis','Reproducción','Respiración'], a:0 },
      { t:'tf', q:'La araña es un insecto.', a:false, why:'La araña es un artrópodo, pero NO un insecto: tiene 8 patas y no tiene antenas.' },
      { t:'quiz', q:'¿Qué tienen todos los artrópodos?', o:['Patas con articulaciones y una armadura','Concha y cuerpo blando','Plumas'], a:0 },
      { t:'quiz', q:'¿Qué debes hacer si ves una colmena de abejas en el patio?', o:['No tocarla y avisar (llamar al 112)','Tirarle piedras','Cogerla con las manos'], a:0 },
      { t:'say', q:'¿Cómo es el cuerpo de un insecto?', a:'Tiene tres partes: cabeza, tórax y abdomen. Tiene 2 antenas y 6 patas, y muchos tienen 2 o 4 alas.' },
      { t:'say', q:'Haz una frase con: gusanos – alargado – patas.', a:'Por ejemplo: Los gusanos tienen el cuerpo alargado y no tienen patas.' }
    ]
  }
  ]
});
